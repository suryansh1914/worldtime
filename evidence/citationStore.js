// worldtime/evidence/citationStore.js

/**
 * Citation Store (Phase 3)
 * Keeps a persistent database of all sources cited across the entire news network.
 * Used for preventing duplicate citations and tracking source reliability over time.
 */
const fs = require('fs');
const path = require('path');

const CITATION_DB = path.join(__dirname, 'citations.json');

if (!fs.existsSync(CITATION_DB)) {
    fs.writeFileSync(CITATION_DB, JSON.stringify({ sources: {} }, null, 2));
}

function recordCitation(url, storyId, wasFactual) {
    const data = JSON.parse(fs.readFileSync(CITATION_DB, 'utf8'));
    
    if (!data.sources[url]) {
        data.sources[url] = { citedCount: 0, factCheckPasses: 0, factCheckFails: 0, stories: [] };
    }
    
    const record = data.sources[url];
    record.citedCount += 1;
    if (wasFactual) record.factCheckPasses += 1;
    else record.factCheckFails += 1;
    
    if (!record.stories.includes(storyId)) {
        record.stories.push(storyId);
    }
    
    fs.writeFileSync(CITATION_DB, JSON.stringify(data, null, 2));
}

module.exports = { recordCitation };
