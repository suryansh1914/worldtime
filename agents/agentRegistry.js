// worldtime/agents/agentRegistry.js

/**
 * Dynamic Agent Registry Framework
 * Allows adding new AI agents seamlessly without breaking or rewriting pipeline architecture.
 */
const agentsRegistry = new Map();

function registerAgent(id, name, executeFn) {
    agentsRegistry.set(id, {
        id,
        name,
        executeFn,
        registeredAt: new Date().toISOString()
    });
    console.log(`[Agent Registry] 🤖 Registered Agent: [${name}] (ID: ${id})`);
}

function getAgent(id) {
    return agentsRegistry.get(id);
}

function getAllAgents() {
    return Array.from(agentsRegistry.values());
}

module.exports = { registerAgent, getAgent, getAllAgents };
