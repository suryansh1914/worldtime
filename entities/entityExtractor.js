// worldtime/entities/entityExtractor.js
const { callAI } = require('../api/clients/openrouter');
const { addEntityNode, addEdge } = require('../knowledge/graphStore');

/**
 * Entity Recognition Engine (Directive 3)
 * Automatically extracts Person, Company, Country, Crypto, Product, etc.
 */
async function extractEntities(text) {
    const prompt = `Extract the most important entities from the following text.
    Return ONLY JSON in this format:
    {
      "entities": [
        { "name": "Apple", "type": "Company" },
        { "name": "Tim Cook", "type": "Person" },
        { "name": "USA", "type": "Country" }
      ]
    }
    Text: ${text.substring(0, 3000)}`;

    try {
        const result = await callAI("You are an elite NLP Entity Recognition AI.", prompt, true, 1000);
        
        if (result && result.entities) {
            // Save to Knowledge Graph
            result.entities.forEach(entity => {
                const id = entity.name.toLowerCase().replace(/\s+/g, '_');
                addEntityNode(id, entity.type, entity.name);
            });

            // Create edges between all extracted entities (Co-occurrence)
            for (let i = 0; i < result.entities.length; i++) {
                for (let j = i + 1; j < result.entities.length; j++) {
                    const id1 = result.entities[i].name.toLowerCase().replace(/\s+/g, '_');
                    const id2 = result.entities[j].name.toLowerCase().replace(/\s+/g, '_');
                    addEdge(id1, id2, 'CO_OCCURRENCE');
                }
            }
        }
        return result.entities || [];
    } catch (e) {
        console.error('[Entity Extractor] Failed to extract entities.', e.message);
        return [];
    }
}

module.exports = { extractEntities };
