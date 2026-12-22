package com.neurotwin.app.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.neurotwin.app.entity.EnergyUsage;
import com.neurotwin.app.entity.InventoryItem;
import com.neurotwin.app.entity.Machine;
import com.neurotwin.app.entity.MaintenanceLog;
import com.neurotwin.app.entity.NotificationItem;
import com.neurotwin.app.entity.ProductionRecord;
import com.neurotwin.app.entity.Recommendation;
import com.neurotwin.app.entity.WasteRecord;
import com.neurotwin.app.repository.EnergyRepository;
import com.neurotwin.app.repository.InventoryRepository;
import com.neurotwin.app.repository.MachineRepository;
import com.neurotwin.app.repository.MaintenanceLogRepository;
import com.neurotwin.app.repository.NotificationRepository;
import com.neurotwin.app.repository.ProductionRepository;
import com.neurotwin.app.repository.RecommendationRepository;
import com.neurotwin.app.repository.WasteRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class FactoryContextService {

    private final MachineRepository machineRepository;
    private final ProductionRepository productionRepository;
    private final WasteRepository wasteRepository;
    private final EnergyRepository energyRepository;
    private final RecommendationRepository recommendationRepository;
    private final NotificationRepository notificationRepository;
    private final InventoryRepository inventoryRepository;
    private final MaintenanceLogRepository maintenanceLogRepository;
    private final ObjectMapper objectMapper;

    public FactoryContextService(
            MachineRepository machineRepository,
            ProductionRepository productionRepository,
            WasteRepository wasteRepository,
            EnergyRepository energyRepository,
            RecommendationRepository recommendationRepository,
            NotificationRepository notificationRepository,
            InventoryRepository inventoryRepository,
            MaintenanceLogRepository maintenanceLogRepository,
            ObjectMapper objectMapper
    ) {
        this.machineRepository = machineRepository;
        this.productionRepository = productionRepository;
        this.wasteRepository = wasteRepository;
        this.energyRepository = energyRepository;
        this.recommendationRepository = recommendationRepository;
        this.notificationRepository = notificationRepository;
        this.inventoryRepository = inventoryRepository;
        this.maintenanceLogRepository = maintenanceLogRepository;
        this.objectMapper = objectMapper;
    }

    public String buildPlantContext(Map<String, Object> uiTelemetryContext) {
        StringBuilder sb = new StringBuilder();
        sb.append("=== BACKEND DATABASE TELEMETRY & OPERATIONS SNAPSHOT ===\n");

        List<Machine> machines = machineRepository.findAll();
        sb.append("\n[Machines]\n");
        for (Machine m : machines) {
            sb.append(String.format(
                    "- %s (%s | %s): status=%s, health=%.1f%%, vibration=%.2f mm/s, temp=%.1f C, oee=%.1f%%, nextMaintenance=%s%n",
                    m.getMachineId(), m.getName(), m.getType(), m.getStatus(),
                    safeDouble(m.getHealthScore()), safeDouble(m.getVibration()),
                    safeDouble(m.getTemperature()), safeDouble(m.getOee()), m.getNextMaintenance()
            ));
        }

        List<ProductionRecord> production = productionRepository.findAll();
        sb.append("\n[Hourly Production Records]\n");
        for (ProductionRecord p : production) {
            sb.append(String.format(
                    "- %s: actual=%d units, target=%d units, efficiency=%.2f%%%n",
                    p.getTimeSlot(), safeInt(p.getActualOutput()), safeInt(p.getTargetOutput()), safeDouble(p.getEfficiencyPct())
            ));
        }

        List<WasteRecord> waste = wasteRepository.findAll();
        sb.append("\n[Waste & Scrap Records]\n");
        for (WasteRecord w : waste) {
            sb.append(String.format(
                    "- %s: weight=%.1f kg, recycled=%.1f%%, costImpact=$%.2f, primaryCause=%s%n",
                    w.getCategory(), safeDouble(w.getWeightKg()), safeDouble(w.getRecycledPct()),
                    safeDouble(w.getCostImpactUsd()), w.getPrimaryCause()
            ));
        }

        List<EnergyUsage> energy = energyRepository.findAll();
        sb.append("\n[Energy & Sustainability Usage]\n");
        for (EnergyUsage e : energy) {
            sb.append(String.format(
                    "- %s: grid=%.1f kWh, solar=%.1f kWh, co2=%.2f tonnes%n",
                    e.getDay(), safeDouble(e.getGridKwh()), safeDouble(e.getSolarKwh()), safeDouble(e.getCo2Tonnes())
            ));
        }

        List<Recommendation> recommendations = recommendationRepository.findAll();
        sb.append("\n[AI Recommendations]\n");
        for (Recommendation r : recommendations) {
            sb.append(String.format(
                    "- [%s] %s (%s | %s): %s | impact=%s | confidence=%s%n",
                    r.getStatus(), r.getTitle(), r.getCategory(), r.getId(),
                    r.getDescription(), r.getExpectedImpact(), r.getConfidenceScore()
            ));
        }

        List<NotificationItem> notifications = notificationRepository.findAll();
        sb.append("\n[Active Alerts & Notifications]\n");
        for (NotificationItem n : notifications) {
            sb.append(String.format(
                    "- [%s] %s: %s (%s, read=%s)%n",
                    n.getSeverity(), n.getTitle(), n.getMessage(), n.getTimestamp(), n.isRead()
            ));
        }

        List<InventoryItem> inventory = inventoryRepository.findAll();
        sb.append("\n[Inventory]\n");
        for (InventoryItem i : inventory) {
            sb.append(String.format(
                    "- %s (%s): stock=%d %s (min=%d), status=%s%n",
                    i.getSku(), i.getName(), safeInt(i.getCurrentStock()), i.getUnit(), safeInt(i.getMinThreshold()), i.getStatus()
            ));
        }

        List<MaintenanceLog> maintenance = maintenanceLogRepository.findAll();
        sb.append("\n[Maintenance Schedule & Logs]\n");
        for (MaintenanceLog ml : maintenance) {
            sb.append(String.format(
                    "- Machine %s [%s | Priority=%s | Date=%s | Tech=%s]: %s%n",
                    ml.getMachineId(), ml.getStatus(), ml.getPriority(), ml.getScheduledDate(),
                    ml.getTechnician(), ml.getIssueDescription()
            ));
        }

        if (uiTelemetryContext != null && !uiTelemetryContext.isEmpty()) {
            sb.append("\n=== ACTIVE DASHBOARD & DIGITAL TWIN UI CONTEXT ===\n");
            try {
                sb.append(objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(uiTelemetryContext));
                sb.append("\n");
            } catch (JsonProcessingException ignored) {
                sb.append(uiTelemetryContext.toString()).append("\n");
            }
        }

        return sb.toString();
    }

    private double safeDouble(Double val) {
        return val != null ? val : 0.0;
    }

    private int safeInt(Integer val) {
        return val != null ? val : 0;
    }
}
