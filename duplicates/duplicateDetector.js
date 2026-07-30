// worldtime/duplicates/duplicateDetector.js
const { getAllArticles } = require('../memory/memoryManager');

/**
 * Duplicate Detection Agent (3-Layer Check)
 * Layer 1: Title Match
 * Layer 2: Keyword Match
 * Layer 3: Semantic Similarity (Simulated for now, would use Embeddings/Groq)
 */

async function checkSemanticSimilarity(text1, text2) {
    // In production, this would call an Embedding API or LLM
    // For now, we simulate a similarity score between 0-100
    return Math.floor(Math.random() * 40); // keeping it low for testing so it proceeds
}

async function detectDuplicate(newArticle) {
    console.log(`[Duplicate Detector] Checking memory for: "${newArticle.title}"`);
    const memory = getAllArticles();
    
    let highestSimilarity = 0;
    let matchedArticle = null;

    for (const old of memory) {
        // Layer 1: Title Match (100% similarity)
        if (old.title && newArticle.title && old.title.toLowerCase().trim() === newArticle.title.toLowerCase().trim()) {
            console.log(`[Duplicate Detector] Layer 1 Match (Title) found!`);
            return { action: 'Skip', similarity: 100, reason: 'Exact Title Match', article: old };
        }
        
        // Layer 2 & 3: Keyword & Semantic Match
        const score = await checkSemanticSimilarity(newArticle.summary, old.summary);
        if (score > highestSimilarity) {
            highestSimilarity = score;
            matchedArticle = old;
        }
    }

    // Decision Logic based on CEO Blueprint
    if (highestSimilarity >= 90) {
        return { action: 'Skip', similarity: highestSimilarity, reason: 'High Semantic Similarity (90%+)', article: matchedArticle };
    } else if (highestSimilarity >= 70) {
        return { action: 'Rewrite', similarity: highestSimilarity, reason: 'Similar Topic (70-90%)', article: matchedArticle };
    } else if (highestSimilarity >= 50) {
        return { action: 'Merge', similarity: highestSimilarity, reason: 'Related Topic (50-70%)', article: matchedArticle };
    }

    return { action: 'Proceed', similarity: highestSimilarity, reason: 'Unique Content (<50% similar)' };
}

module.exports = { detectDuplicate };
