// worldtime/scheduler/scheduler.js
const { addToQueue, getFullQueue } = require('../queue/queueManager');

/**
 * Scheduler
 * Checks for new content (RSS, Trends) periodically and adds to Queue.
 */

async function checkNewFeeds() {
    console.log('[Scheduler] Checking sources for new stories...');
    
    // Placeholder for actual RSS fetching and Category Router logic
    const mockStories = [
        { headline: "Global Markets Rally Amid Rate Cuts", summary: "Stocks surged globally today..." },
        { headline: "Breakthrough in AI Research Announced", summary: "Researchers have found a new way to train..." }
    ];

    mockStories.forEach(story => {
        addToQueue(story);
    });
}

function startScheduler() {
    console.log('⏱️ Scheduler Started. Monitoring sources...');
    
    // Initial check
    checkNewFeeds();

    // Check every 60 seconds
    setInterval(() => {
        const queueSize = getFullQueue().length;
        console.log(`[Scheduler] Queue Health Check. Current Size: ${queueSize}`);
        
        // Prevent queue bloat
        if (queueSize < 20) {
            checkNewFeeds();
        } else {
            console.log('[Scheduler] Queue is healthy. Skipping fetch.');
        }
    }, 60000);
}

module.exports = { startScheduler };
