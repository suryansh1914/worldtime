// worldtime/queue/queueManager.js

/**
 * Queue Manager
 * Manages the central pipeline queue.
 * States: Waiting, Researching, Writing, Editing, Publishing, Completed, Failed
 */

const queue = [];

function addToQueue(task) {
    task.id = Date.now().toString() + Math.floor(Math.random() * 1000);
    task.status = 'Waiting';
    task.timestamp = new Date();
    queue.push(task);
    console.log(`[Queue] Added new task: ${task.headline} (Status: Waiting)`);
    return task.id;
}

function getNextWaiting() {
    const next = queue.find(item => item.status === 'Waiting');
    if (next) {
        next.status = 'Processing'; // Intermediate state to lock it
    }
    return next;
}

function updateStatus(id, newStatus) {
    const item = queue.find(i => i.id === id);
    if (item) {
        item.status = newStatus;
        console.log(`[Queue] Task ${id} status updated to: ${newStatus}`);
    }
}

function getQueueMetrics() {
    return queue.reduce((acc, item) => {
        acc[item.status] = (acc[item.status] || 0) + 1;
        return acc;
    }, {});
}

function getFullQueue() {
    return queue;
}

module.exports = { addToQueue, getNextWaiting, updateStatus, getQueueMetrics, getFullQueue };
