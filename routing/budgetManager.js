// worldtime/routing/budgetManager.js

/**
 * Story Budget Manager (Directive 7)
 * Tracks and enforces the financial cost of producing a single story.
 */
function initializeStoryBudget(storyId, isBreaking) {
    // Breaking news gets a higher budget ($0.05 vs $0.01)
    const maxBudgetUSD = isBreaking ? 0.05 : 0.01;
    
    return {
        storyId,
        maxBudgetUSD,
        currentSpendUSD: 0,
        transactions: []
    };
}

function logStoryExpense(budgetObj, taskName, costUSD) {
    budgetObj.currentSpendUSD += costUSD;
    budgetObj.transactions.push({ task: taskName, cost: costUSD, time: new Date().toISOString() });
    
    if (budgetObj.currentSpendUSD > budgetObj.maxBudgetUSD) {
        console.warn(`[Budget Manager] ⚠️ WARNING: Story ${budgetObj.storyId} exceeded budget! (${budgetObj.currentSpendUSD.toFixed(4)} / ${budgetObj.maxBudgetUSD})`);
        return false; // Tells the workflow engine to fallback to cheaper models
    }
    return true; // Still within budget
}

module.exports = { initializeStoryBudget, logStoryExpense };
