// worldtime/decision/masterDecision.js

/**
 * AI Master Decision Engine (Directive 1)
 * Centralizes all logical decisions. Agents consult this engine rather than relying on hardcoded rules.
 */
function evaluateStoryAction(storyData, trendScore) {
    const isBreaking = trendScore >= 85;
    const priority = isBreaking ? 'HIGH' : (trendScore >= 60 ? 'MEDIUM' : 'LOW');
    
    // Suggest social push if it's high priority
    const shouldSocialPush = priority === 'HIGH';
    
    // Should archive? If it's too old or completely redundant
    const shouldArchive = storyData.isRedundant === true || storyData.qaPassed === false;

    // Ready to publish?
    const shouldPublish = !shouldArchive && storyData.qaPassed === true && storyData.confidenceScore >= 80;

    return {
        isBreaking,
        priority,
        shouldPublish,
        shouldSocialPush,
        shouldArchive,
        recommendedCategory: storyData.category || 'General',
        recommendedLanguage: storyData.language || 'English',
        decisionTimestamp: new Date().toISOString()
    };
}

module.exports = { evaluateStoryAction };
