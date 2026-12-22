package com.neurotwin.app.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String empCode;
    private String name;
    private String shift;
    private String role;
    private String assignedMachine;

    public Employee() {}

    public Employee(String empCode, String name, String shift, String role, String assignedMachine) {
        this.empCode = empCode;
        this.name = name;
        this.shift = shift;
        this.role = role;
        this.assignedMachine = assignedMachine;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmpCode() { return empCode; }
    public void setEmpCode(String empCode) { this.empCode = empCode; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getShift() { return shift; }
    public void setShift(String shift) { this.shift = shift; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getAssignedMachine() { return assignedMachine; }
    public void setAssignedMachine(String assignedMachine) { this.assignedMachine = assignedMachine; }
}
