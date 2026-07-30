// worldtime/backend/middleware/requestTracing.js
const { v4: uuidv4 } = require('uuid');

/**
 * Request Tracing Middleware
 * Generates a unique trace ID for every request for end-to-end observability.
 */
function requestTracingMiddleware(req, res, next) {
    const traceId = req.headers['x-trace-id'] || uuidv4();
    req.traceId = traceId;
    res.setHeader('X-Trace-Id', traceId);
    
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`[Trace: ${traceId}] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
    });
    
    next();
}

module.exports = requestTracingMiddleware;
