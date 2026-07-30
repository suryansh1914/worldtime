// worldtime/workers/workerManager.js
const { getNextWaiting, updateStatus } = require('../queue/queueManager');

// Utility for delays
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function processPipeline(task, workerId) {
    console.log(`[Worker ${workerId}] 🚀 PIPELINE START: ${task.headline}`);
    
    try {
        updateStatus(task.id, 'Researching');
        await sleep(2000); // Simulate research API call
        
        updateStatus(task.id, 'Writing');
        await sleep(2000); // Simulate Groq writing call
        
        updateStatus(task.id, 'Editing');
        await sleep(2000); // Simulate QA & Compliance check
        
        updateStatus(task.id, 'Publishing');
        await sleep(2000); // Simulate Blogger API call
        
        updateStatus(task.id, 'Completed');
        console.log(`[Worker ${workerId}] ✅ PIPELINE DONE: ${task.headline}`);
    } catch (error) {
        console.error(`[Worker ${workerId}] ❌ Error on task ${task.id}:`, error);
        updateStatus(task.id, 'Failed');
    }
}

async function startWorker(workerId) {
    console.log(`👷 Worker ${workerId} initialized and waiting for tasks.`);
    while (true) {
        const task = getNextWaiting();
        if (task) {
            await processPipeline(task, workerId);
        } else {
            // Queue is empty, wait before checking again
            await sleep(5000);
        }
    }
}

function startWorkerPool(poolSize = 5) {
    console.log(`🏭 Starting Worker Pool with ${poolSize} concurrent workers...`);
    for (let i = 1; i <= poolSize; i++) {
        // Stagger worker starts slightly to prevent API bursts
        setTimeout(() => startWorker(i), i * 1000);
    }
}

module.exports = { startWorkerPool };
