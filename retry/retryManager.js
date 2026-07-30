// worldtime/retry/retryManager.js
const { addToDLQ } = require('./deadLetterQueue');

/**
 * Retry Manager Agent
 * Handles automatic recovery for external API failures (Groq, RSS, Blogger).
 */

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function executeWithRetry(task, asyncFn, contextName = 'Task') {
    // 30 sec, 1 min, 5 min
    const delays = [30000, 60000, 300000]; 
    let lastError = null;
    
    // We do 4 attempts total (1 initial + 3 retries)
    for (let attempt = 0; attempt <= 3; attempt++) {
        try {
            return await asyncFn(); // Execute the actual API call or logic
        } catch (error) {
            lastError = error.message;
            if (attempt < 3) {
                const waitTime = delays[attempt];
                console.log(`[Retry Manager] ⚠️ ${contextName} failed (Attempt ${attempt + 1}). Recovering in ${waitTime/1000}s... Error: ${lastError}`);
                await sleep(waitTime); // Auto-recovery wait
            }
        }
    }
    
    // If it reaches here, all 3 retries failed
    console.log(`[Retry Manager] ❌ ${contextName} failed all 3 retries. Moving to DLQ.`);
    addToDLQ(task, lastError);
    
    // We throw the error so the worker knows this task completely failed
    throw new Error(`Max retries exceeded for ${contextName}. Sent to DLQ.`);
}

module.exports = { executeWithRetry };
