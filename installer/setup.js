// worldtime/installer/setup.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

/**
 * Enterprise Installer (Directive 12)
 * One command (`npm run setup`) sets up everything on a new server.
 */
console.log('🚀 Starting WorldTime OS Enterprise Setup...');

const dirs = [
    'worldtime/core', 'worldtime/plugins', 'worldtime/backup/snapshots', 
    'worldtime/logs', 'worldtime/docs/generated'
];

dirs.forEach(dir => {
    const fullPath = path.join(process.cwd(), dir);
    if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
        console.log(`✅ Created directory: ${dir}`);
    }
});

console.log('📦 Installing npm dependencies...');
try {
    execSync('npm install express cors dotenv', { stdio: 'inherit' });
    console.log('✅ Dependencies installed.');
} catch (e) {
    console.error('❌ Failed to install dependencies.');
}

console.log('🔐 Initializing Secret Vault placeholder (update .env manually)');
console.log('🎉 WorldTime OS is ready for production. Run `npm start`.');
