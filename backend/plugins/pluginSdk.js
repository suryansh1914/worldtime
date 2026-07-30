// worldtime/backend/plugins/pluginSdk.js

/**
 * Plugin SDK Interface
 * All third-party plugins must implement this contract.
 */
class BasePlugin {
    constructor(config) {
        this.config = config;
    }
    
    async initialize() { throw new Error("Must implement initialize"); }
    async authenticate() { throw new Error("Must implement authenticate"); }
    async fetch() { throw new Error("Must implement fetch"); }
    async publish(data) { throw new Error("Must implement publish"); }
    async health() { throw new Error("Must implement health"); }
    async shutdown() { throw new Error("Must implement shutdown"); }
}

module.exports = BasePlugin;
