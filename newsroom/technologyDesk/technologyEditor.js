// worldtime/newsroom/technologyDesk/technologyEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "Technology Editor",
    execute: (storyContext) => {
        console.log(`[Technology Desk] 👨‍💼 Editor reviewing story...`);
        return enforcePolicy('TechnologyDesk', storyContext.content, storyContext.sources);
    }
};
