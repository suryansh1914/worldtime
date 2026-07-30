// worldtime/versions/versionManager.js

/**
 * Version Manager (Directive 7)
 * Tracks the version of each plugin/agent to allow easy rollbacks.
 */
const AGENT_VERSIONS = {
    'WriterAgent': 'v1.2.0',
    'SEOAgent': 'v3.1.0',
    'FactChecker': 'v2.0.1',
    'DecisionEngine': 'v2.5.0',
    'TrendRadar': 'v1.0.0'
};

function getAgentVersion(agentName) {
    return AGENT_VERSIONS[agentName] || 'v1.0.0';
}

function logAgentExecution(agentName, taskId) {
    const version = getAgentVersion(agentName);
    // In a real DB, we would log that Task X was completed by Agent Y at Version Z.
    // If a bug is found, we know exactly which version caused it.
    return { agent: agentName, version, taskId, timestamp: new Date().toISOString() };
}

module.exports = { getAgentVersion, logAgentExecution, AGENT_VERSIONS };
