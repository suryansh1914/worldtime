/**
 * Agent Blackboard / Shared State
 * 
 * Provides a shared memory space for Agent-to-Agent communication during a workflow.
 * Agents read context from here and write results back.
 */

class Blackboard {
  constructor(workflowId) {
    this.workflowId = workflowId;
    this.state = {
      task: null,
      context: [],
      evidence: [],
      drafts: {},
      scores: {},
      errors: [],
      metadata: {
        createdAt: Date.now(),
        lastUpdated: Date.now()
      }
    };
    this.history = []; // Log of all mutations for Observability & Replay
  }

  // Generic write to the blackboard
  write(key, value, agentId) {
    this.state[key] = value;
    this.state.metadata.lastUpdated = Date.now();
    
    this._logMutation('WRITE', key, agentId);
    // In a real system, this triggers an Event Bus for the next agent
  }

  // Generic read from the blackboard
  read(key, agentId) {
    this._logMutation('READ', key, agentId);
    return this.state[key];
  }

  // Specialized methods for structured newsroom data
  addEvidence(source, data, agentId) {
    this.state.evidence.push({ source, data, addedBy: agentId, timestamp: Date.now() });
    this.state.metadata.lastUpdated = Date.now();
    this._logMutation('ADD_EVIDENCE', 'evidence', agentId);
  }

  updateDraft(version, content, agentId) {
    this.state.drafts[version] = { content, author: agentId, timestamp: Date.now() };
    this.state.metadata.lastUpdated = Date.now();
    this._logMutation('UPDATE_DRAFT', `drafts.${version}`, agentId);
  }

  getLatestDraft(agentId) {
    this._logMutation('READ_DRAFT', 'latest', agentId);
    const versions = Object.keys(this.state.drafts).sort();
    if (versions.length === 0) return null;
    return this.state.drafts[versions[versions.length - 1]];
  }

  _logMutation(action, key, agentId) {
    this.history.push({
      action,
      key,
      agentId,
      timestamp: Date.now()
    });
  }

  getSnapshot() {
    return JSON.parse(JSON.stringify(this.state)); // Deep copy
  }

  getReplayLog() {
    return this.history;
  }
}

module.exports = { Blackboard };
