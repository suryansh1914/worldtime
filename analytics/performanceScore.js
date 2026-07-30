// worldtime/analytics/performanceScore.js

/**
 * Performance Score Agent (Module 1)
 * Grades every published article on a scale of 0-100 based on SEO, Content Length, and Structure.
 */
function gradeArticle(articleData) {
    let score = 0;
    
    // SEO Score (Has keyword, proper length meta)
    if (articleData.seoData?.focusKeyword) score += 20;
    if (articleData.seoData?.metaDescription?.length > 100) score += 10;
    
    // Content Length (Long form is better for authority)
    const wordCount = articleData.wordCount || 0;
    if (wordCount > 1500) score += 30;
    else if (wordCount > 800) score += 20;
    
    // Freshness (If Breaking News)
    if (articleData.isBreaking) score += 25;
    
    // Structure (Has FAQ)
    if (articleData.faqs?.length > 0) score += 15;
    
    return Math.min(100, score);
}

module.exports = { gradeArticle };
