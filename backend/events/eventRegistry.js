// worldtime/backend/events/eventRegistry.js
const eventBus = require('./eventBus');
const metricsEngine = require('../observability/metricsEngine');

/**
 * Event Registry
 * Registers listeners to the event bus.
 */
function registerCoreEvents() {
    eventBus.on('STORY_CREATED', (data) => {
        console.log(`[Event: STORY_CREATED] Story ${data.storyId} created for Tenant ${data.tenantId}`);
        // Can trigger billing, analytics, notifications here
    });

    eventBus.on('AI_COST_INCURRED', (data) => {
        metricsEngine.recordCost(data.tenantId, data.model, data.cost, data.traceId);
    });
}

module.exports = { registerCoreEvents };
