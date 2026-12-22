package com.neurotwin.app.service;

import com.neurotwin.app.dto.AiActionConfirmRequest;
import com.neurotwin.app.dto.AiActionProposal;
import com.neurotwin.app.dto.AiChatRequest;
import com.neurotwin.app.dto.AiChatResponse;
import com.neurotwin.app.dto.SimulatorDeployRequest;
import com.neurotwin.app.entity.AuditLog;
import com.neurotwin.app.entity.Machine;
import com.neurotwin.app.entity.MaintenanceLog;
import com.neurotwin.app.entity.NotificationItem;
import com.neurotwin.app.repository.AuditLogRepository;
import com.neurotwin.app.repository.MachineRepository;
import com.neurotwin.app.repository.MaintenanceLogRepository;
import com.neurotwin.app.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.UUID;

@Service
public class AiAssistantService {

    private final AiConfigService aiConfigService;
    private final FactoryContextService factoryContextService;
    private final GeminiClientGateway geminiClientGateway;
    private final MachineRepository machineRepository;
    private final MaintenanceLogRepository maintenanceLogRepository;
    private final AuditLogRepository auditLogRepository;
    private final NotificationRepository notificationRepository;

    public AiAssistantService(
            AiConfigService aiConfigService,
            FactoryContextService factoryContextService,
            GeminiClientGateway geminiClientGateway,
            MachineRepository machineRepository,
            MaintenanceLogRepository maintenanceLogRepository,
            AuditLogRepository auditLogRepository,
            NotificationRepository notificationRepository
    ) {
        this.aiConfigService = aiConfigService;
        this.factoryContextService = factoryContextService;
        this.geminiClientGateway = geminiClientGateway;
        this.machineRepository = machineRepository;
        this.maintenanceLogRepository = maintenanceLogRepository;
        this.auditLogRepository = auditLogRepository;
        this.notificationRepository = notificationRepository;
    }

    public AiChatResponse chat(AiChatRequest request) {
        if (request == null || request.getPrompt() == null || request.getPrompt().isBlank()) {
            throw new IllegalArgumentException("Prompt cannot be empty.");
        }

        if (!aiConfigService.isConfigured()) {
            throw new IllegalStateException(
                    "Google Gemini API is not configured. Set GEMINI_API_KEY in the backend environment or add your API key in Telemetry & AI Settings."
            );
        }

        String apiKey = aiConfigService.getEffectiveApiKey();
        String plantContext = factoryContextService.buildPlantContext(request.getTelemetryContext());
        AiActionProposal proposal = detectActionProposal(request.getPrompt());

        String systemInstruction = buildSystemInstruction(plantContext, proposal);

        GeminiClientGateway.GeminiGenerationResult result = geminiClientGateway.generateContent(
                apiKey,
                aiConfigService.getActiveModel(),
                systemInstruction,
                request.getHistory(),
                request.getPrompt()
        );

        aiConfigService.updateActiveModel(result.modelUsed());

        AiChatResponse response = new AiChatResponse();
        response.setText(result.text());
        response.setLiveLlm(true);
        response.setProvider("gemini");
        response.setModel(result.modelUsed());
        response.setPendingAction(proposal);
        if (proposal != null) {
            response.setNotice("Confirmation required before committing this maintenance schedule to the plant database.");
        }
        return response;
    }

    public MaintenanceLog confirmAction(AiActionConfirmRequest request) {
        if (request == null || !request.isConfirmed()) {
            throw new IllegalArgumentException("Explicit operator confirmation is required before executing any operational or maintenance action.");
        }
        if (request.getMachineId() == null || request.getMachineId().isBlank()) {
            throw new IllegalArgumentException("Machine ID is required to schedule maintenance.");
        }

        String issue = (request.getIssueDescription() != null && !request.getIssueDescription().isBlank())
                ? request.getIssueDescription().trim()
                : "Predictive maintenance inspection scheduled via NeuroTwin AI";
        String priority = (request.getPriority() != null && !request.getPriority().isBlank())
                ? request.getPriority().trim()
                : "Medium";
        String scheduledDate = (request.getScheduledDate() != null && !request.getScheduledDate().isBlank())
                ? request.getScheduledDate().trim()
                : LocalDate.now().plusDays(1).toString();
        String technician = (request.getAssignedTechnician() != null && !request.getAssignedTechnician().isBlank())
                ? request.getAssignedTechnician().trim()
                : "Karthik Raj";

        MaintenanceLog log = new MaintenanceLog(
                request.getMachineId().trim(),
                issue,
                "Scheduled",
                priority,
                scheduledDate,
                technician
        );
        MaintenanceLog saved = maintenanceLogRepository.save(log);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        auditLogRepository.save(new AuditLog(
                "MAINTENANCE_SCHEDULED",
                "operator",
                now,
                "Confirmed predictive maintenance for " + request.getMachineId() + " on " + scheduledDate + ": " + issue
        ));

        return saved;
    }

    public NotificationItem deploySimulatorSetup(SimulatorDeployRequest request) {
        if (request == null || request.getLineSpeed() == null || request.getSolarMix() == null) {
            throw new IllegalArgumentException("Line speed and solar mix values are required.");
        }

        String scope = (request.getMachineName() != null && !request.getMachineName().isBlank())
                ? request.getMachineName().trim()
                : "Plant-Wide Line";
        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        String summary = String.format(
                "Deployed simulated setup for %s: Assembly Speed %d%%, Rooftop Solar %d%% (Est. Output: %d u, CO2: %.1f tCO2e).",
                scope,
                request.getLineSpeed(),
                request.getSolarMix(),
                request.getSimulatedOutput() != null ? request.getSimulatedOutput() : 14850,
                request.getEstimatedCo2Tonnes() != null ? request.getEstimatedCo2Tonnes() : 14.2
        );

        auditLogRepository.save(new AuditLog(
                "SIMULATOR_SETUP_DEPLOYED",
                "operator",
                now,
                summary
        ));

        return notificationRepository.save(new NotificationItem(
                "Simulated Setup Deployed",
                summary,
                "Info",
                "Just now",
                false
        ));
    }

    private String buildSystemInstruction(String plantContext, AiActionProposal proposal) {
        StringBuilder sb = new StringBuilder();
        sb.append("You are NeuroTwin AI, an Industry 5.0 smart manufacturing assistant embedded in the NeuroTwin Digital Twin & Smart Factory Simulator platform.\n\n");
        sb.append("STRICT GROUNDING & SAFETY RULES:\n");
        sb.append("1. Ground all figures, machine names, alerts, waste records, energy metrics, and maintenance logs strictly in the provided PLANT TELEMETRY & DATABASE CONTEXT below.\n");
        sb.append("2. NEVER fabricate live sensor readings, measurements, or historical events that are not present in the context. If a specific sub-metric (for example, a separate Shift B-only solar meter reading) is not explicitly recorded in the dataset, clearly state what IS recorded (e.g., daily solar/grid kWh, 45% Rooftop Solar mix, Scenario Simulator solar mix, Kiln Pre-heating Optimization impact) and explain the projection transparently using those actual numbers.\n");
        sb.append("3. Note both the Digital Twin UI cells (e.g., cell-04 Precision Laser Cutter at 3.8 mm/s vibration / Attention, cell-02 5-Axis CNC Milling) and the backend database machine records (e.g., M-101..M-106, including M-103 Stamping Press Alpha at 3.9 mm/s and M-106 Furnace Critical) accurately when relevant.\n");
        sb.append("4. NEVER claim that a maintenance task, machine parameter change, or optimization has already been executed or scheduled unless it is already recorded in Maintenance Schedule & Logs or Audit Logs.\n");
        sb.append("5. When the user asks to schedule maintenance or apply an operational change, propose the concrete plan and clearly instruct them to click the confirmation button before it will be committed.\n");
        sb.append("6. Preserve multi-turn conversation continuity and keep answers concise, well-structured, and actionable for plant operators.\n\n");

        if (proposal != null) {
            sb.append("PENDING CONFIRMATION ACTION PREPARED FOR THIS REQUEST (NOT EXECUTED YET):\n");
            sb.append(String.format(
                    "- Type: %s | Machine: %s (%s) | Priority: %s | Proposed Date: %s | Technician: %s | Reason: %s%n%n",
                    proposal.getType(), proposal.getMachineId(), proposal.getMachineName(),
                    proposal.getPriority(), proposal.getScheduledDate(),
                    proposal.getAssignedTechnician(), proposal.getIssueDescription()
            ));
        }

        sb.append(plantContext);
        return sb.toString();
    }

    private AiActionProposal detectActionProposal(String prompt) {
        String lower = prompt.toLowerCase(Locale.ROOT);
        boolean wantsSchedule = (lower.contains("schedule") || lower.contains("book") || lower.contains("create"))
                && (lower.contains("maintenance") || lower.contains("service") || lower.contains("repair") || lower.contains("inspection"));
        if (!wantsSchedule) {
            return null;
        }

        List<Machine> machines = machineRepository.findAll();
        Machine matched = matchMachineFromPrompt(lower, machines);

        AiActionProposal proposal = new AiActionProposal();
        proposal.setActionId("act-" + UUID.randomUUID().toString().substring(0, 8));
        proposal.setType("SCHEDULE_MAINTENANCE");
        proposal.setRequiresConfirmation(true);
        proposal.setScheduledDate(LocalDate.now().plusDays(1).toString());

        if (matched != null) {
            proposal.setMachineId(matched.getMachineId());
            proposal.setMachineName(matched.getName());
            String status = matched.getStatus() != null ? matched.getStatus() : "Optimal";
            boolean urgent = "Critical".equalsIgnoreCase(status) || "Warning".equalsIgnoreCase(status);
            proposal.setPriority(urgent ? "High" : "Medium");
            proposal.setAssignedTechnician("Critical".equalsIgnoreCase(status) || "Warning".equalsIgnoreCase(status) ? "Karthik Raj" : "Arjun Sharma");
            proposal.setTitle("Schedule Predictive Maintenance: " + matched.getName());
            proposal.setIssueDescription(String.format(
                    "Predictive inspection for %s (%s) — current status: %s, vibration: %.1f mm/s, health: %.1f%%",
                    matched.getName(), matched.getMachineId(), status,
                    matched.getVibration() != null ? matched.getVibration() : 0.0,
                    matched.getHealthScore() != null ? matched.getHealthScore() : 0.0
            ));
        } else {
            proposal.setMachineId("M-101");
            proposal.setMachineName("CNC Milling Cell 01");
            proposal.setPriority("Medium");
            proposal.setAssignedTechnician("Arjun Sharma");
            proposal.setTitle("Schedule Predictive Maintenance: CNC Milling Unit");
            proposal.setIssueDescription("Predictive spindle, vibration, and lubrication check for CNC Milling Unit");
        }

        return proposal;
    }

    private Machine matchMachineFromPrompt(String lower, List<Machine> machines) {
        if (machines == null || machines.isEmpty()) {
            return null;
        }
        for (Machine m : machines) {
            String id = m.getMachineId() != null ? m.getMachineId().toLowerCase(Locale.ROOT) : "";
            String name = m.getName() != null ? m.getName().toLowerCase(Locale.ROOT) : "";
            String type = m.getType() != null ? m.getType().toLowerCase(Locale.ROOT) : "";

            if (!id.isBlank() && lower.contains(id)) return m;
            if ((lower.contains("cnc") || lower.contains("milling") || lower.contains("cell 02"))
                    && (name.contains("cnc") || type.contains("cnc"))) return m;
            if ((lower.contains("cell 04") || lower.contains("laser"))
                    && (name.contains("laser") || type.contains("laser"))) return m;
            if ((lower.contains("stamping") || lower.contains("machine 3"))
                    && (name.contains("stamping") || type.contains("stamping"))) return m;
            if ((lower.contains("furnace") || lower.contains("kiln"))
                    && (name.contains("furnace") || type.contains("furnace"))) return m;
            if ((lower.contains("welding") || lower.contains("robot"))
                    && (name.contains("welding") || type.contains("robot"))) return m;
            if ((lower.contains("packaging") || lower.contains("conveyor"))
                    && (name.contains("packaging") || type.contains("packaging"))) return m;
        }
        Optional<Machine> first = machines.stream().findFirst();
        return first.orElse(null);
    }
}
