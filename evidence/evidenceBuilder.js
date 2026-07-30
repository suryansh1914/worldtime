// worldtime/evidence/evidenceBuilder.js

/**
 * Evidence Package Builder (Directive 3)
 * Bundles all sources, quotes, entities, and fact-check scores into a single verifiable package.
 * Allows the newsroom to explain *why* and *how* an article was written.
 */
function createEvidencePackage(storyId, originalIdea) {
    return {
        storyId,
        idea: originalIdea,
        timeline: [],
        sources: [],
        extractedQuotes: [],
        entities: [],
        factCheckScore: 0,
        modelContributors: {}, // Tracks which AI model wrote which part
        approvalLog: []
    };
}

function addSourceToEvidence(evidenceBundle, sourceUrl, credibilityScore, summary) {
    evidenceBundle.sources.push({
        url: sourceUrl,
        reputation: credibilityScore,
        summary,
        addedAt: new Date().toISOString()
    });
}

function logDecision(evidenceBundle, desk, decisionDetails) {
    evidenceBundle.timeline.push({
        desk,
        action: decisionDetails,
        timestamp: new Date().toISOString()
    });
}

module.exports = { createEvidencePackage, addSourceToEvidence, logDecision };
