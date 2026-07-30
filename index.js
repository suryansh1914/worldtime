// worldtime/index.js
const { startScheduler } = require('./scheduler/scheduler');
const { startWorkerPool } = require('./workers/workerManager');
const { getQueueMetrics } = require('./queue/queueManager');

console.log('🌍 WORLDTIME AI NEWS NETWORK - Enterprise Architecture v2.0');
console.log('Booting Core Infrastructure...');

// Start the Scheduler (fetches new tasks into queue)
startScheduler();

// Start the Worker Pool (processes tasks from the queue)
// We will start with 3 parallel workers as per the blueprint
setTimeout(() => {
    startWorkerPool(3);
}, 2000);

// Status monitor
setInterval(() => {
    console.log('\n--- SYSTEM HEALTH ---');
    console.log('Queue Metrics:', getQueueMetrics());
    console.log('---------------------\n');
}, 10000);
