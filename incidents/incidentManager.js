// worldtime/incidents/incidentManager.js
const fs = require('fs');
const path = require('path');

/**
 * Incident Manager (Directive 5)
 * Tracks all errors and system failures as trackable Incidents (INC-xxxxxx).
 */
const INCIDENT_FILE = path.join(__dirname, 'incidents.json');

if (!fs.existsSync(INCIDENT_FILE)) {
    fs.writeFileSync(INCIDENT_FILE, JSON.stringify({ nextId: 1, incidents: [] }, null, 2));
}

function createIncident(title, severity, details) {
    const data = JSON.parse(fs.readFileSync(INCIDENT_FILE, 'utf8'));
    
    const incId = `INC-${String(data.nextId).padStart(6, '0')}`;
    data.nextId += 1;
    
    const incident = {
        id: incId,
        title,
        severity, // 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'
        status: 'OPEN',
        details,
        createdAt: new Date().toISOString(),
        resolvedAt: null
    };
    
    data.incidents.push(incident);
    fs.writeFileSync(INCIDENT_FILE, JSON.stringify(data, null, 2));
    
    console.error(`[Incident Manager] 🚨 New Incident Created: ${incId} - ${title} [${severity}]`);
    return incId;
}

function resolveIncident(incId, resolutionNotes) {
    const data = JSON.parse(fs.readFileSync(INCIDENT_FILE, 'utf8'));
    const incident = data.incidents.find(i => i.id === incId);
    
    if (incident) {
        incident.status = 'RESOLVED';
        incident.resolutionNotes = resolutionNotes;
        incident.resolvedAt = new Date().toISOString();
        fs.writeFileSync(INCIDENT_FILE, JSON.stringify(data, null, 2));
        console.log(`[Incident Manager] ✅ Incident ${incId} Resolved.`);
    }
}

module.exports = { createIncident, resolveIncident };
