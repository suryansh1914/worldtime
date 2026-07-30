/**
 * Audit Logging Middleware
 * 
 * Intercepts mutations and logs them to the Database asynchronously.
 */

const dbRepo = require('../repositories/dbRepository');

function auditLogger() {
  return async (request, reply, next) => {
    // We only want to log mutations, not simple GET reads (unless it's sensitive)
    if (request.method !== 'GET') {
      
      // We must hook into the response to know if the action succeeded
      reply.onSend(async (payload) => {
        try {
          const user = request.user || { id: 'anonymous', organizationId: 'system' };
          
          const auditData = {
            action: `${request.method} ${request.routerPath}`,
            actorId: user.id,
            targetId: request.params.id || null, // Assuming standard REST params
            details: {
              ip: request.ip,
              userAgent: request.headers['user-agent'],
              statusCode: reply.statusCode,
              body: request.body // Be careful to strip secrets from body in production!
            }
          };

          // Save to DB asynchronously
          // await dbRepo.logAudit(auditData); 
          console.log(`[AuditLog] ${auditData.actorId} executed ${auditData.action} - Status: ${reply.statusCode}`);
        } catch (e) {
          console.error("Failed to write audit log", e);
        }
      });
    }
  };
}

module.exports = auditLogger;
