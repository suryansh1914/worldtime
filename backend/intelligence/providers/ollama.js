const ProviderInterface = require('./providerInterface');

class OllamaProvider extends ProviderInterface {
  constructor(baseUrl = 'http://localhost:11434') {
    super();
    this.baseUrl = baseUrl;
  }

  async validate() {
    try {
      const res = await fetch(this.baseUrl);
      return res.ok || res.status === 200;
    } catch(e) { return false; }
  }

  async generate(prompt, options = {}) {
    const model = options.model || 'llama3';
    const startTime = Date.now();
    
    try {
      const response = await fetch(`${this.baseUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, prompt, stream: false })
      });

      if (!response.ok) throw new Error(`Ollama Error: ${response.statusText}`);
      const data = await response.json();
      
      const latency = Date.now() - startTime;
      
      return {
        success: true,
        content: data.response,
        metadata: {
          provider: 'ollama',
          model,
          latency_ms: latency,
          usage: { prompt_tokens: data.prompt_eval_count || 0, completion_tokens: data.eval_count || 0 },
          cost_estimate: 0 // Free
        }
      };
    } catch (e) {
      throw new Error(`OLLAMA_FAILED: ${e.message}`);
    }
  }

  estimateCost() { return 0; }
}

module.exports = OllamaProvider;
