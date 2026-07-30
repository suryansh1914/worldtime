// worldtime/agents/categoryRouter.js

/**
 * Category Router Agent
 * Takes a raw headline/summary and routes it to the correct Desk and Subcategory.
 */

async function routeCategory(headline, summary) {
    console.log(`[Category Router] Analyzing: "${headline}"`);
    
    // Placeholder for actual Groq AI API call.
    // E.g. callGroq("Analyze this headline and categorize it...", ...)
    const text = (headline + ' ' + (summary || '')).toLowerCase();
    
    let category = 'World';
    let subcategory = 'General News';
    let label = 'World';
    let urlSlug = 'world';

    if (text.includes('market') || text.includes('stock') || text.includes('economy') || text.includes('rate')) {
        category = 'Finance';
        subcategory = 'Economy';
        label = 'Finance';
        urlSlug = 'finance';
    } else if (text.includes('ai') || text.includes('openai') || text.includes('google')) {
        category = 'Technology';
        subcategory = 'Artificial Intelligence';
        label = 'AI';
        urlSlug = 'technology';
    } else if (text.includes('health') || text.includes('medical') || text.includes('virus')) {
        category = 'Health';
        subcategory = 'Medical News';
        label = 'Health';
        urlSlug = 'health';
    } else if (text.includes('crypto') || text.includes('bitcoin')) {
        category = 'Crypto';
        subcategory = 'Bitcoin';
        label = 'Cryptocurrency';
        urlSlug = 'crypto';
    } else if (text.includes('cricket') || text.includes('football') || text.includes('olympics')) {
        category = 'Sports';
        subcategory = 'General Sports';
        label = 'Sports';
        urlSlug = 'sports';
    }

    const routingDecision = { category, subcategory, label, urlSlug };
    console.log(`[Category Router] Assigned to Desk: [${category}] -> ${subcategory}`);
    
    return routingDecision;
}

module.exports = { routeCategory };
