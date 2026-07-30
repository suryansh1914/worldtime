/**
 * Database Repository (Prisma)
 * 
 * Abstraction layer over Prisma so the core framework never touches Prisma directly.
 * Makes it easier to swap out the ORM or Database in the future.
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class DbRepository {
  // Organization
  async createOrganization(data) { return await prisma.organization.create({ data }); }
  async getOrganization(id) { return await prisma.organization.findUnique({ where: { id } }); }

  // Workflows
  async createWorkflowExecution(data) {
    return await prisma.workflowExecution.create({ data });
  }

  async updateWorkflowExecution(id, data) {
    return await prisma.workflowExecution.update({ where: { id }, data });
  }

  async saveCheckpoint(workflowId, label, stepIndex, snapshot) {
    return await prisma.checkpoint.create({
      data: {
        workflowId,
        label,
        stepIndex,
        blackboardSnapshot: snapshot
      }
    });
  }

  // Agents
  async logAgentExecution(data) {
    return await prisma.agentExecution.create({ data });
  }

  // Prompts
  async savePromptVersion(data) {
    return await prisma.promptVersion.create({ data });
  }
}

// Export singleton
module.exports = new DbRepository();
