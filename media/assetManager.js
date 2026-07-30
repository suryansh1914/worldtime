// worldtime/media/assetManager.js
const fs = require('fs');
const path = require('path');

/**
 * Asset Manager Module
 * Centralizes all media assets, logos, icons, favicons, social preview images.
 */
const ASSETS_MANIFEST = path.join(__dirname, 'assets.json');

if (!fs.existsSync(ASSETS_MANIFEST)) {
    const defaultAssets = {
        logo: '/assets/logo.png',
        favicon: '/assets/favicon.ico',
        defaultOgImage: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200&q=80',
        watermark: '/assets/watermark.png',
        icons: {
            world: '🌍',
            finance: '📈',
            technology: '💻',
            tech: '💻',
            health: '🏥',
            crypto: '🪙',
            sports: '⚽'
        }
    };
    fs.writeFileSync(ASSETS_MANIFEST, JSON.stringify(defaultAssets, null, 2));
}

function getAssets() {
    try {
        return JSON.parse(fs.readFileSync(ASSETS_MANIFEST, 'utf8'));
    } catch (e) {
        return {};
    }
}

function getCategoryIcon(category) {
    const assets = getAssets();
    const key = (category || '').toLowerCase();
    return (assets.icons && assets.icons[key]) ? assets.icons[key] : '📰';
}

module.exports = { getAssets, getCategoryIcon };
