// worldtime/seo/openGraph.js

/**
 * Open Graph & Twitter Card Generator
 * Ensures perfect social previews across Facebook, Twitter, WhatsApp, LinkedIn.
 */
function generateOpenGraphTags(meta) {
    const { title, description, imageUrl, url } = meta;
    const cleanDesc = (description || '').replace(/"/g, '&quot;');
    const cleanTitle = (title || '').replace(/"/g, '&quot;');
    const image = imageUrl || 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200';

    return `
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${cleanTitle}" />
    <meta property="og:description" content="${cleanDesc}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:url" content="${url || ''}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${cleanTitle}" />
    <meta name="twitter:description" content="${cleanDesc}" />
    <meta name="twitter:image" content="${image}" />
    `;
}

module.exports = { generateOpenGraphTags };
