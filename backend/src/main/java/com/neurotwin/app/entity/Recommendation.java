package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "recommendations")
public class Recommendation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String category; // Efficiency, Waste, Maintenance, Sustainability
    private String description;
    private String expectedImpact;
    private String confidenceScore;
    private String status; // Pending, Executed, Dismissed

    public Recommendation() {}

    public Recommendation(String title, String category, String description, String expectedImpact, String confidenceScore, String status) {
        this.title = title;
        this.category = category;
        this.description = description;
        this.expectedImpact = expectedImpact;
        this.confidenceScore = confidenceScore;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getExpectedImpact() { return expectedImpact; }
    public void setExpectedImpact(String expectedImpact) { this.expectedImpact = expectedImpact; }

    public String getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(String confidenceScore) { this.confidenceScore = confidenceScore; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
