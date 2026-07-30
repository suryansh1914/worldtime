// worldtime/backend/api/v1/workflowApi.js

/**
 * Workflow API (v1)
 * REST interface for Kanban and task transitions.
 */
class WorkflowApi {
    constructor(workflowService) {
        this.workflowService = workflowService;
    }

    async transitionStory(req, res) {
        const { tenantId } = req.context;
        const { storyId, newStage } = req.body;
        console.log(`[API v1] Transitioning story ${storyId} to ${newStage} for tenant ${tenantId}`);
        return { status: "success" };
    }
}

module.exports = WorkflowApi;
