// worldtime/events/eventBus.js
const EventEmitter = require('events');

/**
 * Enterprise Event Bus
 * Decouples System Components (Scheduler -> EventBus -> Queue -> Workers -> Publishing)
 */
class WorldTimeEventBus extends EventEmitter {
    constructor() {
        super();
        this.setMaxListeners(100);
    }

    emitEvent(eventName, payload) {
        const timestamp = new Date().toISOString();
        console.log(`[EventBus] [${timestamp}] 📡 Event: [${eventName}]`, payload ? (payload.id || payload.headline || '') : '');
        this.emit(eventName, { ...payload, _emittedAt: timestamp });
    }
}

const eventBus = new WorldTimeEventBus();

const EVENTS = {
    STORY_DISCOVERED: 'story:discovered',
    TASK_ADDED_TO_QUEUE: 'queue:task:added',
    PIPELINE_STAGE_START: 'pipeline:stage:start',
    PIPELINE_STAGE_COMPLETE: 'pipeline:stage:complete',
    ARTICLE_PUBLISHED: 'article:published',
    ARTICLE_FAILED: 'article:failed',
    SYSTEM_LOG: 'system:log'
};

module.exports = { eventBus, EVENTS };
