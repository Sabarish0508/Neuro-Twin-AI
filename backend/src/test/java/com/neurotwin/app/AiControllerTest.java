package com.neurotwin.app;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.neurotwin.app.dto.ChatMessageDto;
import com.neurotwin.app.repository.MaintenanceLogRepository;
import com.neurotwin.app.service.GeminiClientGateway;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class AiControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private MaintenanceLogRepository maintenanceLogRepository;

    @MockBean
    private GeminiClientGateway geminiClientGateway;

    @BeforeEach
    void resetRuntimeKey() throws Exception {
        mockMvc.perform(delete("/api/ai/config"));
    }

    @Test
    void healthAndMachinesEndpointsRespond() throws Exception {
        mockMvc.perform(get("/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));

        mockMvc.perform(get("/api/machines"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(6))));
    }

    @Test
    void configRejectsInvalidAndValidatesGeminiKeyWithoutExposingSecret() throws Exception {
        mockMvc.perform(post("/api/ai/config")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("apiKey", "sk-openai-key", "provider", "gemini"))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error", containsString("Google Gemini API key")));

        when(geminiClientGateway.validateAndResolveModel("AIzaTestValidKey123456", "gemini-3.5-flash-lite"))
                .thenReturn("gemini-3.5-flash-lite");

        mockMvc.perform(post("/api/ai/config")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("apiKey", "AIzaTestValidKey123456", "provider", "gemini"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.configured").value(true))
                .andExpect(jsonPath("$.provider").value("gemini"))
                .andExpect(jsonPath("$.maskedKey").value("AIza••••3456"))
                .andExpect(jsonPath("$.apiKey").doesNotExist());

        mockMvc.perform(get("/api/ai/config/status"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.configured").value(true))
                .andExpect(jsonPath("$.maskedKey").value("AIza••••3456"))
                .andExpect(content().string(not(containsString("AIzaTestValidKey123456"))));
    }

    @Test
    void chatForwardsMultiTurnHistoryAndTelemetryAndRequiresConfirmationForMaintenance() throws Exception {
        when(geminiClientGateway.validateAndResolveModel("AIzaTestValidKey123456", "gemini-3.5-flash-lite"))
                .thenReturn("gemini-3.5-flash-lite");

        mockMvc.perform(post("/api/ai/config")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("apiKey", "AIzaTestValidKey123456"))))
                .andExpect(status().isOk());

        when(geminiClientGateway.generateContent(
                eq("AIzaTestValidKey123456"),
                eq("gemini-3.5-flash-lite"),
                contains("CNC Milling Cell 01"),
                anyList(),
                eq("Schedule predictive maintenance for CNC Milling Unit")
        )).thenReturn(new GeminiClientGateway.GeminiGenerationResult(
                "Prepared a maintenance proposal for CNC Milling Cell 01 (M-101). Please click Confirm & Schedule to commit it.",
                "gemini-3.5-flash-lite"
        ));

        long logsBefore = maintenanceLogRepository.count();

        Map<String, Object> payload = Map.of(
                "prompt", "Schedule predictive maintenance for CNC Milling Unit",
                "history", List.of(
                        new ChatMessageDto("user", "Why is Cell 04 vibration elevated?"),
                        new ChatMessageDto("ai", "Cell 04 Precision Laser Cutter reports 3.8 mm/s vibration.")
                ),
                "telemetryContext", Map.of(
                        "scenarioSimulator", Map.of("assemblySpeedTargetPct", 105, "rooftopSolarSharePct", 65)
                )
        );

        mockMvc.perform(post("/api/ai/chat")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(payload)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.liveLlm").value(true))
                .andExpect(jsonPath("$.provider").value("gemini"))
                .andExpect(jsonPath("$.pendingAction.type").value("SCHEDULE_MAINTENANCE"))
                .andExpect(jsonPath("$.pendingAction.machineId").value("M-101"))
                .andExpect(jsonPath("$.pendingAction.requiresConfirmation").value(true));

        // Ensure nothing was persisted before explicit confirmation
        assertEquals(logsBefore, maintenanceLogRepository.count());

        verify(geminiClientGateway).generateContent(
                eq("AIzaTestValidKey123456"),
                eq("gemini-3.5-flash-lite"),
                argThat(sys -> sys.contains("scenarioSimulator") && sys.contains("Waste & Scrap Records")),
                argThat(hist -> hist.size() == 2),
                eq("Schedule predictive maintenance for CNC Milling Unit")
        );

        // Confirm action explicitly
        mockMvc.perform(post("/api/ai/actions/confirm")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "type", "SCHEDULE_MAINTENANCE",
                                "machineId", "M-101",
                                "issueDescription", "Predictive spindle check",
                                "priority", "Medium",
                                "scheduledDate", "2026-12-15",
                                "assignedTechnician", "Arjun Sharma",
                                "confirmed", true
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.confirmed").value(true))
                .andExpect(jsonPath("$.maintenanceLog.machineId").value("M-101"))
                .andExpect(jsonPath("$.maintenanceLog.status").value("Scheduled"));

        assertEquals(logsBefore + 1, maintenanceLogRepository.count());
    }

    @Test
    void recommendationExecutionAndSimulatorDeployPersist() throws Exception {
        mockMvc.perform(put("/api/recommendations/1/execute"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Executed"));

        mockMvc.perform(post("/api/ai/simulator/deploy")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "lineSpeed", 110,
                                "solarMix", 70,
                                "simulatedOutput", 16335,
                                "estimatedCo2Tonnes", 13.9,
                                "machineName", "CNC Milling Cell 01"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.deployed").value(true))
                .andExpect(jsonPath("$.message", containsString("CNC Milling Cell 01")));
    }
}
