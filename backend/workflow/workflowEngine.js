/**
 * Checkpoint-based Workflow Engine
 * 
 * Orchestrates multi-agent workflows. Saves state at each checkpoint.
 * Integrates Policy Gates and supports resuming from crashes.
 */

const { Blackboard } = require('./blackboard');

class WorkflowEngine {
  constructor(recoveryEngine, qualityEngine) {
    this.recoveryEngine = recoveryEngine;
    this.qualityEngine = qualityEngine;
    this.activeWorkflows = new Map(); // Store active workflow state/checkpoints
  }

  /**
   * Initialize a new workflow
   */
  startWorkflow(taskId, plan) {
    const workflowId = `wf-${Date.now()}`;
    const blackboard = new Blackboard(workflowId);
    
    blackboard.write('task', taskId, 'system');
    
    const workflowState = {
      id: workflowId,
      status: 'running',
      plan,          // Execution graph from Planning Engine
      currentStepIndex: 0,
      blackboard,
      checkpoints: []
    };

    this.activeWorkflows.set(workflowId, workflowState);
    console.log(`[Workflow] Started ${workflowId} for task: ${taskId}`);
    
    return this._executeNextStep(workflowId);
  }

  /**
   * Recursively executes the plan, saving checkpoints
   */
  async _executeNextStep(workflowId) {
    const state = this.activeWorkflows.get(workflowId);
    if (!state) throw new Error("Workflow not found");

    if (state.currentStepIndex >= state.plan.steps.length) {
      state.status = 'completed';
      this._saveCheckpoint(workflowId, 'COMPLETED');
      console.log(`[Workflow] ${workflowId} Completed.`);
      return state;
    }

    const currentStep = state.plan.steps[state.currentStepIndex];
    console.log(`[Workflow] ${workflowId} Executing Step: ${currentStep.name} (Agent: ${currentStep.agentId})`);

    try {
      // 1. Save PRE-EXECUTION Checkpoint
      this._saveCheckpoint(workflowId, `PRE_${currentStep.name.toUpperCase()}`);

      // 2. Execute Step (Mock Agent Execution utilizing the Blackboard)
      // In reality, this would invoke the AgentRuntime
      const result = await this._mockAgentExecution(currentStep, state.blackboard);
      
      // 3. Policy Gates (Governance)
      const policyCheck = await this._enforcePolicyGates(result, state.blackboard);
      if (!policyCheck.passed) {
        return await this._handlePolicyFailure(workflowId, policyCheck, currentStep);
      }

      // 4. Save POST-EXECUTION Checkpoint
      state.currentStepIndex++;
      this._saveCheckpoint(workflowId, `POST_${currentStep.name.toUpperCase()}`);
      
      // Continue to next step
      return this._executeNextStep(workflowId);

    } catch (error) {
      console.error(`[Workflow Error] ${workflowId}:`, error.message);
      // Invoke Recovery Engine on Crash
      const recoveryResult = await this.recoveryEngine.handleFailure(workflowId, error, currentStep, state.blackboard);
      
      if (recoveryResult.action === 'retry') {
        console.log(`[Recovery] Retrying step ${currentStep.name}`);
        return this._executeNextStep(workflowId); // Retry
      } else {
        state.status = 'failed';
        state.error = error.message;
        this._saveCheckpoint(workflowId, 'FAILED');
        return state;
      }
    }
  }

  /**
   * Resumes a crashed workflow from its last saved checkpoint
   */
  resumeWorkflow(workflowId) {
    const state = this.activeWorkflows.get(workflowId);
    if (!state || state.status !== 'failed') throw new Error("Cannot resume workflow");
    
    console.log(`[Workflow] Resuming ${workflowId} from step ${state.currentStepIndex}`);
    state.status = 'running';
    return this._executeNextStep(workflowId);
  }

  async _enforcePolicyGates(result, blackboard) {
    // 1. Evidence Check
    const evidence = blackboard.read('evidence', 'system');
    if (!evidence || evidence.length === 0) {
      return { passed: false, reason: 'Evidence Missing', action: 'REJECT' };
    }

    // 2. Quality Check
    const score = await this.qualityEngine.evaluate(result);
    if (score < 80) {
      return { passed: false, reason: 'Low Quality Score', action: 'HUMAN_REVIEW', score };
    }

    return { passed: true };
  }

  async _handlePolicyFailure(workflowId, policyCheck, step) {
    const state = this.activeWorkflows.get(workflowId);
    console.warn(`[Policy Gate] ${workflowId} Blocked: ${policyCheck.reason}`);
    
    if (policyCheck.action === 'HUMAN_REVIEW') {
      state.status = 'human_review_required';
      this._saveCheckpoint(workflowId, 'PENDING_HUMAN');
    } else {
      state.status = 'failed';
      state.error = `Policy Violation: ${policyCheck.reason}`;
      this._saveCheckpoint(workflowId, 'FAILED_POLICY');
    }
    
    return state;
  }

  _saveCheckpoint(workflowId, label) {
    const state = this.activeWorkflows.get(workflowId);
    // In production, this persists to a database (PostgreSQL/Redis)
    state.checkpoints.push({
      label,
      stepIndex: state.currentStepIndex,
      timestamp: Date.now(),
      blackboardSnapshot: state.blackboard.getSnapshot()
    });
  }

  // Mock Agent Execution for Sprint 4 Architecture
  async _mockAgentExecution(step, blackboard) {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (step.name === 'Research') blackboard.addEvidence('Google', 'Quantum data...', step.agentId);
        if (step.name === 'Writing') blackboard.updateDraft('v1', 'Article text...', step.agentId);
        resolve({ success: true, agent: step.agentId });
      }, 500);
    });
  }
}

module.exports = { WorkflowEngine };
