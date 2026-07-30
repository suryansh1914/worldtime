// worldtime/api/clients/openrouter.js
const axios = require('axios');
const apiConfig = require('../../config/api.json');

/**
 * Modular OpenRouter Client
 * Clean, decoupled API wrapper with configuration management & automatic retry.
 */
async function callAI(systemPrompt, userPrompt, jsonMode = false, maxTokens = 4000) {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) throw new Error("Missing OPENROUTER_API_KEY");

    const model = apiConfig.openrouter.defaultModel;

    for (let attempt = 0; attempt < 3; attempt++) {
        try {
            const response = await axios.post(apiConfig.openrouter.baseUrl, {
                model: model,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                temperature: 0.7,
                max_tokens: maxTokens,
                ...(jsonMode && { response_format: { type: "json_object" } })
            }, {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': apiConfig.openrouter.referer,
                    'X-Title': apiConfig.openrouter.title
                },
                timeout: apiConfig.openrouter.timeout
            });

            const content = response.data.choices[0].message.content;
            if (jsonMode) return JSON.parse(content);
            return content;
        } catch (e) {
            if (e.response && e.response.status === 429) {
                const waitTime = (attempt + 1) * 15000;
                console.log(`[OpenRouter Client] Rate limited. Waiting ${waitTime / 1000}s...`);
                await new Promise(r => setTimeout(r, waitTime));
            } else {
                console.error('[OpenRouter Client Error]', e.response ? e.response.data : e.message);
                throw e;
            }
        }
    }
    throw new Error('OpenRouter Client failed after 3 retries.');
}

module.exports = { callAI };
