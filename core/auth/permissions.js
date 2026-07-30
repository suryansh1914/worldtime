// worldtime/core/auth/permissions.js

/**
 * Role-based Access Control (RBAC) (CEO Decision)
 * Defines what each role can do in the dashboard.
 */
const ROLES = {
    FOUNDER: ['admin', 'publish', 'delete', 'config_edit', 'billing_view', 'agent_manage'],
    CEO: ['admin', 'publish', 'config_edit', 'billing_view'],
    EDITOR: ['publish', 'draft_edit', 'queue_manage'],
    DEVELOPER: ['config_edit', 'logs_view', 'agent_manage'],
    VIEWER: ['read_only']
};

function hasPermission(role, action) {
    const userRole = role ? role.toUpperCase() : 'VIEWER';
    if (!ROLES[userRole]) return false;
    
    // Admin override
    if (ROLES[userRole].includes('admin')) return true;
    
    return ROLES[userRole].includes(action);
}

module.exports = { ROLES, hasPermission };
