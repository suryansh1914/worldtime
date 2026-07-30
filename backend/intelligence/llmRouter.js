/**
 * Advanced LLM Router
 * 
 * Supports Automatic Failover, Circuit Breaking, and Fallback chains.
 * Execution Flow: Ollama -> Cloud Provider -> Mock Fallback.
 */

const circuitBreaker = require('./circuitBreaker');
const OpenAIProvider = require('./providers/openai');
const OllamaProvider = require('./providers/ollama');
const MockProvider = require('./providers/mock');

class LLMRouter {
  constructor() {
    this.providers = {
      'openai': new OpenAIProvider(process.env.OPENAI_API_KEY),
      'ollama': new OllamaProvider(),
      'mock': new MockProvider()
    };
  }

  async routeRequest(prompt, options = {}) {
    const fallbackChain = ['ollama', 'openai', 'mock']; // Order of preference
    
    for (const providerId of fallbackChain) {
      if (!circuitBreaker.canExecute(providerId)) {
        console.log(`[Router] Skipping ${providerId} (Circuit OPEN)`);
        continue;
      }

      console.log(`[Router] Attempting execution with ${providerId}...`);
      const provider = this.providers[providerId];
      
      try {
        const result = await provider.generate(prompt, options);
        circuitBreaker.recordSuccess(providerId);
        
        // Log observability metrics to DB here...
        return result;
        
      } catch (error) {
        console.error(`[Router] ${providerId} execution failed:`, error.message);
        circuitBreaker.recordFailure(providerId);
        // Continue to the next provider in the fallback chain
      }
    }
    
    throw new Error("ALL_PROVIDERS_FAILED");
  }
}

module.exports = new LLMRouter();
