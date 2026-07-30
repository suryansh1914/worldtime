// worldtime/confidence/confidenceManager.js

/**
 * AI Confidence Score Manager (Directive 6)
 * Agents log their confidence. If overall confidence < 80%, goes to Human Review Queue.
 */
function calculateOverallConfidence(agentScores) {
    if (!agentScores || Object.keys(agentScores).length === 0) {
        return { overall: 0, requiresHumanReview: true };
    }
    
    const scores = Object.values(agentScores);
    const sum = scores.reduce((a, b) => a + b, 0);
    const avg = Math.round(sum / scores.length);

    return {
        overall: avg,
        requiresHumanReview: avg < 80,
        breakdown: agentScores
    };
}

module.exports = { calculateOverallConfidence };
