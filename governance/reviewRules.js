// worldtime/governance/reviewRules.js

/**
 * Human Review Rule Engine (Decision 2)
 * Decides if a story requires human intervention before publishing.
 * It's not just about confidence, it evaluates multiple risk factors.
 */
function requiresHumanReview(storyData, factCheckResult) {
    const triggers = [];

    // 1. Fact Confidence Threshold
    if (factCheckResult.confidenceScore < 90) {
        triggers.push(`Fact confidence is too low (${factCheckResult.confidenceScore}%). Minimum is 90%.`);
    }

    // 2. High Risk Topics
    const highRiskTopics = ['politics', 'election', 'war', 'vaccine', 'crash', 'scam'];
    const contentLower = (storyData.title + " " + (storyData.content || "")).toLowerCase();
    
    if (highRiskTopics.some(topic => contentLower.includes(topic))) {
        triggers.push("Contains high-risk topics requiring human oversight.");
    }

    // 3. Source Count
    if (!storyData.sources || storyData.sources.length < 2) {
        triggers.push("Insufficient sources. Minimum 2 required for auto-publish.");
    }

    // 4. AI Hallucination/Contradiction Flag
    if (factCheckResult.hasContradiction) {
        triggers.push("Fact Check Desk detected conflicting information among sources.");
    }

    return {
        needsReview: triggers.length > 0,
        reasons: triggers
    };
}

module.exports = { requiresHumanReview };
