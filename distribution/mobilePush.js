// worldtime/distribution/mobilePush.js
module.exports = {
    publish: (story) => {
        if (story.isBreaking) {
            console.log(`[Distribution] 📱 Sent Breaking Mobile Push: ${story.title}`);
        }
    }
};
