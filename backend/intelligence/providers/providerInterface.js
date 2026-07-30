/**
 * Universal Provider Interface
 * 
 * Every LLM Adapter must implement this contract.
 */

class ProviderInterface {
  async initialize() { throw new Error("Not implemented"); }
  async validate(apiKey) { throw new Error("Not implemented"); }
  async listModels() { throw new Error("Not implemented"); }
  async generate(prompt, options) { throw new Error("Not implemented"); }
  async stream(prompt, options) { throw new Error("Not implemented"); }
  async embeddings(text) { throw new Error("Not implemented"); }
  async health() { throw new Error("Not implemented"); }
  estimateCost(model, usage) { throw new Error("Not implemented"); }
}

module.exports = ProviderInterface;
