package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "orders")
public class OrderRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String orderNumber;
    private String clientName;
    private Integer unitsOrdered;
    private String status; // Pending, In Production, Completed, Shipped
    private String deliveryDate;

    public OrderRecord() {}

    public OrderRecord(String orderNumber, String clientName, Integer unitsOrdered, String status, String deliveryDate) {
        this.orderNumber = orderNumber;
        this.clientName = clientName;
        this.unitsOrdered = unitsOrdered;
        this.status = status;
        this.deliveryDate = deliveryDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getOrderNumber() { return orderNumber; }
    public void setOrderNumber(String orderNumber) { this.orderNumber = orderNumber; }

    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }

    public Integer getUnitsOrdered() { return unitsOrdered; }
    public void setUnitsOrdered(Integer unitsOrdered) { this.unitsOrdered = unitsOrdered; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getDeliveryDate() { return deliveryDate; }
    public void setDeliveryDate(String deliveryDate) { this.deliveryDate = deliveryDate; }
}
