// worldtime/backend/repositories/storyRepository.js
const storageManager = require('../storage/storageManager');

class StoryRepository {
    constructor() {
        this.adapter = storageManager.getAdapter();
    }

    async getStoryById(tenantId, storyId) {
        return this.adapter.read(`tenant_${tenantId}_stories`, storyId);
    }

    async saveStory(tenantId, storyId, data) {
        return this.adapter.write(`tenant_${tenantId}_stories`, storyId, data);
    }
}

module.exports = new StoryRepository();
