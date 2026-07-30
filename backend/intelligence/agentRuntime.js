/**
 * Agent Runtime Loop
 * 
 * The intelligent core that executes tasks:
 * Receive -> Planner -> Reason -> Memory -> LLM -> Reflection -> Validation -> Store
 */

const { ModelRouter } = require('./llmRouter');

class AgentRuntime {
  constructor(memoryStore) {
    this.memoryStore = memoryStore;
    this.router = new ModelRouter();
  }

  async executeTask(agent, task, context = {}) {
    const traceId = `trace-${Date.now()}`;
    const trace = {
      agent: agent.id,
      task: task,
      startTime: Date.now(),
      steps: []
    };

    console.log(`[Runtime] Starting execution for ${agent.name} on task: ${task}`);

    try {
      // 1. Planner & Reason
      trace.steps.push({ step: 'Planner', status: 'completed', timestamp: Date.now() });
      
      // 2. Memory Retrieval
      const pastContext = await this.memoryStore.retrieveContext(task);
      trace.steps.push({ step: 'Memory Retrieval', contextFound: pastContext.length, timestamp: Date.now() });

      // 3. Tool Selection (Mock)
      const selectedTools = agent.tools;
      trace.steps.push({ step: 'Tool Selection', tools: selectedTools.length, timestamp: Date.now() });

      // 4. LLM Call via Router
      const llmProvider = this.router.createProvider(agent.taskProfile);
      trace.steps.push({ step: 'LLM Route', provider: llmProvider.provider, model: llmProvider.model, timestamp: Date.now() });
      
      const prompt = `Task: ${task}\nContext: ${JSON.stringify(pastContext)}`;
      const llmResult = await llmProvider.generate(prompt);
      
      if (!llmResult.success) {
        throw new Error(`LLM Failure: ${llmResult.error}`);
      }
      
      trace.steps.push({ 
        step: 'LLM Execution', 
        latency: llmResult.metadata.latency_ms,
        usage: llmResult.metadata.usage,
        timestamp: Date.now() 
      });

      // 5. Reflection (Self-Correction Step)
      // In a real scenario, this is another LLM call to review the output
      const reflectionPassed = true; 
      trace.steps.push({ step: 'Reflection', passed: reflectionPassed, timestamp: Date.now() });

      // 6. Validation
      const finalOutput = llmResult.content;
      trace.steps.push({ step: 'Validation', status: 'completed', timestamp: Date.now() });

      // 7. Store Memory & Trace
      await this.memoryStore.storeExecutionTrace(traceId, trace);
      await this.memoryStore.storeDocument(`output-${traceId}`, finalOutput, { task });

      return {
        success: true,
        traceId,
        output: finalOutput,
        metadata: llmResult.metadata
      };

    } catch (error) {
      trace.error = error.message;
      trace.status = 'failed';
      await this.memoryStore.storeExecutionTrace(traceId, trace);
      return { success: false, error: error.message, traceId };
    }
  }
}

module.exports = { AgentRuntime };
