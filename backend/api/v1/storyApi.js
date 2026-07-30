// worldtime/backend/api/v1/storyApi.js

/**
 * Story API (v1)
 * REST interface for interacting with stories.
 */
class StoryApi {
    constructor(storyService) {
        this.storyService = storyService;
    }

    async getStory(req, res) {
        const { tenantId } = req.context;
        console.log(`[API v1] Fetching story ${req.params.id} for tenant ${tenantId}`);
        return { status: "success", data: {} };
    }

    async createStory(req, res) {
        const { tenantId } = req.context;
        console.log(`[API v1] Creating story for tenant ${tenantId}`);
        return { status: "success", id: "STORY-123" };
    }
}

module.exports = StoryApi;
