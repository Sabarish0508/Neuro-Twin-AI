package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "machines")
public class Machine {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String machineId;
    private String name;
    private String type;
    private String status; // Optimal, Warning, Critical, Maintenance
    private Double healthScore;
    private Double vibration;
    private Double temperature;
    private Double oee;
    private String nextMaintenance;

    public Machine() {}

    public Machine(String machineId, String name, String type, String status, Double healthScore, Double vibration, Double temperature, Double oee, String nextMaintenance) {
        this.machineId = machineId;
        this.name = name;
        this.type = type;
        this.status = status;
        this.healthScore = healthScore;
        this.vibration = vibration;
        this.temperature = temperature;
        this.oee = oee;
        this.nextMaintenance = nextMaintenance;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getMachineId() { return machineId; }
    public void setMachineId(String machineId) { this.machineId = machineId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Double getHealthScore() { return healthScore; }
    public void setHealthScore(Double healthScore) { this.healthScore = healthScore; }

    public Double getVibration() { return vibration; }
    public void setVibration(Double vibration) { this.vibration = vibration; }

    public Double getTemperature() { return temperature; }
    public void setTemperature(Double temperature) { this.temperature = temperature; }

    public Double getOee() { return oee; }
    public void setOee(Double oee) { this.oee = oee; }

    public String getNextMaintenance() { return nextMaintenance; }
    public void setNextMaintenance(String nextMaintenance) { this.nextMaintenance = nextMaintenance; }
}
