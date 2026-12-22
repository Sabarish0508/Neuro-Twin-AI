package com.neurotwin.app.controller;

import com.neurotwin.app.dto.AiActionConfirmRequest;
import com.neurotwin.app.dto.AiChatRequest;
import com.neurotwin.app.dto.AiChatResponse;
import com.neurotwin.app.dto.AiConfigRequest;
import com.neurotwin.app.dto.AiConfigStatusResponse;
import com.neurotwin.app.dto.SimulatorDeployRequest;
import com.neurotwin.app.entity.MaintenanceLog;
import com.neurotwin.app.entity.NotificationItem;
import com.neurotwin.app.service.AiAssistantService;
import com.neurotwin.app.service.AiConfigService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AiController {

    private final AiConfigService aiConfigService;
    private final AiAssistantService aiAssistantService;

    public AiController(AiConfigService aiConfigService, AiAssistantService aiAssistantService) {
        this.aiConfigService = aiConfigService;
        this.aiAssistantService = aiAssistantService;
    }

    @GetMapping("/config/status")
    public ResponseEntity<AiConfigStatusResponse> getConfigStatus() {
        return ResponseEntity.ok(aiConfigService.getStatus());
    }

    @PostMapping("/config")
    public ResponseEntity<?> saveAndValidateConfig(@RequestBody(required = false) AiConfigRequest request) {
        try {
            String apiKey = request != null ? request.getApiKey() : null;
            String provider = request != null ? request.getProvider() : "gemini";
            AiConfigStatusResponse status = aiConfigService.configureAndValidate(apiKey, provider);
            return ResponseEntity.ok(status);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of(
                    "configured", aiConfigService.isConfigured(),
                    "error", ex.getMessage()
            ));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(Map.of(
                    "configured", aiConfigService.isConfigured(),
                    "error", ex.getMessage() != null ? ex.getMessage() : "Unable to validate Gemini API key."
            ));
        }
    }

    @DeleteMapping("/config")
    public ResponseEntity<AiConfigStatusResponse> clearRuntimeConfig() {
        return ResponseEntity.ok(aiConfigService.clearRuntimeKey());
    }

    @PostMapping("/chat")
    public ResponseEntity<?> chat(@RequestBody(required = false) AiChatRequest request) {
        try {
            AiChatResponse response = aiAssistantService.chat(request);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        } catch (IllegalStateException ex) {
            HttpStatus status = aiConfigService.isConfigured() ? HttpStatus.BAD_GATEWAY : HttpStatus.SERVICE_UNAVAILABLE;
            return ResponseEntity.status(status).body(Map.of("error", ex.getMessage()));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "error", "Unexpected AI service error: " + (ex.getMessage() != null ? ex.getMessage() : "unknown error")
            ));
        }
    }

    @PostMapping("/actions/confirm")
    public ResponseEntity<?> confirmAction(@RequestBody(required = false) AiActionConfirmRequest request) {
        try {
            MaintenanceLog saved = aiAssistantService.confirmAction(request);
            return ResponseEntity.ok(Map.of(
                    "confirmed", true,
                    "message", "Predictive maintenance scheduled for " + saved.getMachineId() + " on " + saved.getScheduledDate() + ".",
                    "maintenanceLog", saved
            ));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "error", "Failed to confirm maintenance action: " + (ex.getMessage() != null ? ex.getMessage() : "unknown error")
            ));
        }
    }

    @PostMapping("/simulator/deploy")
    public ResponseEntity<?> deploySimulator(@RequestBody(required = false) SimulatorDeployRequest request) {
        try {
            NotificationItem notification = aiAssistantService.deploySimulatorSetup(request);
            return ResponseEntity.ok(Map.of(
                    "deployed", true,
                    "message", notification.getMessage(),
                    "notification", notification
            ));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "error", "Failed to deploy simulated setup: " + (ex.getMessage() != null ? ex.getMessage() : "unknown error")
            ));
        }
    }
}
