// worldtime/distribution/distributionManager.js
const web = require('./websitePublisher');
const rss = require('./rssPublisher');
const social = require('./socialPublisher');

module.exports = {
    distributeStory: (story) => {
        console.log(`[Distribution Hub] 🚀 Distributing Canonical Story ID: ${story.id}`);
        web.publish(story);
        rss.publish(story);
        social.publish(story);
    }
};
