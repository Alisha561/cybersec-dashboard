-- Database Schema for Cybersecurity Incident Response System

-- Table: Users (For JWT Authentication)
CREATE TABLE Users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'analyst',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: Events
CREATE TABLE Events (
    event_id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    source VARCHAR(100) NOT NULL,
    type VARCHAR(100) NOT NULL,
    severity VARCHAR(20) CHECK (severity IN ('Low', 'Medium', 'High', 'Critical')),
    description TEXT
);

-- Table: Alerts (Weak Entity Dependent on Events)
-- Uses composite primary key and ON DELETE CASCADE to enforce weak entity relationship
CREATE TABLE Alerts (
    alert_id SERIAL,
    event_id INT,
    alert_type VARCHAR(100) NOT NULL,
    risk_level VARCHAR(20) CHECK (risk_level IN ('Low', 'Medium', 'High', 'Critical')),
    status VARCHAR(20) DEFAULT 'Open' CHECK (status IN ('Open', 'Investigating', 'Resolved', 'Closed')),
    PRIMARY KEY (alert_id, event_id), 
    FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE
);

-- Table: Vulnerabilities
CREATE TABLE Vulnerabilities (
    vuln_id SERIAL PRIMARY KEY,
    cve_id VARCHAR(20),
    description TEXT NOT NULL,
    severity VARCHAR(20) CHECK (severity IN ('Low', 'Medium', 'High', 'Critical')),
    system_affected VARCHAR(100) NOT NULL
);

-- Table: Threats
CREATE TABLE Threats (
    threat_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    impact_level VARCHAR(20) CHECK (impact_level IN ('Low', 'Medium', 'High', 'Critical')),
    actor VARCHAR(100)
);

-- Table: Mitigation_Actions
CREATE TABLE Mitigation_Actions (
    action_id SERIAL PRIMARY KEY,
    threat_id INT REFERENCES Threats(threat_id) ON DELETE CASCADE,
    action_description TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Completed', 'Failed')),
    assigned_to INT REFERENCES Users(user_id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Initial Admin User (password should be hashed in application, this is just structural)
-- INSERT INTO Users (username, email, password_hash, role) VALUES ('admin', 'admin@soc.local', 'hashed_password_here', 'admin');
