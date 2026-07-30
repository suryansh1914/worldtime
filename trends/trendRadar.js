// worldtime/trends/trendRadar.js

/**
 * Trend Radar Engine (Module 2)
 * Compares incoming news against global trends and calculates a Trend Score (0-100).
 * Breaking Signal: 3+ sources in 15 mins triggers Priority.
 */
function calculateTrendScore(title, sourcesCount, timeSinceFirstReportMs) {
    let score = 50; // Base score for any general news
    
    // CEO Directive: 5 Sources in 15 Mins -> Breaking Flag (Simulated here with 3 for testing)
    const isBreaking = sourcesCount >= 3 && timeSinceFirstReportMs <= (15 * 60 * 1000);
    
    if (isBreaking) {
        score = 95;
        console.log(`[Trend Radar] 🚨 BREAKING SIGNAL DETECTED: "${title}"`);
    } else if (sourcesCount > 1) {
        score += (sourcesCount * 5); // Trend building up
    }
    
    return Math.min(100, score);
}

module.exports = { calculateTrendScore };
