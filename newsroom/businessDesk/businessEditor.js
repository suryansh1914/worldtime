// worldtime/newsroom/businessDesk/businessEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "Business Editor",
    execute: (storyContext) => {
        console.log(`[Business Desk] 👨‍💼 Editor reviewing story...`);
        return enforcePolicy('BusinessDesk', storyContext.content, storyContext.sources);
    }
};
