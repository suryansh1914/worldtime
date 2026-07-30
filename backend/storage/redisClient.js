/**
 * Redis Client Wrapper (with Local Fallback)
 * 
 * Attempts to connect to Redis. If Redis is unavailable, it gracefully 
 * falls back to an in-memory Map to ensure the framework doesn't crash 
 * in development environments or simple setups.
 */

const Redis = require('ioredis');

class CacheManager {
  constructor() {
    this.useRedis = false;
    this.redisClient = null;
    this.localCache = new Map();
  }

  async connect(redisUrl) {
    if (!redisUrl) {
      console.log("[Cache] No Redis URL provided. Using local memory fallback.");
      return;
    }

    try {
      this.redisClient = new Redis(redisUrl, {
        maxRetriesPerRequest: 1,
        retryStrategy(times) {
          if (times > 2) return null; // Stop retrying after 2 attempts
          return Math.min(times * 50, 2000);
        }
      });

      // Handle connection success/failure gracefully
      await new Promise((resolve, reject) => {
        this.redisClient.on('ready', () => {
          this.useRedis = true;
          console.log("[Cache] Connected to Redis successfully.");
          resolve();
        });
        this.redisClient.on('error', (err) => {
          this.useRedis = false;
          console.warn("[Cache] Redis unavailable. Falling back to local memory.");
          resolve(); // Resolve anyway to allow fallback
        });
      });
    } catch (e) {
      this.useRedis = false;
      console.warn("[Cache] Redis connection failed. Using local memory.");
    }
  }

  async set(key, value, ttlSeconds = null) {
    if (this.useRedis) {
      if (ttlSeconds) {
        await this.redisClient.set(key, JSON.stringify(value), 'EX', ttlSeconds);
      } else {
        await this.redisClient.set(key, JSON.stringify(value));
      }
    } else {
      this.localCache.set(key, { value, expiresAt: ttlSeconds ? Date.now() + (ttlSeconds * 1000) : null });
    }
  }

  async get(key) {
    if (this.useRedis) {
      const val = await this.redisClient.get(key);
      return val ? JSON.parse(val) : null;
    } else {
      const item = this.localCache.get(key);
      if (!item) return null;
      if (item.expiresAt && Date.now() > item.expiresAt) {
        this.localCache.delete(key);
        return null;
      }
      return item.value;
    }
  }
}

module.exports = new CacheManager();
