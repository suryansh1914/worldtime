// worldtime/newsroom/opinionDesk/opinionEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "Opinion Editor",
    execute: (storyContext) => {
        console.log(`[Opinion Desk] 🖋️ Editor reviewing opinion piece...`);
        return enforcePolicy('OpinionDesk', storyContext.content, storyContext.sources);
    }
};
