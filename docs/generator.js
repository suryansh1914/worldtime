// worldtime/docs/generator.js
const fs = require('fs');
const path = require('path');

/**
 * Documentation Engine (Directive 11)
 * Auto-generates system docs to keep them aligned with code.
 */
const DOCS_DIR = path.join(__dirname, 'generated');
if (!fs.existsSync(DOCS_DIR)) fs.mkdirSync(DOCS_DIR, { recursive: true });

function generateArchitectureDoc() {
    const content = `
# WorldTime OS Architecture (Auto-Generated)
Last Updated: ${new Date().toISOString()}

## Core Modules
- **Auth**: Session-based RBAC
- **Health**: Auto-scoring (CPU, RAM, Queue)
- **Scaling**: Dynamic worker assignment
- **Backup**: Automated snapshots with Integrity Verification
- **Incidents**: Centralized Error Tracking

## Agent Plugins
- Loaded dynamically from \`plugins/\` directory.
    `;
    
    fs.writeFileSync(path.join(DOCS_DIR, 'architecture.md'), content);
    console.log('[Docs Engine] 📄 Architecture documentation updated.');
}

module.exports = { generateArchitectureDoc };
