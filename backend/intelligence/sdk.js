/**
 * WorldTime Developer SDK
 * 
 * Provides the foundation for defining and registering custom agents 
 * into the WorldTime Framework.
 */

class Agent {
  constructor(config) {
    this.id = config.id;
    this.name = config.name;
    this.role = config.role;
    this.description = config.description;
    
    // Default task profile for routing
    this.taskProfile = config.taskProfile || {
      cost: "medium",
      context: "short",
      reasoning: false,
      creative: false
    };
    
    this.tools = config.tools || [];
  }

  // Placeholder for the execution entrypoint
  async execute(taskContext, runtime) {
    throw new Error("Agent must implement execute(taskContext, runtime)");
  }
}

class AgentRegistry {
  constructor() {
    this.agents = new Map();
  }

  register(agent) {
    if (!(agent instanceof Agent)) {
      throw new Error("Only instances of Agent can be registered");
    }
    this.agents.set(agent.id, agent);
    console.log(`[Registry] Registered Agent: ${agent.name} (${agent.id})`);
  }

  get(agentId) {
    return this.agents.get(agentId);
  }

  listAll() {
    return Array.from(this.agents.values());
  }
}

module.exports = { Agent, AgentRegistry };
