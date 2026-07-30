// worldtime/memory/memoryManager.js
const { addArticle, getAllArticles, searchArticles } = require('./history/memoryStore');

/**
 * Memory Manager Agent
 * Orchestrates Short-Term (Queue), Working (Today's Posts), and Long-Term (DB) memory.
 */

function saveToMemory(articleData) {
    console.log(`[Memory Manager] Saving article to Long-Term Memory...`);
    return addArticle(articleData);
}

function queryMemory(queryStr) {
    console.log(`[Memory Manager] Querying memory for: "${queryStr}"`);
    return searchArticles(queryStr);
}

function getMemoryStats() {
    const all = getAllArticles();
    return {
        totalArticles: all.length,
        memorySizeKB: Math.round(JSON.stringify(all).length / 1024)
    };
}

module.exports = { saveToMemory, queryMemory, getMemoryStats };
