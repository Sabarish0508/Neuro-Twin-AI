package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "notifications")
public class NotificationItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String message;
    private String severity; // High, Medium, Low, Info
    private String timestamp;

    @Column(name = "is_read")
    private boolean isRead;

    public NotificationItem() {}

    public NotificationItem(String title, String message, String severity, String timestamp, boolean isRead) {
        this.title = title;
        this.message = message;
        this.severity = severity;
        this.timestamp = timestamp;
        this.isRead = isRead;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }

    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }

    public boolean isRead() { return isRead; }
    public void setRead(boolean read) { isRead = read; }
}
