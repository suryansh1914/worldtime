/**
 * RBAC + Policy Engine
 * 
 * Defines Roles, Permissions, and dynamic Resource Policies.
 */

const ROLES = {
  FOUNDER: 'founder',
  ADMIN: 'admin',
  EDITOR: 'editor',
  REVIEWER: 'reviewer',
  RESEARCHER: 'researcher',
  VIEWER: 'viewer'
};

const PERMISSIONS = {
  MANAGE_ORG: 'manage:org',
  MANAGE_USERS: 'manage:users',
  MANAGE_SECRETS: 'manage:secrets',
  START_WORKFLOW: 'execute:workflow',
  MANAGE_AGENTS: 'manage:agents',
  VIEW_AUDIT: 'read:audit',
  VIEW_DASHBOARD: 'read:dashboard'
};

// Maps Roles to basic permissions
const ROLE_PERMISSIONS = {
  [ROLES.FOUNDER]: Object.values(PERMISSIONS),
  [ROLES.ADMIN]: [
    PERMISSIONS.MANAGE_USERS, PERMISSIONS.MANAGE_SECRETS, 
    PERMISSIONS.START_WORKFLOW, PERMISSIONS.MANAGE_AGENTS, 
    PERMISSIONS.VIEW_AUDIT, PERMISSIONS.VIEW_DASHBOARD
  ],
  [ROLES.EDITOR]: [
    PERMISSIONS.START_WORKFLOW, PERMISSIONS.VIEW_DASHBOARD
  ],
  [ROLES.VIEWER]: [
    PERMISSIONS.VIEW_DASHBOARD
  ]
};

class PolicyEngine {
  
  /**
   * Evaluates if a user can perform an action on a resource
   */
  static evaluate(user, permission, resource = null) {
    if (!user || !user.role) return { allowed: false, reason: 'Unauthenticated' };
    
    const userPerms = ROLE_PERMISSIONS[user.role] || [];
    
    // Basic RBAC Check
    if (!userPerms.includes(permission)) {
      return { allowed: false, reason: `Role ${user.role} lacks permission ${permission}` };
    }

    // Dynamic Policy Check (e.g. Can only edit agents in their own organization)
    if (resource) {
      if (resource.organizationId && resource.organizationId !== user.organizationId) {
        return { allowed: false, reason: 'Organization mismatch' };
      }
    }

    return { allowed: true };
  }
}

module.exports = { PolicyEngine, ROLES, PERMISSIONS };
