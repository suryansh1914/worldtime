// worldtime/workflow/approvalPipeline.js

const { requiresHumanReview } = require('../governance/reviewRules');

/**
 * Approval Pipeline (Final Gatekeeper)
 * Determines if a story proceeds to publishing or gets held for manual review.
 */
function processApproval(storyId, evidencePackage) {
    console.log(`[Approval Pipeline] 🔍 Evaluating story ${storyId} for publication...`);
    
    // Check against the Review Rules Engine
    const reviewDecision = requiresHumanReview(evidencePackage.idea, {
        confidenceScore: evidencePackage.factCheckScore,
        hasContradiction: false // Mocked for now
    });

    if (reviewDecision.needsReview) {
        console.warn(`[Approval Pipeline] 🛑 Story ${storyId} held for Human Review!`);
        console.warn(`Reasons:`, reviewDecision.reasons);
        return {
            status: 'PENDING_REVIEW',
            reasons: reviewDecision.reasons
        };
    }

    console.log(`[Approval Pipeline] ✅ Story ${storyId} approved for auto-publication.`);
    return {
        status: 'READY_TO_PUBLISH'
    };
}

module.exports = { processApproval };
