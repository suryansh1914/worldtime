// worldtime/newsroom/worldDesk/globalEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "Global Affairs Editor",
    execute: (storyContext) => {
        console.log(`[World Desk] 👨‍💼 Editor reviewing story...`);
        // Special Rule: International stories need 2 independent international sources
        if (storyContext.sources.length < 2) {
            console.warn(`[World Desk] 🛑 Rule Violation: Needs 2 independent international sources.`);
            return { compliant: false, violations: ['Requires 2 international sources'] };
        }
        return enforcePolicy('WorldDesk', storyContext.content, storyContext.sources);
    }
};
