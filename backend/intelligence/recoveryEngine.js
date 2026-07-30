/**
 * Recovery Engine
 * 
 * Handles transient failures, API timeouts, and agent crashes.
 * Executes fallback strategies (Switch Model, Retry, Escalate).
 */

class RecoveryEngine {
  constructor() {
    this.maxRetries = 3;
  }

  async handleFailure(workflowId, error, currentStep, blackboard) {
    console.log(`[RecoveryEngine] Handling failure for ${workflowId} in step ${currentStep.name}`);
    
    const attemptsCount = blackboard.read(`retry_${currentStep.id}`, 'system') || 0;

    if (attemptsCount >= this.maxRetries) {
      console.warn(`[RecoveryEngine] Max retries reached for ${currentStep.id}. Escalating.`);
      return { action: 'escalate_to_human', reason: 'MAX_RETRIES_EXCEEDED' };
    }

    // Determine Recovery Strategy
    const errorType = this._classifyError(error.message);

    blackboard.write(`retry_${currentStep.id}`, attemptsCount + 1, 'system');

    switch (errorType) {
      case 'TIMEOUT':
        console.log(`[RecoveryEngine] Strategy: Switch to faster model for ${currentStep.id}`);
        // Modify step config to force a faster model via ModelRouter
        currentStep.forceModel = 'groq'; 
        return { action: 'retry', delayMs: 1000 };
      
      case 'RATE_LIMIT':
        console.log(`[RecoveryEngine] Strategy: Exponential Backoff for ${currentStep.id}`);
        return { action: 'retry', delayMs: 5000 * (attemptsCount + 1) };
        
      case 'TOOL_FAILURE':
        console.log(`[RecoveryEngine] Strategy: Fallback Tool Selection`);
        return { action: 'retry', delayMs: 500 };
        
      default:
        return { action: 'escalate_to_human', reason: 'UNKNOWN_CRASH' };
    }
  }

  _classifyError(errorMessage) {
    const msg = errorMessage.toLowerCase();
    if (msg.includes('timeout')) return 'TIMEOUT';
    if (msg.includes('429') || msg.includes('rate')) return 'RATE_LIMIT';
    if (msg.includes('tool')) return 'TOOL_FAILURE';
    return 'UNKNOWN';
  }
}

module.exports = { RecoveryEngine };
