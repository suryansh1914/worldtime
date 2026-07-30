// worldtime/backend/storage/storageManager.js
const jsonAdapter = require('./adapters/jsonAdapter');
const postgresAdapter = require('./adapters/postgresAdapter');

class StorageManager {
    constructor() {
        // Defaults to JSON for now, can be switched via Env var
        this.adapter = process.env.DB_TYPE === 'postgres' ? postgresAdapter : jsonAdapter;
    }

    getAdapter() {
        return this.adapter;
    }
}

module.exports = new StorageManager();
