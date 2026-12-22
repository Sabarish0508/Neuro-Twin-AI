package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "energy_usage")
public class EnergyUsage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String day;
    private Double gridKwh;
    private Double solarKwh;
    private Double co2Tonnes;

    public EnergyUsage() {}

    public EnergyUsage(String day, Double gridKwh, Double solarKwh, Double co2Tonnes) {
        this.day = day;
        this.gridKwh = gridKwh;
        this.solarKwh = solarKwh;
        this.co2Tonnes = co2Tonnes;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDay() { return day; }
    public void setDay(String day) { this.day = day; }

    public Double getGridKwh() { return gridKwh; }
    public void setGridKwh(Double gridKwh) { this.gridKwh = gridKwh; }

    public Double getSolarKwh() { return solarKwh; }
    public void setSolarKwh(Double solarKwh) { this.solarKwh = solarKwh; }

    public Double getCo2Tonnes() { return co2Tonnes; }
    public void setCo2Tonnes(Double co2Tonnes) { this.co2Tonnes = co2Tonnes; }
}
