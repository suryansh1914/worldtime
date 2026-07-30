// worldtime/health/healthScore.js
const os = require('os');

/**
 * Health Score Engine (Directive 3)
 * Calculates an overall health score (0-100) based on CPU, RAM, and Queue metrics.
 */
function calculateHealthScore(queueSize = 0, activeWorkers = 0) {
    const cpus = os.cpus();
    const loadAvg = os.loadavg()[0]; 
    const cpuUsage = Math.min(100, (loadAvg / cpus.length) * 100);
    
    const freeMem = os.freemem();
    const totalMem = os.totalmem();
    const memUsage = ((totalMem - freeMem) / totalMem) * 100;

    let score = 100;
    
    // Penalize for high CPU
    if (cpuUsage > 85) score -= 20;
    else if (cpuUsage > 70) score -= 10;
    
    // Penalize for high Memory
    if (memUsage > 90) score -= 20;
    else if (memUsage > 75) score -= 10;
    
    // Penalize for Queue overflow
    if (queueSize > 100) score -= 15;
    else if (queueSize > 50) score -= 5;

    const finalScore = Math.max(0, Math.round(score));

    return {
        overall: finalScore,
        metrics: {
            cpuUsage: cpuUsage.toFixed(1) + '%',
            memoryUsage: memUsage.toFixed(1) + '%',
            queueSize,
            activeWorkers
        },
        status: finalScore >= 95 ? 'HEALTHY' : (finalScore > 75 ? 'DEGRADED' : 'CRITICAL')
    };
}

module.exports = { calculateHealthScore };
