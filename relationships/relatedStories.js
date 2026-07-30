// worldtime/relationships/relatedStories.js
const { searchArticles } = require('../memory/history/memoryStore');

/**
 * Story Relationship Engine (Directive 4)
 * Finds related stories and builds timelines of events.
 */
function findRelatedCoverage(currentTitle, category) {
    // Basic relationship: search for similar keywords in recent history
    const keywords = currentTitle.split(' ').filter(w => w.length > 4);
    let related = [];
    
    for (const kw of keywords) {
        const matches = searchArticles(kw);
        related = [...related, ...matches];
    }
    
    // Deduplicate related articles
    const uniqueRelated = Array.from(new Set(related.map(a => a.id)))
        .map(id => related.find(a => a.id === id))
        .filter(a => a.title !== currentTitle)
        .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
        .slice(0, 3); // Max 3 related

    return uniqueRelated;
}

module.exports = { findRelatedCoverage };
