// worldtime/backend/repositories/tenantRepository.js
const storageManager = require('../storage/storageManager');

class TenantRepository {
    constructor() {
        this.adapter = storageManager.getAdapter();
    }

    async getTenantSettings(tenantId) {
        return this.adapter.read('tenants', tenantId);
    }
}

module.exports = new TenantRepository();
