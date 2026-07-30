/**
 * API Routes Registration
 */

async function routes(fastify, options) {
  fastify.get('/health', async (request, reply) => {
    const { getHealthStatus } = require('./health');
    return await getHealthStatus();
  });

  // Placeholders for other routes
  fastify.get('/auth/me', async (request, reply) => {
    return { user: "Mock User" };
  });

  fastify.post('/providers/validate', async (request, reply) => {
    return { valid: true };
  });
}

module.exports = routes;
