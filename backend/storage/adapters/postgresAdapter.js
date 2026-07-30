// worldtime/backend/storage/adapters/postgresAdapter.js
module.exports = {
    name: 'POSTGRES_ADAPTER',
    read: async (collection, id) => {
        console.log(`[Storage: Postgres] SELECT * FROM ${collection} WHERE id = ${id}`);
        return null;
    },
    write: async (collection, id, data) => {
        console.log(`[Storage: Postgres] INSERT/UPDATE ${collection} id = ${id}`);
        return true;
    }
};
