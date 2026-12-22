package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "production")
public class ProductionRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String timeSlot;
    private Integer actualOutput;
    private Integer targetOutput;
    private Double efficiencyPct;

    public ProductionRecord() {}

    public ProductionRecord(String timeSlot, Integer actualOutput, Integer targetOutput, Double efficiencyPct) {
        this.timeSlot = timeSlot;
        this.actualOutput = actualOutput;
        this.targetOutput = targetOutput;
        this.efficiencyPct = efficiencyPct;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }

    public Integer getActualOutput() { return actualOutput; }
    public void setActualOutput(Integer actualOutput) { this.actualOutput = actualOutput; }

    public Integer getTargetOutput() { return targetOutput; }
    public void setTargetOutput(Integer targetOutput) { this.targetOutput = targetOutput; }

    public Double getEfficiencyPct() { return efficiencyPct; }
    public void setEfficiencyPct(Double efficiencyPct) { this.efficiencyPct = efficiencyPct; }
}
