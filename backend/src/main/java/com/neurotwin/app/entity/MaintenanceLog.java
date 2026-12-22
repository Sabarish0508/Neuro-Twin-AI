package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "maintenance")
public class MaintenanceLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String machineId;
    private String issueDescription;
    private String status; // Scheduled, Completed, In Progress
    private String priority; // High, Medium, Low
    private String scheduledDate;
    private String technician;

    public MaintenanceLog() {}

    public MaintenanceLog(String machineId, String issueDescription, String status, String priority, String scheduledDate, String technician) {
        this.machineId = machineId;
        this.issueDescription = issueDescription;
        this.status = status;
        this.priority = priority;
        this.scheduledDate = scheduledDate;
        this.technician = technician;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getMachineId() { return machineId; }
    public void setMachineId(String machineId) { this.machineId = machineId; }

    public String getIssueDescription() { return issueDescription; }
    public void setIssueDescription(String issueDescription) { this.issueDescription = issueDescription; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getScheduledDate() { return scheduledDate; }
    public void setScheduledDate(String scheduledDate) { this.scheduledDate = scheduledDate; }

    public String getTechnician() { return technician; }
    public void setTechnician(String technician) { this.technician = technician; }
}
