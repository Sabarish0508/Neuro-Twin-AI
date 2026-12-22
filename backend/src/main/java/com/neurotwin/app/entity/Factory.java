package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "factories")
public class Factory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String location;
    private Double overallHealth;
    private Integer activeMachines;
    private String status;

    public Factory() {}

    public Factory(String name, String location, Double overallHealth, Integer activeMachines, String status) {
        this.name = name;
        this.location = location;
        this.overallHealth = overallHealth;
        this.activeMachines = activeMachines;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Double getOverallHealth() { return overallHealth; }
    public void setOverallHealth(Double overallHealth) { this.overallHealth = overallHealth; }

    public Integer getActiveMachines() { return activeMachines; }
    public void setActiveMachines(Integer activeMachines) { this.activeMachines = activeMachines; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
