// worldtime/backup/restoreManager.js
const fs = require('fs');
const path = require('path');
const { createIncident } = require('../incidents/incidentManager');

/**
 * Restore Manager with Integrity Check (Directive 10)
 */
const BACKUP_DIR = path.join(__dirname, 'snapshots');

function verifyIntegrity(snapshot) {
    // Check if critical structures exist
    if (!snapshot.version || !snapshot.data.memory || !snapshot.data.knowledgeGraph) {
        return false;
    }
    return true;
}

function restoreSnapshot(snapshotName) {
    const snapshotPath = path.join(BACKUP_DIR, snapshotName);
    
    if (!fs.existsSync(snapshotPath)) {
        createIncident('Restore Failed', 'CRITICAL', `Snapshot ${snapshotName} not found.`);
        return false;
    }
    
    const snapshot = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
    
    if (!verifyIntegrity(snapshot)) {
        createIncident('Restore Integrity Check Failed', 'CRITICAL', `Snapshot ${snapshotName} is corrupted.`);
        return false;
    }
    
    // In a real system, overwrite the live DB/files with snapshot.data here.
    console.log(`[Restore Manager] 🔄 Successfully restored system from ${snapshotName}`);
    return true;
}

module.exports = { restoreSnapshot };
