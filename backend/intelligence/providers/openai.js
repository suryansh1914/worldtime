const ProviderInterface = require('./providerInterface');

class OpenAIProvider extends ProviderInterface {
  constructor(apiKey) {
    super();
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.openai.com/v1';
  }

  async validate(apiKey) {
    try {
      const res = await fetch(`${this.baseUrl}/models`, {
        headers: { 'Authorization': `Bearer ${apiKey}` }
      });
      return res.ok;
    } catch(e) { return false; }
  }

  async generate(prompt, options = {}) {
    const model = options.model || 'gpt-4o';
    const startTime = Date.now();
    
    // Fallback if no real API key provided, just throw so Router handles it
    if (!this.apiKey) throw new Error("MISSING_API_KEY");

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) throw new Error(`OpenAI Error: ${response.statusText}`);
    const data = await response.json();
    
    const latency = Date.now() - startTime;
    const usage = data.usage || { prompt_tokens: 0, completion_tokens: 0 };
    
    return {
      success: true,
      content: data.choices[0].message.content,
      metadata: {
        provider: 'openai',
        model,
        latency_ms: latency,
        usage,
        cost_estimate: this.estimateCost(model, usage)
      }
    };
  }

  estimateCost(model, usage) {
    const rate = model === 'gpt-4o' ? { p: 0.005, c: 0.015 } : { p: 0.001, c: 0.002 };
    return ((usage.prompt_tokens / 1000) * rate.p) + ((usage.completion_tokens / 1000) * rate.c);
  }
}

module.exports = OpenAIProvider;
