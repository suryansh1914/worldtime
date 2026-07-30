// worldtime/publishing/htmlBuilder.js
const { getCategoryIcon } = require('../media/assetManager');

/**
 * Premium HTML Builder Module
 * Generates responsive, dark-mode compatible, SEO-rich HTML for posts.
 */

function calculateReadingTime(text) {
    const cleanText = (text || '').replace(/<[^>]*>/g, '');
    const words = cleanText.split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
}

function generateTOC(htmlContent) {
    const headings = [];
    const regex = /<h2[^>]*>(.*?)<\/h2>/gi;
    let match;
    let index = 1;

    while ((match = regex.exec(htmlContent)) !== null) {
        const title = match[1].replace(/<[^>]*>/g, '').trim();
        const id = `section-${index}`;
        headings.push({ id, title });
        index++;
    }

    if (headings.length === 0) return { tocHtml: '', htmlWithIds: htmlContent };

    let count = 1;
    const htmlWithIds = htmlContent.replace(/<h2[^>]*>(.*?)<\/h2>/gi, (m, p1) => {
        const id = `section-${count++}`;
        return `<h2 id="${id}" style="scroll-margin-top: 80px; color: #f8fafc; margin-top: 36px;">${p1}</h2>`;
    });

    const tocHtml = `
    <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 20px; margin: 24px 0; backdrop-filter: blur(10px);">
        <div style="font-weight: 700; font-size: 1.05rem; margin-bottom: 12px; color: #00f2fe; display: flex; align-items: center; gap: 8px;">
            <span>📌</span> Table of Contents
        </div>
        <ul style="list-style: none; padding-left: 0; margin: 0;">
            ${headings.map(h => `
                <li style="margin-bottom: 8px;">
                    <a href="#${h.id}" style="color: #94a3b8; text-decoration: none; font-size: 0.95rem;">${h.title}</a>
                </li>
            `).join('')}
        </ul>
    </div>`;

    return { tocHtml, htmlWithIds };
}

function buildPremiumHTML(articleData) {
    const { title, rawHtml, category, publishedAt, authorName, imageUrl, faqs } = articleData;
    const readingTime = calculateReadingTime(rawHtml);
    const categoryIcon = getCategoryIcon(category);
    const { tocHtml, htmlWithIds } = generateTOC(rawHtml);

    return `
    <article class="wt-premium-article" style="font-family: 'Inter', system-ui, sans-serif; color: #e2e8f0; line-height: 1.8; max-width: 860px; margin: 0 auto;">
        
        <!-- Hero Header -->
        <header style="margin-bottom: 32px;">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                <span style="background: linear-gradient(135deg, #00f2fe, #4facfe); color: #090d16; font-weight: 800; font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; text-transform: uppercase; letter-spacing: 1px;">
                    ${categoryIcon} ${category || 'World'}
                </span>
                <span style="color: #64748b; font-size: 0.85rem;">• ${readingTime}</span>
                <span style="color: #64748b; font-size: 0.85rem;">• ${publishedAt || new Date().toLocaleDateString()}</span>
            </div>

            <h1 style="font-size: 2.4rem; font-weight: 800; color: #ffffff; line-height: 1.25; margin-bottom: 20px; letter-spacing: -0.02em;">
                ${title}
            </h1>

            ${imageUrl ? `
            <div style="border-radius: 16px; overflow: hidden; margin-bottom: 32px; box-shadow: 0 12px 30px rgba(0,0,0,0.5);">
                <img src="${imageUrl}" alt="${title}" loading="lazy" style="width: 100%; height: auto; display: block; object-fit: cover; aspect-ratio: 16/9;" />
            </div>` : ''}
        </header>

        <!-- Table of Contents -->
        ${tocHtml}

        <!-- Main Body HTML -->
        <div class="wt-content-body" style="font-size: 1.1rem; color: #cbd5e1;">
            ${htmlWithIds}
        </div>

        <!-- FAQ Section -->
        ${faqs && faqs.length > 0 ? `
        <section style="margin-top: 48px; padding-top: 32px; border-top: 1px solid rgba(255,255,255,0.1);">
            <h3 style="font-size: 1.5rem; color: #00f2fe; margin-bottom: 20px;">❓ Frequently Asked Questions</h3>
            ${faqs.map(faq => `
                <div style="background: rgba(30, 41, 59, 0.5); border-radius: 8px; padding: 16px; margin-bottom: 12px; border: 1px solid rgba(255,255,255,0.05);">
                    <h4 style="color: #fff; margin: 0 0 8px 0; font-size: 1.05rem;">Q: ${faq.question}</h4>
                    <p style="color: #94a3b8; margin: 0; font-size: 0.95rem;">${faq.answer}</p>
                </div>
            `).join('')}
        </section>` : ''}

        <!-- Author Box -->
        <footer style="margin-top: 48px; background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 24px; display: flex; align-items: center; gap: 20px;">
            <div style="width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #00f2fe, #4facfe); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.4rem; color: #090d16;">
                ${(authorName || 'WT').substring(0, 2).toUpperCase()}
            </div>
            <div>
                <h4 style="margin: 0 0 4px 0; color: #fff; font-size: 1.1rem;">Written by ${authorName || 'WorldTime Desk'}</h4>
                <p style="margin: 0; color: #64748b; font-size: 0.9rem;">Automated News Intelligence Agent • Verified & QA Passed</p>
            </div>
        </footer>

    </article>
    `;
}

module.exports = { buildPremiumHTML };
