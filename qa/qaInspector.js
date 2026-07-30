// worldtime/qa/qaInspector.js

/**
 * Quality Assurance (QA) Inspector Engine
 * Pre-publish validator that rejects low quality, broken HTML or missing meta articles.
 */
function inspectQuality(articleData) {
    const { title, rawHtml, category, seoData } = articleData;
    const errors = [];

    if (!title || title.trim().length < 10) {
        errors.push("Title is missing or too short (< 10 chars).");
    }

    const wordCount = (rawHtml || '').replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length;
    if (wordCount < 600) {
        errors.push(`Word count too low (${wordCount} words). Minimum is 600.`);
    }

    if (!rawHtml || !rawHtml.includes('<h2')) {
        errors.push("HTML is missing proper <h2> heading structure.");
    }

    if (!seoData || !seoData.metaDescription) {
        errors.push("SEO Meta Description is missing.");
    }

    const isPassed = errors.length === 0;

    console.log(`[QA Inspector] Quality Audit for "${title}": ${isPassed ? '✅ PASSED' : '❌ REJECTED'}`, errors);

    return {
        isPassed,
        errors,
        wordCount,
        inspectedAt: new Date().toISOString()
    };
}

module.exports = { inspectQuality };
