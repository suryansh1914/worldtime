/**
 * Circuit Breaker Pattern
 * 
 * Protects the framework from cascading failures when a Provider goes down.
 * States: CLOSED (Healthy) -> OPEN (Failing) -> HALF-OPEN (Testing Recovery)
 */

class CircuitBreaker {
  constructor(failureThreshold = 3, cooldownMs = 15000) {
    this.failureThreshold = failureThreshold;
    this.cooldownMs = cooldownMs;
    
    // Map of provider -> { state, failures, nextAttempt }
    this.circuits = new Map();
  }

  _init(provider) {
    if (!this.circuits.has(provider)) {
      this.circuits.set(provider, { state: 'CLOSED', failures: 0, nextAttempt: 0 });
    }
    return this.circuits.get(provider);
  }

  canExecute(provider) {
    const circuit = this._init(provider);
    
    if (circuit.state === 'OPEN') {
      if (Date.now() > circuit.nextAttempt) {
        console.log(`[CircuitBreaker] ${provider} entering HALF-OPEN state for testing.`);
        circuit.state = 'HALF-OPEN';
        return true;
      }
      return false; // Still cooling down
    }
    return true; // CLOSED or HALF-OPEN
  }

  recordSuccess(provider) {
    const circuit = this._init(provider);
    if (circuit.state !== 'CLOSED') {
      console.log(`[CircuitBreaker] ${provider} recovered! State -> CLOSED`);
    }
    circuit.state = 'CLOSED';
    circuit.failures = 0;
  }

  recordFailure(provider) {
    const circuit = this._init(provider);
    circuit.failures += 1;
    
    console.warn(`[CircuitBreaker] ${provider} failed. (${circuit.failures}/${this.failureThreshold})`);
    
    if (circuit.failures >= this.failureThreshold && circuit.state !== 'OPEN') {
      console.error(`[CircuitBreaker] ${provider} TRIPPED! State -> OPEN`);
      circuit.state = 'OPEN';
      circuit.nextAttempt = Date.now() + this.cooldownMs;
    }
  }
}

module.exports = new CircuitBreaker();
