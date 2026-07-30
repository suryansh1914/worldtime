// worldtime/analytics/collector.js
const fs = require('fs');
const path = require('path');

/**
 * Analytics Collector Module
 * Records pipeline metrics, execution times, success & failure rates.
 */
const METRICS_FILE = path.join(__dirname, 'metrics.json');

if (!fs.existsSync(METRICS_FILE)) {
    const initialMetrics = {
        totalPublished: 0,
        totalFailed: 0,
        totalQueueTimeMs: 0,
        history: []
    };
    fs.writeFileSync(METRICS_FILE, JSON.stringify(initialMetrics, null, 2));
}

function loadMetrics() {
    try {
        return JSON.parse(fs.readFileSync(METRICS_FILE, 'utf8'));
    } catch (e) {
        return { totalPublished: 0, totalFailed: 0, history: [] };
    }
}

function saveMetrics(data) {
    try {
        fs.writeFileSync(METRICS_FILE, JSON.stringify(data, null, 2));
    } catch (e) {}
}

function recordPublishSuccess(articleData, durationMs) {
    const metrics = loadMetrics();
    metrics.totalPublished += 1;
    metrics.history.push({
        id: articleData.id || Date.now().toString(),
        title: articleData.title || articleData.headline,
        category: articleData.category || 'General',
        publishedAt: new Date().toISOString(),
        durationMs: durationMs || 0,
        status: 'SUCCESS'
    });
    if (metrics.history.length > 100) metrics.history.shift();
    saveMetrics(metrics);
}

function recordPublishFailure(articleData, errorMsg) {
    const metrics = loadMetrics();
    metrics.totalFailed += 1;
    metrics.history.push({
        id: articleData ? (articleData.id || 'unknown') : 'unknown',
        title: articleData ? (articleData.headline || articleData.title) : 'unknown',
        failedAt: new Date().toISOString(),
        error: errorMsg,
        status: 'FAILED'
    });
    if (metrics.history.length > 100) metrics.history.shift();
    saveMetrics(metrics);
}

function getAnalyticsSummary() {
    const metrics = loadMetrics();
    const total = metrics.totalPublished + metrics.totalFailed;
    const successRate = total > 0 ? ((metrics.totalPublished / total) * 100).toFixed(1) + '%' : '100%';
    return {
        totalPublished: metrics.totalPublished,
        totalFailed: metrics.totalFailed,
        successRate,
        recentHistory: metrics.history.slice(-10)
    };
}

module.exports = { recordPublishSuccess, recordPublishFailure, getAnalyticsSummary };
