// worldtime/cost/costTracker.js
const fs = require('fs');
const path = require('path');

/**
 * Cost Intelligence Module (Directive 9)
 * Live tracking of API tokens and estimated costs for future scaling.
 */
const COST_FILE = path.join(__dirname, 'costs.json');

if (!fs.existsSync(COST_FILE)) {
    fs.writeFileSync(COST_FILE, JSON.stringify({ totalCostUSD: 0, totalTokens: 0, usageLog: [] }, null, 2));
}

function loadCosts() {
    try {
        return JSON.parse(fs.readFileSync(COST_FILE, 'utf8'));
    } catch (e) {
        return { totalCostUSD: 0, totalTokens: 0, usageLog: [] };
    }
}

function saveCosts(data) {
    fs.writeFileSync(COST_FILE, JSON.stringify(data, null, 2));
}

function logCost(agentName, model, tokensUsed) {
    const data = loadCosts();
    
    // Estimate: $0.002 per 1000 tokens (Generic avg for open models, free models are $0)
    let estimatedCost = 0;
    if (!model.includes('free')) {
        estimatedCost = (tokensUsed / 1000) * 0.002; 
    }

    data.totalTokens += tokensUsed;
    data.totalCostUSD += estimatedCost;
    
    data.usageLog.push({
        timestamp: new Date().toISOString(),
        agent: agentName,
        model,
        tokens: tokensUsed,
        cost: estimatedCost
    });

    // Keep log size manageable
    if (data.usageLog.length > 500) data.usageLog.shift();
    
    saveCosts(data);
}

function getCostDashboard() {
    const data = loadCosts();
    return {
        totalCostUSD: data.totalCostUSD.toFixed(4),
        totalTokens: data.totalTokens,
        recentActivity: data.usageLog.slice(-10)
    };
}

module.exports = { logCost, getCostDashboard };
