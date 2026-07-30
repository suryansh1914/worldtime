// worldtime/collaboration/sharedContext.js

/**
 * Shared Context Bus
 * Allows desks to read/write shared story context during parallel execution.
 */
const contextStore = {};

function updateContext(storyId, desk, key, value) {
    if (!contextStore[storyId]) contextStore[storyId] = {};
    contextStore[storyId][key] = { value, updatedBy: desk, timestamp: new Date().toISOString() };
    console.log(`[Shared Context] 🔄 ${desk} updated ${key} for Story ${storyId}`);
}

function getContext(storyId) {
    return contextStore[storyId] || {};
}

module.exports = { updateContext, getContext };
