// worldtime/collaboration/deskCoordinator.js

/**
 * Desk Coordinator
 * Manages parallel workflows when multiple desks are assigned to a single story.
 */
function coordinateDesks(storyId, primaryDesk, secondaryDesk) {
    console.log(`[Desk Coordinator] 🤝 Coordinating ${primaryDesk} and ${secondaryDesk} for Story ${storyId}`);
    return {
        storyId,
        activeDesks: [primaryDesk, secondaryDesk],
        status: "COLLABORATING"
    };
}

module.exports = { coordinateDesks };
