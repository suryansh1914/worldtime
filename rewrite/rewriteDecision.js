// worldtime/rewrite/rewriteDecision.js

/**
 * Rewrite Intelligence Agent
 * Decides how to rewrite or merge content based on duplicate detection results.
 */

async function handleRewrite(action, newArticle, matchedArticle) {
    console.log(`[Rewrite Intelligence] Handling Action: ${action}`);
    
    if (action === 'Skip') {
        console.log(`[Rewrite Intelligence] 🛑 Dropping article. Already exists: "${matchedArticle.title}"`);
        throw new Error('DUPLICATE_SKIP'); // Throwing an error will cause the pipeline to fail cleanly and move on
    }
    
    if (action === 'Rewrite') {
        console.log(`[Rewrite Intelligence] 🔄 Rewriting new angle based on: "${matchedArticle.title}"`);
        // Placeholder: Groq prompt to write a fresh perspective
        newArticle.title = `Update: ${newArticle.title}`;
        return newArticle;
    }
    
    if (action === 'Merge') {
        console.log(`[Rewrite Intelligence] 🔀 Merging context from: "${matchedArticle.title}"`);
        // Placeholder: Groq prompt to combine old context + new facts
        newArticle.summary = `${newArticle.summary} (Provides updates to: ${matchedArticle.title})`;
        return newArticle;
    }
    
    return newArticle; // Proceed
}

module.exports = { handleRewrite };
