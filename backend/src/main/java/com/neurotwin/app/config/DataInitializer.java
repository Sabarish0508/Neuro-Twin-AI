package com.neurotwin.app.config;

import com.neurotwin.app.entity.*;
import com.neurotwin.app.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final MachineRepository machineRepository;
    private final ProductionRepository productionRepository;
    private final RecommendationRepository recommendationRepository;
    private final NotificationRepository notificationRepository;
    private final InventoryRepository inventoryRepository;
    private final WasteRepository wasteRepository;
    private final UserRepository userRepository;
    private final EnergyRepository energyRepository;
    private final FactoryRepository factoryRepository;
    private final EmployeeRepository employeeRepository;
    private final MaintenanceLogRepository maintenanceLogRepository;
    private final OrderRepository orderRepository;
    private final QualityReportRepository qualityReportRepository;
    private final SupplierRepository supplierRepository;
    private final AuditLogRepository auditLogRepository;

    public DataInitializer(MachineRepository machineRepository,
                           ProductionRepository productionRepository,
                           RecommendationRepository recommendationRepository,
                           NotificationRepository notificationRepository,
                           InventoryRepository inventoryRepository,
                           WasteRepository wasteRepository,
                           UserRepository userRepository,
                           EnergyRepository energyRepository,
                           FactoryRepository factoryRepository,
                           EmployeeRepository employeeRepository,
                           MaintenanceLogRepository maintenanceLogRepository,
                           OrderRepository orderRepository,
                           QualityReportRepository qualityReportRepository,
                           SupplierRepository supplierRepository,
                           AuditLogRepository auditLogRepository) {
        this.machineRepository = machineRepository;
        this.productionRepository = productionRepository;
        this.recommendationRepository = recommendationRepository;
        this.notificationRepository = notificationRepository;
        this.inventoryRepository = inventoryRepository;
        this.wasteRepository = wasteRepository;
        this.userRepository = userRepository;
        this.energyRepository = energyRepository;
        this.factoryRepository = factoryRepository;
        this.employeeRepository = employeeRepository;
        this.maintenanceLogRepository = maintenanceLogRepository;
        this.orderRepository = orderRepository;
        this.qualityReportRepository = qualityReportRepository;
        this.supplierRepository = supplierRepository;
        this.auditLogRepository = auditLogRepository;
    }

    @Override
    public void run(String... args) {

        if (machineRepository.count() == 0) {
            machineRepository.save(new Machine("M-101", "CNC Milling Cell 01", "CNC Milling", "Optimal", 98.2, 1.2, 42.5, 94.1, "In 12 Days"));
            machineRepository.save(new Machine("M-102", "Robotic Welding Station 02", "Robotic Arm", "Optimal", 96.5, 1.4, 45.0, 92.8, "In 8 Days"));
            machineRepository.save(new Machine("M-103", "Stamping Press Alpha", "Heavy Stamping", "Warning", 81.4, 3.9, 68.2, 79.5, "Action Required"));
            machineRepository.save(new Machine("M-104", "Laser Cutting System 04", "Laser Cutter", "Optimal", 95.8, 1.1, 39.8, 96.0, "In 19 Days"));
            machineRepository.save(new Machine("M-105", "Automated Packaging Line 05", "Packaging", "Optimal", 94.0, 1.8, 41.2, 91.5, "In 14 Days"));
            machineRepository.save(new Machine("M-106", "Thermal Heat Treatment Furnace", "Furnace", "Critical", 64.1, 4.8, 92.0, 61.2, "Urgent Repair Needed"));
        }

        if (productionRepository.count() == 0) {
            productionRepository.save(new ProductionRecord("06:00", 1200, 1250, 96.0));
            productionRepository.save(new ProductionRecord("08:00", 1450, 1400, 103.5));
            productionRepository.save(new ProductionRecord("10:00", 1620, 1600, 101.2));
            productionRepository.save(new ProductionRecord("12:00", 1580, 1600, 98.75));
            productionRepository.save(new ProductionRecord("14:00", 1710, 1650, 103.6));
            productionRepository.save(new ProductionRecord("16:00", 1690, 1700, 99.4));
        }

        if (recommendationRepository.count() == 0) {
            recommendationRepository.save(new Recommendation("Optimize Stamping Spindle Speed", "Maintenance", "Reduce RPM by 8% to prevent bearing friction.", "Extends tool life by 35%", "94% Confidence", "Pending"));
            recommendationRepository.save(new Recommendation("Activate Generative Nesting Algorithm", "Waste", "Deploy AI nesting for laser cutter sheet metal allocation.", "Saves $1,850/wk", "98% Confidence", "Pending"));
            recommendationRepository.save(new Recommendation("Shift Solar Load Pre-Heating", "Sustainability", "Pre-heat furnace during peak solar yield at 13:00.", "Reduces grid cost by $1,450 daily", "91% Confidence", "Pending"));
        }

        if (notificationRepository.count() == 0) {
            notificationRepository.save(new NotificationItem("Machine 3 Vibration Alert", "Spindle peak detected at 3.9mm/s.", "High", "10 mins ago", false));
            notificationRepository.save(new NotificationItem("Shift A Quota Completed", "Daily production exceeded by +3.6%.", "Info", "1 hr ago", false));
            notificationRepository.save(new NotificationItem("Inventory Low Stock", "Raw Aluminum Sheet 6061 below minimum threshold.", "Medium", "2 hrs ago", false));
        }

        if (inventoryRepository.count() == 0) {
            inventoryRepository.save(new InventoryItem("SKU-001", "Raw Aluminum Sheet 6061", "Raw Material", 120, 200, "Sheets", "Low Stock"));
            inventoryRepository.save(new InventoryItem("SKU-002", "Steel Rod 12mm", "Raw Material", 540, 100, "Rods", "In Stock"));
            inventoryRepository.save(new InventoryItem("SKU-003", "Hydraulic Oil ISO 46", "Consumable", 80, 50, "Liters", "In Stock"));
            inventoryRepository.save(new InventoryItem("SKU-004", "Welding Wire ER70S-6", "Consumable", 30, 40, "Rolls", "Low Stock"));
            inventoryRepository.save(new InventoryItem("SKU-005", "Cutting Inserts CNMG", "Tooling", 200, 50, "Pieces", "In Stock"));
        }

        if (wasteRepository.count() == 0) {
            wasteRepository.save(new WasteRecord("Metal Scrap", 320.5, 78.0, 1240.0, "Laser cutting edge offcuts"));
            wasteRepository.save(new WasteRecord("Coolant Waste", 45.0, 30.0, 380.0, "Machine coolant overflow"));
            wasteRepository.save(new WasteRecord("Packaging Waste", 18.2, 90.0, 95.0, "Excess cardboard and wrap"));
            wasteRepository.save(new WasteRecord("Defective Parts", 62.0, 15.0, 2100.0, "Stamping press misalignment"));
        }

        if (userRepository.count() == 0) {
            userRepository.save(new User("admin", "Admin User", "admin@neurotwin.ai", "PLANT_MANAGER", "Operations", "ACTIVE"));
            userRepository.save(new User("eng01", "Ravi Kumar", "ravi@neurotwin.ai", "MAINTENANCE_ENGINEER", "Maintenance", "ACTIVE"));
            userRepository.save(new User("sus01", "Priya Nair", "priya@neurotwin.ai", "SUSTAINABILITY_OFFICER", "Sustainability", "ACTIVE"));
        }

        if (energyRepository.count() == 0) {
            energyRepository.save(new EnergyUsage("Mon", 4200.0, 980.0, 3.1));
            energyRepository.save(new EnergyUsage("Tue", 3900.0, 1100.0, 2.9));
            energyRepository.save(new EnergyUsage("Wed", 4500.0, 850.0, 3.4));
            energyRepository.save(new EnergyUsage("Thu", 4100.0, 1200.0, 3.0));
            energyRepository.save(new EnergyUsage("Fri", 3800.0, 1350.0, 2.7));
            energyRepository.save(new EnergyUsage("Sat", 2900.0, 1500.0, 2.1));
            energyRepository.save(new EnergyUsage("Sun", 1800.0, 1600.0, 1.3));
        }

        if (factoryRepository.count() == 0) {
            factoryRepository.save(new Factory("Chennai Plant Alpha", "Chennai, Tamil Nadu", 91.5, 5, "Operational"));
            factoryRepository.save(new Factory("Pune Plant Beta", "Pune, Maharashtra", 87.2, 4, "Operational"));
            factoryRepository.save(new Factory("Coimbatore Plant Gamma", "Coimbatore, Tamil Nadu", 78.4, 3, "Partial Shutdown"));
        }

        if (employeeRepository.count() == 0) {
            employeeRepository.save(new Employee("EMP-001", "Arjun Sharma", "Morning", "Machine Operator", "M-101"));
            employeeRepository.save(new Employee("EMP-002", "Divya Menon", "Morning", "Quality Inspector", "M-103"));
            employeeRepository.save(new Employee("EMP-003", "Karthik Raj", "Evening", "Maintenance Tech", "M-106"));
            employeeRepository.save(new Employee("EMP-004", "Sneha Pillai", "Night", "Machine Operator", "M-104"));
            employeeRepository.save(new Employee("EMP-005", "Mohan Das", "Morning", "Supervisor", "All"));
        }

        if (maintenanceLogRepository.count() == 0) {
            maintenanceLogRepository.save(new MaintenanceLog("M-103", "High spindle vibration detected", "Scheduled", "High", "2026-08-05", "Karthik Raj"));
            maintenanceLogRepository.save(new MaintenanceLog("M-106", "Furnace heating element failure", "In Progress", "Critical", "2026-08-03", "Karthik Raj"));
            maintenanceLogRepository.save(new MaintenanceLog("M-102", "Routine lubrication check", "Completed", "Low", "2026-07-28", "Mohan Das"));
            maintenanceLogRepository.save(new MaintenanceLog("M-101", "Coolant level top-up", "Completed", "Low", "2026-07-25", "Arjun Sharma"));
        }

        if (orderRepository.count() == 0) {
            orderRepository.save(new OrderRecord("ORD-2026-001", "Tata Motors Ltd", 5000, "In Production", "2026-08-15"));
            orderRepository.save(new OrderRecord("ORD-2026-002", "Mahindra & Mahindra", 3200, "Pending", "2026-08-22"));
            orderRepository.save(new OrderRecord("ORD-2026-003", "Bosch India", 1800, "Completed", "2026-07-30"));
            orderRepository.save(new OrderRecord("ORD-2026-004", "Ashok Leyland", 4100, "Shipped", "2026-07-20"));
        }

        if (qualityReportRepository.count() == 0) {
            qualityReportRepository.save(new QualityReport("BATCH-001", "CNC Milled Parts", 98.5, 3, "Pass"));
            qualityReportRepository.save(new QualityReport("BATCH-002", "Stamped Brackets", 84.2, 22, "Review"));
            qualityReportRepository.save(new QualityReport("BATCH-003", "Laser Cut Panels", 99.1, 1, "Pass"));
            qualityReportRepository.save(new QualityReport("BATCH-004", "Welded Frames", 91.7, 8, "Pass"));
        }

        if (supplierRepository.count() == 0) {
            supplierRepository.save(new Supplier("Steel Authority of India", "Raw Material", 94.5, "contact@sail.in"));
            supplierRepository.save(new Supplier("Hindustan Zinc Ltd", "Raw Material", 88.0, "supply@hindzinc.com"));
            supplierRepository.save(new Supplier("Castrol India", "Consumable", 97.2, "orders@castrol.in"));
            supplierRepository.save(new Supplier("Kennametal India", "Tooling", 92.8, "sales@kennametal.in"));
        }

        if (auditLogRepository.count() == 0) {
            auditLogRepository.save(new AuditLog("LOGIN", "admin", "2026-08-03 07:00:00", "Admin logged in from 192.168.1.10"));
            auditLogRepository.save(new AuditLog("RECOMMENDATION_EXECUTED", "admin", "2026-08-03 07:15:00", "Executed: Activate Generative Nesting Algorithm"));
            auditLogRepository.save(new AuditLog("MACHINE_UPDATED", "eng01", "2026-08-03 08:30:00", "Updated status of M-106 to Critical"));
            auditLogRepository.save(new AuditLog("INVENTORY_UPDATED", "admin", "2026-08-03 09:00:00", "Reorder placed for SKU-001 Aluminum Sheet"));
        }
    }
}
