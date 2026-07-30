// worldtime/backend/storage/adapters/jsonAdapter.js
module.exports = {
    name: 'JSON_ADAPTER',
    read: async (collection, id) => {
        console.log(`[Storage: JSON] Reading from ${collection} where id = ${id}`);
        return null;
    },
    write: async (collection, id, data) => {
        console.log(`[Storage: JSON] Writing to ${collection} id = ${id}`);
        return true;
    }
};
