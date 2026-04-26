-- Advanced SQL Queries for Cybersecurity Incident Response System

-- 1. Event-Alert Correlation (JOIN)
-- Find all alerts and their corresponding event details, filtering by High/Critical risk
SELECT 
    a.alert_id, 
    a.alert_type, 
    a.risk_level, 
    a.status,
    e.timestamp AS event_time, 
    e.source, 
    e.type AS event_type, 
    e.severity AS event_severity
FROM 
    Alerts a
JOIN 
    Events e ON a.event_id = e.event_id
WHERE 
    a.risk_level IN ('High', 'Critical')
ORDER BY 
    e.timestamp DESC;

-- 2. Attack Pattern Detection (Aggregation & Having)
-- Identify sources generating a high volume of events in a short period (potential DDoS or brute force)
SELECT 
    source, 
    type, 
    COUNT(event_id) AS event_count,
    MIN(timestamp) AS first_seen,
    MAX(timestamp) AS last_seen
FROM 
    Events
GROUP BY 
    source, type
HAVING 
    COUNT(event_id) > 100 -- threshold for attack pattern
ORDER BY 
    event_count DESC;

-- 3. Risk Level Calculation & Dashboard Stats (Aggregate)
-- Calculate the distribution of alerts by risk level
SELECT 
    risk_level, 
    COUNT(*) as total_alerts,
    ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Alerts), 2) AS percentage
FROM 
    Alerts
GROUP BY 
    risk_level
ORDER BY 
    total_alerts DESC;

-- 4. Most Frequent Threats (Left Join & Group By)
-- Find threats that have the most mitigation actions pending or in progress
SELECT 
    t.threat_id,
    t.name,
    t.impact_level,
    COUNT(m.action_id) as pending_actions_count
FROM 
    Threats t
LEFT JOIN 
    Mitigation_Actions m ON t.threat_id = m.threat_id 
    AND m.status IN ('Pending', 'In Progress')
GROUP BY 
    t.threat_id, t.name, t.impact_level
ORDER BY 
    pending_actions_count DESC, t.impact_level DESC;

-- 5. Incident Prioritization (Window Functions / Complex Order By)
-- Prioritize unresolved alerts based on a combination of alert risk and underlying event severity
SELECT 
    a.alert_id,
    a.alert_type,
    e.source,
    a.risk_level,
    e.severity AS event_severity,
    CASE 
        WHEN a.risk_level = 'Critical' AND e.severity = 'Critical' THEN 1
        WHEN a.risk_level = 'Critical' THEN 2
        WHEN a.risk_level = 'High' AND e.severity = 'High' THEN 3
        WHEN a.risk_level = 'High' THEN 4
        ELSE 5
    END as priority_score
FROM 
    Alerts a
JOIN 
    Events e ON a.event_id = e.event_id
WHERE 
    a.status != 'Closed'
ORDER BY 
    priority_score ASC, e.timestamp DESC;
