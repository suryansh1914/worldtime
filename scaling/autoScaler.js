// worldtime/scaling/autoScaler.js

/**
 * Auto Scaling Manager (Directive 4)
 * Dynamically adjusts worker count based on queue pressure.
 */
function evaluateScaling(currentQueueSize, currentWorkers, maxWorkers = 20, minWorkers = 2) {
    let targetWorkers = currentWorkers;
    let action = 'NONE';
    
    if (currentQueueSize >= 100 && currentWorkers < maxWorkers) {
        targetWorkers = Math.min(maxWorkers, currentWorkers + 5);
        action = 'SCALE_UP';
        console.log(`[Auto Scaler] 📈 High Load (${currentQueueSize} items). Scaling UP to ${targetWorkers} workers.`);
    } else if (currentQueueSize >= 50 && currentWorkers < maxWorkers) {
        targetWorkers = Math.min(maxWorkers, currentWorkers + 2);
        action = 'SCALE_UP';
    } else if (currentQueueSize <= 10 && currentWorkers > minWorkers) {
        targetWorkers = Math.max(minWorkers, currentWorkers - 2);
        action = 'SCALE_DOWN';
        console.log(`[Auto Scaler] 📉 Low Load (${currentQueueSize} items). Scaling DOWN to ${targetWorkers} workers.`);
    }
    
    return { targetWorkers, action };
}

module.exports = { evaluateScaling };
