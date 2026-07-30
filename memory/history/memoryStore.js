// worldtime/memory/history/memoryStore.js
const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'database.json');

// Initialize DB file if not exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([]));
}

function loadMemory() {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('[MemoryStore] Error reading DB:', err.message);
        return [];
    }
}

function saveMemory(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error('[MemoryStore] Error writing DB:', err.message);
    }
}

function addArticle(article) {
    const memory = loadMemory();
    
    // Add essential metadata
    article.uuid = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    article.publishedAt = new Date().toISOString();
    
    memory.push(article);
    saveMemory(memory);
    
    console.log(`[MemoryStore] Saved article to Long-Term Memory: ${article.title}`);
    return article.uuid;
}

function getAllArticles() {
    return loadMemory();
}

function searchArticles(queryStr) {
    const memory = loadMemory();
    const query = queryStr.toLowerCase();
    
    // Simple text search across title, summary, and keywords
    return memory.filter(a => {
        const inTitle = a.title && a.title.toLowerCase().includes(query);
        const inSummary = a.summary && a.summary.toLowerCase().includes(query);
        const inKeywords = a.keywords && Array.isArray(a.keywords) && a.keywords.some(k => k.toLowerCase().includes(query));
        return inTitle || inSummary || inKeywords;
    });
}

module.exports = { addArticle, getAllArticles, searchArticles };
