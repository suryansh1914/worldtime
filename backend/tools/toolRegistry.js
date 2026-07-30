/**
 * Tool Registry
 * 
 * Central hub for all tools an Agent can invoke.
 * Supports: RSS, REST, Filesystem, Browser, MCP, Shell.
 */

class ToolRegistry {
  constructor() {
    this.tools = new Map();
  }

  register(toolConfig) {
    this.tools.set(toolConfig.id, toolConfig);
    console.log(`[ToolRegistry] Registered Tool: ${toolConfig.id}`);
  }

  async executeTool(toolId, params, agentId) {
    const tool = this.tools.get(toolId);
    if (!tool) throw new Error(`Tool ${toolId} not found`);

    console.log(`[ToolExecution] Agent ${agentId} executing ${toolId}`);
    try {
      const startTime = Date.now();
      const result = await tool.execute(params);
      const latency = Date.now() - startTime;
      
      return { success: true, result, latency };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

// Mock Foundation Tools
const RSSReader = {
  id: 'rss_reader',
  description: 'Read XML RSS Feeds',
  execute: async (url) => { return [{ title: "Mock Headline" }]; }
};

const WebSearch = {
  id: 'web_search',
  description: 'Search the live web',
  execute: async (query) => { return [{ url: "https://mock.com", snippet: "Mock Result" }]; }
};

module.exports = { ToolRegistry, RSSReader, WebSearch };
