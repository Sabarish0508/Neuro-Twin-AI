package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "quality_reports")
public class QualityReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String batchNumber;
    private String productLine;
    private Double passRatePct;
    private Integer defectCount;
    private String status;

    public QualityReport() {}

    public QualityReport(String batchNumber, String productLine, Double passRatePct, Integer defectCount, String status) {
        this.batchNumber = batchNumber;
        this.productLine = productLine;
        this.passRatePct = passRatePct;
        this.defectCount = defectCount;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getBatchNumber() { return batchNumber; }
    public void setBatchNumber(String batchNumber) { this.batchNumber = batchNumber; }

    public String getProductLine() { return productLine; }
    public void setProductLine(String productLine) { this.productLine = productLine; }

    public Double getPassRatePct() { return passRatePct; }
    public void setPassRatePct(Double passRatePct) { this.passRatePct = passRatePct; }

    public Integer getDefectCount() { return defectCount; }
    public void setDefectCount(Integer defectCount) { this.defectCount = defectCount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
