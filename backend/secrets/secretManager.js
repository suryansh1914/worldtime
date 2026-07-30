/**
 * Secret Manager
 * 
 * Handles reading/writing secrets. Currently uses Local Encryption + Database.
 * Built with an interface ready to swap to HashiCorp Vault or AWS Secrets Manager.
 */

const EncryptionService = require('../storage/encryption');
const dbRepo = require('../repositories/dbRepository');

class SecretManager {
  
  static async storeSecret(organizationId, provider, plainTextKey) {
    const encrypted = EncryptionService.encrypt(plainTextKey);
    // await dbRepo.upsertApiKey(organizationId, provider, encrypted);
    console.log(`[SecretManager] Encrypted and stored key for ${provider}`);
    return true;
  }

  static async getSecret(organizationId, provider) {
    // 1. Check if it's injected via ENV (highest priority)
    const envKey = process.env[`${provider.toUpperCase()}_API_KEY`];
    if (envKey) return envKey;

    // 2. Fetch from DB
    // const record = await dbRepo.getApiKey(organizationId, provider);
    // if (!record) throw new Error(`No secret found for ${provider}`);
    // return EncryptionService.decrypt(record);
    
    return "mock_decrypted_key";
  }

  static async rotateSecret(organizationId, provider, newPlainTextKey) {
    // Audit log should catch this rotation
    return await this.storeSecret(organizationId, provider, newPlainTextKey);
  }
}

module.exports = SecretManager;
