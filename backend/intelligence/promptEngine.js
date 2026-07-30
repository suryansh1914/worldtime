/**
 * Prompt Engine
 * 
 * Manages prompt templates, versioning, variable injection, and rollbacks.
 */

class PromptEngine {
  constructor() {
    // In-memory mock for now. Will map to DB later.
    this.prompts = new Map(); // key -> list of versions
  }

  savePrompt(key, content, author = "system") {
    const history = this.prompts.get(key) || [];
    const version = history.length + 1;
    
    const newPrompt = {
      version,
      content,
      author,
      timestamp: Date.now()
    };
    
    history.push(newPrompt);
    this.prompts.set(key, history);
    return version;
  }

  getPrompt(key, version = null) {
    const history = this.prompts.get(key);
    if (!history || history.length === 0) return null;
    
    if (version) {
      return history.find(p => p.version === version);
    }
    
    // Return latest
    return history[history.length - 1];
  }

  renderPrompt(key, variables = {}) {
    const promptObj = this.getPrompt(key);
    if (!promptObj) throw new Error(`Prompt not found: ${key}`);
    
    let rendered = promptObj.content;
    for (const [varName, varValue] of Object.entries(variables)) {
      rendered = rendered.replace(new RegExp(`{{${varName}}}`, 'g'), varValue);
    }
    return rendered;
  }
}

module.exports = { PromptEngine };
