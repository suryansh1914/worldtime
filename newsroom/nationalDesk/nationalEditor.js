// worldtime/newsroom/nationalDesk/nationalEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "National Editor",
    execute: (storyContext) => {
        console.log(`[National Desk] 👨‍💼 Editor reviewing story...`);
        return enforcePolicy('NationalDesk', storyContext.content, storyContext.sources);
    }
};
