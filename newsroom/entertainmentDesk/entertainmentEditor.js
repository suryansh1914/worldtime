// worldtime/newsroom/entertainmentDesk/entertainmentEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "Entertainment Editor",
    execute: (storyContext) => {
        console.log(`[Entertainment Desk] 🎬 Editor reviewing entertainment piece...`);
        return enforcePolicy('EntertainmentDesk', storyContext.content, storyContext.sources);
    }
};
