// worldtime/collaboration/workflowMessenger.js

/**
 * Workflow Messenger
 * Event bus for desks to ping each other (e.g., Fact Check desk asking Tech Desk for clarification).
 */
function pingDesk(fromDesk, toDesk, storyId, message) {
    console.log(`[Workflow Messenger] 📬 Message from ${fromDesk} to ${toDesk} (Story: ${storyId}): ${message}`);
    // In a real system, this pushes to an event queue
    return true;
}

module.exports = { pingDesk };
