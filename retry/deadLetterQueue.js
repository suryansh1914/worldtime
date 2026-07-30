// worldtime/retry/deadLetterQueue.js

/**
 * Dead Letter Queue (DLQ) Agent
 * Stores jobs that failed multiple times for later manual inspection or safe discarding.
 */

const dlq = [];

function addToDLQ(task, errorInfo) {
    task.error = errorInfo;
    task.failedAt = new Date().toISOString();
    dlq.push(task);
    console.log(`[DLQ] 🚨 Task ${task.id || 'Unknown'} moved to Dead Letter Queue. Reason: ${errorInfo}`);
}

function getDLQ() {
    return dlq;
}

module.exports = { addToDLQ, getDLQ };
