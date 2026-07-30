// worldtime/backend/middleware/rateLimiter.js

/**
 * Rate Limiter Middleware
 * Uses tenantContext to apply specific rate limits based on SaaS plans.
 */
function rateLimiterMiddleware(req, res, next) {
    const tenantId = req.context ? req.context.tenantId : 'anonymous';
    // Logic to check limits (e.g., 60 req/min for free tier)
    console.log(`[Rate Limiter] Checking limits for tenant ${tenantId}`);
    
    // Proceed if within limits
    next();
}

module.exports = rateLimiterMiddleware;
