package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "waste_records")
public class WasteRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String category;
    private Double weightKg;
    private Double recycledPct;
    private Double costImpactUsd;
    private String primaryCause;

    public WasteRecord() {}

    public WasteRecord(String category, Double weightKg, Double recycledPct, Double costImpactUsd, String primaryCause) {
        this.category = category;
        this.weightKg = weightKg;
        this.recycledPct = recycledPct;
        this.costImpactUsd = costImpactUsd;
        this.primaryCause = primaryCause;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public Double getWeightKg() { return weightKg; }
    public void setWeightKg(Double weightKg) { this.weightKg = weightKg; }

    public Double getRecycledPct() { return recycledPct; }
    public void setRecycledPct(Double recycledPct) { this.recycledPct = recycledPct; }

    public Double getCostImpactUsd() { return costImpactUsd; }
    public void setCostImpactUsd(Double costImpactUsd) { this.costImpactUsd = costImpactUsd; }

    public String getPrimaryCause() { return primaryCause; }
    public void setPrimaryCause(String primaryCause) { this.primaryCause = primaryCause; }
}
