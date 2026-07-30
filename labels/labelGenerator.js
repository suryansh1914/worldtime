// worldtime/labels/labelGenerator.js

/**
 * Dynamic Label Generator Agent
 * Replaces hardcoded labels with dynamic ones based on context.
 */

async function generateLabels(title, category, keywords) {
    console.log(`[Label Generator] Generating dynamic labels for: [${category}]`);
    
    // Placeholder for actual Groq AI API call.
    // E.g. callGroq("Extract 4 high-value tags/entities from this title...")
    
    const primaryLabel = category;
    
    // Simulate extracted entities
    let extractedEntities = [];
    if (title.toLowerCase().includes('tesla')) extractedEntities.push('Tesla');
    if (title.toLowerCase().includes('nasdaq')) extractedEntities.push('NASDAQ');
    if (title.toLowerCase().includes('ai')) extractedEntities.push('Artificial Intelligence');
    
    if (extractedEntities.length === 0) {
        extractedEntities = (keywords && keywords.length > 0) ? keywords.slice(0, 2) : ['Trending', 'Update'];
    }
    
    const labels = [
        primaryLabel,
        ...extractedEntities,
        'WorldTime News'
    ];
    
    // Clean up labels
    const cleanedLabels = labels.map(l => {
        const str = String(l).trim();
        return str.charAt(0).toUpperCase() + str.slice(1);
    });
    
    // Remove duplicates
    const uniqueLabels = [...new Set(cleanedLabels)].slice(0, 5); // Max 5 labels for Blogger
    
    console.log(`[Label Generator] Generated Labels: ${uniqueLabels.join(', ')}`);
    return uniqueLabels;
}

module.exports = { generateLabels };
