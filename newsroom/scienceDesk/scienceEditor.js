// worldtime/newsroom/scienceDesk/scienceEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "Science Editor",
    execute: (storyContext) => {
        console.log(`[Science Desk] 👨‍🔬 Editor reviewing scientific accuracy...`);
        return enforcePolicy('ScienceDesk', storyContext.content, storyContext.sources);
    }
};
