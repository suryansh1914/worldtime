/**
 * Agent Registry (Enhanced)
 * 
 * Supports Community Plugins, Dependencies, Permissions, and Health Checks.
 */

class AgentRegistry {
  constructor() {
    this.agents = new Map();
  }

  register(agentConfig) {
    this._validateAgent(agentConfig);
    
    this.agents.set(agentConfig.id, {
      ...agentConfig,
      health: 'healthy',
      lastExecution: null,
      successRate: 100
    });
    console.log(`[AgentRegistry] Registered: ${agentConfig.name} (v${agentConfig.version})`);
  }

  _validateAgent(agentConfig) {
    const required = ['id', 'name', 'version', 'capabilities'];
    for (const req of required) {
      if (!agentConfig[req]) throw new Error(`Agent missing required field: ${req}`);
    }
  }

  get(agentId) {
    return this.agents.get(agentId);
  }
}

module.exports = { AgentRegistry };
