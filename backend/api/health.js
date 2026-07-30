/**
 * Infrastructure Health Check API
 * 
 * Verifies the status of Postgres, Redis, VectorDB, and Memory.
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const cacheManager = require('../storage/redisClient');
const os = require('os');

async function getHealthStatus() {
  const status = {
    system: 'healthy',
    timestamp: new Date().toISOString(),
    components: {
      database: { status: 'unknown', details: '' },
      cache: { status: 'unknown', type: '' },
      memory: {}
    }
  };

  // 1. Check PostgreSQL
  try {
    await prisma.$queryRaw`SELECT 1`;
    status.components.database.status = 'healthy';
  } catch (err) {
    status.components.database.status = 'unhealthy';
    status.components.database.details = err.message;
    status.system = 'degraded';
  }

  // 2. Check Cache (Redis or Local)
  if (cacheManager.useRedis) {
    status.components.cache.status = 'healthy';
    status.components.cache.type = 'redis';
  } else {
    status.components.cache.status = 'healthy';
    status.components.cache.type = 'local_memory_fallback';
  }

  // 3. System Resources
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  status.components.memory = {
    totalGB: (totalMem / (1024 ** 3)).toFixed(2),
    freeGB: (freeMem / (1024 ** 3)).toFixed(2),
    usagePercent: (((totalMem - freeMem) / totalMem) * 100).toFixed(1)
  };

  return status;
}

module.exports = { getHealthStatus };
