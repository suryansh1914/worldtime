const ProviderInterface = require('./providerInterface');

class MockProvider extends ProviderInterface {
  async generate(prompt, options = {}) {
    const startTime = Date.now();
    await new Promise(r => setTimeout(r, 500)); // Simulating network latency
    
    return {
      success: true,
      content: `[MOCK FALLBACK] Successfully generated response for prompt: "${prompt.substring(0, 30)}..."`,
      metadata: {
        provider: 'mock',
        model: 'mock-model',
        latency_ms: Date.now() - startTime,
        usage: { prompt_tokens: 15, completion_tokens: 30 },
        cost_estimate: 0
      }
    };
  }
  estimateCost() { return 0; }
}
module.exports = MockProvider;
