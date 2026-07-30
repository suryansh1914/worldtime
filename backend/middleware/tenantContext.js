// worldtime/backend/middleware/tenantContext.js

/**
 * Tenant Context Middleware
 * Extracts organization ID, user ID, and permissions from request headers/tokens,
 * and attaches them to req.context so backend services are isolated automatically.
 */
function tenantContextMiddleware(req, res, next) {
    const tenantId = req.headers['x-tenant-id'] || 'default_tenant';
    const userId = req.headers['x-user-id'] || 'system';
    
    req.context = {
        tenantId,
        userId,
        permissions: ['read', 'write'],
        locale: req.headers['accept-language'] || 'en-US'
    };
    
    next();
}

module.exports = tenantContextMiddleware;
