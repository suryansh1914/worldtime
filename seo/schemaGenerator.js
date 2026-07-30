// worldtime/seo/schemaGenerator.js

/**
 * Schema Generator Agent (JSON-LD)
 * Automates NewsArticle, Breadcrumb, Organization, and FAQPage schemas.
 */

function generateNewsArticleSchema(article) {
    const { title, summary, imageUrl, publishedAt, authorName, url } = article;
    return {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": title,
        "description": summary,
        "image": imageUrl ? [imageUrl] : [],
        "datePublished": publishedAt || new Date().toISOString(),
        "dateModified": new Date().toISOString(),
        "author": [{
            "@type": "Person",
            "name": authorName || "WorldTime AI Desk"
        }],
        "publisher": {
            "@type": "Organization",
            "name": "WorldTime AI News Network",
            "logo": {
                "@type": "ImageObject",
                "url": "https://worldtimenews.com/logo.png"
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url || "https://worldtimenews.com"
        }
    };
}

function generateFAQSchema(faqs) {
    if (!faqs || faqs.length === 0) return null;
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };
}

function embedSchemasInHTML(html, article, faqs) {
    const newsSchema = generateNewsArticleSchema(article);
    const faqSchema = generateFAQSchema(faqs);

    let scriptTags = `<script type="application/ld+json">\n${JSON.stringify(newsSchema, null, 2)}\n</script>`;
    if (faqSchema) {
        scriptTags += `\n<script type="application/ld+json">\n${JSON.stringify(faqSchema, null, 2)}\n</script>`;
    }

    return `${scriptTags}\n${html}`;
}

module.exports = { generateNewsArticleSchema, generateFAQSchema, embedSchemasInHTML };
