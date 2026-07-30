// worldtime/review/escalationEngine.js

const { addToReviewQueue } = require('./humanReviewQueue');

/**
 * Escalation Engine
 * Handles cases where an AI agent or a desk explicitly escalates a story due to complexity.
 */
function escalateStory(storyId, deskName, reason) {
    console.warn(`[Escalation Engine] 🚨 Story ${storyId} escalated by ${deskName}`);
    console.warn(`Reason: ${reason}`);
    
    // Add it directly to the human review queue with a special tag
    addToReviewQueue(storyId, [`[ESCALATED by ${deskName}] ${reason}`]);
}

module.exports = { escalateStory };
