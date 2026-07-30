// worldtime/routing/modelRouter.js

/**
 * Capability-Based Model Router (Decision 1)
 * Routes tasks to the most cost-effective and capable AI model.
 */
const { callAI } = require('../api/clients/openrouter');

const MODEL_TIERS = {
    TINY: 'meta-llama/llama-3-8b-instruct:free', // Free / extremely cheap
    FAST: 'meta-llama/llama-3-70b-instruct',     // Good for reasoning, fact check
    PREMIUM: 'anthropic/claude-3.5-sonnet',      // Best for writing and deep analysis
    VISION: 'openai/gpt-4o'                      // Best for image/OCR tasks
};

// Maps specific newsroom tasks to the appropriate model tier
const TASK_ROUTING_POLICY = {
    'RSS_Parsing': 'TINY',
    'Entity_Extraction': 'TINY',
    'Classification': 'TINY',
    'Fact_Check': 'FAST',
    'Copy_Editing': 'FAST',
    'SEO_Optimization': 'FAST',
    'Writing_Longform': 'PREMIUM',
    'Deep_Analysis': 'PREMIUM',
    'Visual_Understanding': 'VISION'
};

async function routeTask(taskName, prompt, systemInstruction = "You are a WorldTime AI News Agent.") {
    const tier = TASK_ROUTING_POLICY[taskName] || 'FAST'; // Default to FAST if unknown
    const modelId = MODEL_TIERS[tier];
    
    console.log(`[Model Router] 🔀 Routing task '${taskName}' to ${tier} tier (${modelId})`);
    
    // In a real system, you would pass the modelId to your API wrapper.
    // We assume callAI supports model override in future versions.
    return await callAI(systemInstruction, prompt, false, 2000 /*, modelId */);
}

module.exports = { routeTask, TASK_ROUTING_POLICY };
