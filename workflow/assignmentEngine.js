// worldtime/workflow/assignmentEngine.js

/**
 * Assignment Intelligence Engine V2 (Phase 3 - Sprint 2)
 * Creates the complete Assignment Decision Object for a story,
 * now supporting Primary/Secondary desks and Collaboration SLAs.
 */
function createAssignmentDecision(storyIdea, trendScore) {
    let primaryDesk = 'NationalDesk';
    let secondaryDesk = null;
    
    const content = (storyIdea.title + " " + (storyIdea.summary || "")).toLowerCase();
    
    if (content.includes('tech') || content.includes('ai') || content.includes('software')) {
        primaryDesk = 'TechnologyDesk';
        if (content.includes('market') || content.includes('stock')) secondaryDesk = 'BusinessDesk';
    } else if (content.includes('market') || content.includes('stock') || content.includes('bank')) {
        primaryDesk = 'BusinessDesk';
    } else if (content.includes('health') || content.includes('fda') || content.includes('virus')) {
        primaryDesk = 'HealthDesk';
    } else if (content.includes('world') || content.includes('global') || content.includes('war')) {
        primaryDesk = 'WorldDesk';
    }

    const isBreaking = trendScore > 85;
    
    const assignmentObj = {
        primaryDesk,
        secondaryDesk,
        factCheck: true,
        copyDesk: true,
        estimatedDuration: isBreaking ? "15m" : "45m",
        estimatedCost: isBreaking ? "$0.20" : "$0.10",
        priority: isBreaking ? 'HIGH' : 'NORMAL'
    };

    console.log(`[Assignment Engine V2] 👉 Routing to ${primaryDesk} ${secondaryDesk ? '(with ' + secondaryDesk + ')' : ''}`);
    return assignmentObj;
}

module.exports = { createAssignmentDecision };
