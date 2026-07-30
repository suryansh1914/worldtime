// worldtime/newsroom/sportsDesk/sportsEditor.js
const { enforcePolicy } = require('../../governance/editorialPolicies');

module.exports = {
    role: "Sports Editor",
    execute: (storyContext) => {
        console.log(`[Sports Desk] 👨‍⚖️ Editor reviewing sports content...`);
        return enforcePolicy('SportsDesk', storyContext.content, storyContext.sources);
    }
};
