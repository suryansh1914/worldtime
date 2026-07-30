/**
 * Fastify Server Initialization
 * Phase 5 - Sprint 2
 */

const Fastify = require('fastify');
const cors = require('@fastify/cors');
const helmet = require('@fastify/helmet');
const rateLimit = require('@fastify/rate-limit');
const cacheManager = require('./storage/redisClient');

async function buildServer() {
  const fastify = Fastify({
    logger: true,
    trustProxy: true
  });

  // 1. Security Headers
  await fastify.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
      }
    }
  });

  // 2. CORS (Cross-Origin Resource Sharing)
  await fastify.register(cors, {
    origin: process.env.NODE_ENV === 'production' 
      ? ['https://your-production-domain.com'] 
      : ['http://localhost:3000'], // Next.js Dashboard
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
  });

  // 3. Rate Limiting (Redis or Local Fallback)
  await fastify.register(rateLimit, {
    max: 100, // 100 requests per timeWindow
    timeWindow: '1 minute',
    redis: cacheManager.useRedis ? cacheManager.redisClient : null,
    // if redis is null, it falls back to local memory automatically
    keyGenerator: (req) => {
      // By default rate limits by IP, but can be overridden by user/org ID in auth middleware
      return req.headers['x-forwarded-for'] || req.ip;
    }
  });

  // 4. API Routes Registration
  fastify.register(require('./api/routes'), { prefix: '/api/v1' });

  // 5. Global Error Handler
  fastify.setErrorHandler((error, request, reply) => {
    fastify.log.error(error);
    reply.status(error.statusCode || 500).send({
      error: 'Internal Server Error',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  });

  return fastify;
}

module.exports = { buildServer };
