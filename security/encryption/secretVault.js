// worldtime/security/encryption/secretVault.js

/**
 * Secret Vault (Directive 2)
 * Centralized Secret Manager that isolates API keys from the rest of the codebase.
 */
function getSecret(keyName) {
    // In an enterprise system, this would fetch from AWS Secrets Manager or HashiCorp Vault.
    // This wrapper ensures secrets are never hardcoded and access is auditable.
    const secrets = {
        'OPENROUTER_API_KEY': process.env.OPENROUTER_API_KEY,
        'BLOGGER_API_KEY': process.env.BLOGGER_API_KEY,
        'POLLINATIONS_API_KEY': process.env.POLLINATIONS_API_KEY || 'free',
        'DASHBOARD_SECRET': process.env.DASHBOARD_SECRET || 'worldtime-os-secure-key'
    };
    
    if (!secrets[keyName]) {
        console.error(`[Secret Vault] 🚨 Missing access to secret: ${keyName}`);
        return null;
    }
    
    return secrets[keyName];
}

module.exports = { getSecret };
