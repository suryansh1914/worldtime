/**
 * Unified Storage Interface
 * 
 * Provides a single entrypoint for the framework to interact with 
 * persistent state, abstracting away DB, Cache, and Files.
 */

const dbRepo = require('../repositories/dbRepository');
const EncryptionService = require('./encryption');

class UnifiedStorage {
  constructor(cacheClient, vectorDb) {
    this.db = dbRepo;
    this.cache = cacheClient;
    this.vectorDb = vectorDb;
  }

  // Example: Saving an API key securely
  async storeApiKey(orgId, provider, plainTextKey) {
    const encrypted = EncryptionService.encrypt(plainTextKey);
    // Logic to save to dbRepo...
    console.log(`[Storage] Stored encrypted API key for ${provider}`);
    return true;
  }

  // Example: Retrieving and decrypting an API key for runtime
  async getApiKey(orgId, provider) {
    // Logic to retrieve from dbRepo...
    // const decrypted = EncryptionService.decrypt(dbRecord);
    console.log(`[Storage] Retrieved and decrypted key for ${provider}`);
    return "mock_decrypted_key";
  }
}

module.exports = UnifiedStorage;
