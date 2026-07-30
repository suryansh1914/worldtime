// worldtime/backend/observability/metricsEngine.js

/**
 * Metrics Engine (OpenTelemetry Compatible Foundation)
 * Captures AI Cost, Duration, Error Rates, etc.
 */
class MetricsEngine {
    recordCost(tenantId, model, cost, traceId) {
        console.log(`[Metrics] Tenant: ${tenantId} | Model: ${model} | Cost: $${cost} | Trace: ${traceId}`);
    }

    recordError(tenantId, errorCode, traceId) {
        console.error(`[Metrics] ERROR - Tenant: ${tenantId} | Code: ${errorCode} | Trace: ${traceId}`);
    }
}

module.exports = new MetricsEngine();
