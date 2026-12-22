-- NeuroTwin Database Schema
-- Run this on MySQL before starting the backend

CREATE DATABASE IF NOT EXISTS neurotwin_db;
USE neurotwin_db;

CREATE TABLE IF NOT EXISTS machines (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    machine_id VARCHAR(50),
    name VARCHAR(255),
    type VARCHAR(100),
    status VARCHAR(50),
    health_score DOUBLE,
    vibration DOUBLE,
    temperature DOUBLE,
    oee DOUBLE,
    next_maintenance VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS production (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    time_slot VARCHAR(20),
    actual_output INT,
    target_output INT,
    efficiency_pct DOUBLE
);

CREATE TABLE IF NOT EXISTS recommendations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    category VARCHAR(100),
    description TEXT,
    expected_impact VARCHAR(255),
    confidence_score VARCHAR(50),
    status VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    message TEXT,
    severity VARCHAR(50),
    timestamp VARCHAR(100),
    is_read BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS inventory (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(100),
    name VARCHAR(255),
    category VARCHAR(100),
    current_stock INT,
    min_threshold INT,
    unit VARCHAR(50),
    status VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS waste_records (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category VARCHAR(100),
    weight_kg DOUBLE,
    recycled_pct DOUBLE,
    cost_impact_usd DOUBLE,
    primary_cause VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS energy_usage (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    day VARCHAR(20),
    grid_kwh DOUBLE,
    solar_kwh DOUBLE,
    co2_tonnes DOUBLE
);

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    full_name VARCHAR(255),
    email VARCHAR(255),
    role VARCHAR(100),
    department VARCHAR(100),
    status VARCHAR(50),
    created_at DATETIME
);
