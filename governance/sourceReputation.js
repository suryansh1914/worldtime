// worldtime/governance/sourceReputation.js

/**
 * Source Reputation Engine (Directive 2)
 * Scores the reliability of sources before passing them to the Fact Check Desk.
 */
const REPUTATION_SCORES = {
    'reuters.com': 98,
    'apnews.com': 98,
    'bbc.com': 96,
    'who.int': 97,
    'cdc.gov': 97,
    'bloomberg.com': 95,
    'wsj.com': 94,
    'nytimes.com': 92,
    'techcrunch.com': 88,
    'theverge.com': 85
};

function getSourceScore(url) {
    try {
        const domain = new URL(url).hostname.replace('www.', '');
        // If known, return exact score. Otherwise, return base unknown score.
        return REPUTATION_SCORES[domain] || 35; 
    } catch (e) {
        return 0; // Invalid URL
    }
}

function evaluateSources(sources) {
    const scoredSources = sources.map(url => ({
        url,
        score: getSourceScore(url)
    }));

    const avgScore = scoredSources.reduce((sum, s) => sum + s.score, 0) / (scoredSources.length || 1);

    return {
        avgScore: Math.round(avgScore),
        scoredSources,
        isReliable: avgScore >= 75 // Threshold for overall source reliability
    };
}

module.exports = { getSourceScore, evaluateSources };
