// worldtime/core/auth/sessionManager.js
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

/**
 * Session Manager (CEO Decision)
 * Replaces basic auth with proper Token/Session based authentication.
 */
const SESSION_FILE = path.join(__dirname, 'sessions.json');

if (!fs.existsSync(SESSION_FILE)) {
    fs.writeFileSync(SESSION_FILE, JSON.stringify({ activeSessions: {} }, null, 2));
}

function createSession(userId, role) {
    const data = JSON.parse(fs.readFileSync(SESSION_FILE, 'utf8'));
    const token = crypto.randomBytes(32).toString('hex');
    
    data.activeSessions[token] = {
        userId,
        role,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
    };
    
    fs.writeFileSync(SESSION_FILE, JSON.stringify(data, null, 2));
    return token;
}

function validateSession(token) {
    if (!token) return false;
    
    const data = JSON.parse(fs.readFileSync(SESSION_FILE, 'utf8'));
    const session = data.activeSessions[token];
    
    if (!session) return false;
    
    if (new Date(session.expiresAt) < new Date()) {
        // Expired
        delete data.activeSessions[token];
        fs.writeFileSync(SESSION_FILE, JSON.stringify(data, null, 2));
        return false;
    }
    
    return session; // Returns { userId, role }
}

module.exports = { createSession, validateSession };
