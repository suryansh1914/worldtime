// worldtime/media/mediaOptimizer.js

/**
 * Media & Image Optimizer Agent
 * Automatically injects lazy loading, responsive styling, and SEO alt tags to images.
 */
function optimizeMediaInHTML(html, focusKeyword) {
    if (!html) return html;
    let count = 1;
    
    return html.replace(/<img\s+([^>]*)\/?>/gi, (match, p1) => {
        let tag = match;
        if (!tag.includes('loading=')) {
            tag = tag.replace('<img', '<img loading="lazy"');
        }
        if (!tag.includes('alt=')) {
            const alt = `${focusKeyword || 'WorldTime News Image'} ${count++}`;
            tag = tag.replace('<img', `<img alt="${alt}"`);
        }
        if (!tag.includes('style=')) {
            tag = tag.replace('<img', '<img style="max-width:100%; height:auto; border-radius:12px; margin: 20px 0; box-shadow: 0 4px 12px rgba(0,0,0,0.3);"' );
        }
        return tag;
    });
}

module.exports = { optimizeMediaInHTML };
