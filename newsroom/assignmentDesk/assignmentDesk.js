// worldtime/newsroom/assignmentDesk/assignmentDesk.js

/**
 * Assignment Desk (Shared Intelligence)
 * Evaluates incoming story ideas, assigns them to the correct desk,
 * and sets deadlines, word counts, and requirements.
 */
function assignStory(storyData) {
    console.log(`[Assignment Desk] 📋 Evaluating story: "${storyData.title}"`);
    
    // Desk Routing Logic (Basic version for Sprint 1)
    let targetDesk = 'NationalDesk';
    const content = (storyData.title + " " + (storyData.summary || "")).toLowerCase();
    
    if (content.includes('tech') || content.includes('ai') || content.includes('software')) {
        targetDesk = 'TechnologyDesk';
    } else if (content.includes('market') || content.includes('stock') || content.includes('bank')) {
        targetDesk = 'BusinessDesk';
    } else if (content.includes('health') || content.includes('fda') || content.includes('virus')) {
        targetDesk = 'HealthDesk';
    }
    
    const assignment = {
        storyId: `STORY_${Date.now()}`,
        originalTitle: storyData.title,
        assignedDesk: targetDesk,
        priority: storyData.isBreaking ? 'HIGH' : 'NORMAL',
        deadline: new Date(Date.now() + (storyData.isBreaking ? 1 : 4) * 60 * 60 * 1000).toISOString(),
        suggestedWordCount: storyData.isBreaking ? 400 : 1200,
        requiredSources: targetDesk === 'HealthDesk' ? 2 : 1, // Follows Health policy
        status: 'ASSIGNED_TO_DESK'
    };
    
    console.log(`[Assignment Desk] 👉 Assigned to ${targetDesk} [Priority: ${assignment.priority}]`);
    return assignment;
}

module.exports = { assignStory };
