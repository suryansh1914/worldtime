// worldtime/backend/events/eventBus.js

/**
 * Event Bus
 * Decouples services by using a pub/sub pattern for major actions.
 */
const EventEmitter = require('events');
const eventBus = new EventEmitter();

module.exports = eventBus;
