// worldtime/newsroom/healthDesk/healthEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "Health Editor",
    execute: (storyContext) => {
        console.log(`[Health Desk] 👨‍⚕️ Editor reviewing health claims...`);
        return enforcePolicy('HealthDesk', storyContext.content, storyContext.sources);
    }
};
