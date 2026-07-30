// worldtime/review/humanReviewQueue.js

const fs = require('fs');
const path = require('path');

/**
 * Human Review Queue (Dashboard Kanban backend)
 * Manages the states of stories held for human review.
 */
const QUEUE_FILE = path.join(__dirname, 'reviewQueue.json');

if (!fs.existsSync(QUEUE_FILE)) {
    fs.writeFileSync(QUEUE_FILE, JSON.stringify({ pending: [], approved: [], rejected: [] }, null, 2));
}

function addToReviewQueue(storyId, reasons) {
    const data = JSON.parse(fs.readFileSync(QUEUE_FILE, 'utf8'));
    
    data.pending.push({
        storyId,
        reasons,
        addedAt: new Date().toISOString()
    });
    
    fs.writeFileSync(QUEUE_FILE, JSON.stringify(data, null, 2));
    console.log(`[Human Review Queue] 📥 Added Story ${storyId} to pending queue.`);
}

function resolveReview(storyId, decision, editorName, notes = "") {
    const data = JSON.parse(fs.readFileSync(QUEUE_FILE, 'utf8'));
    
    const index = data.pending.findIndex(s => s.storyId === storyId);
    if (index > -1) {
        const item = data.pending.splice(index, 1)[0];
        item.resolvedAt = new Date().toISOString();
        item.resolvedBy = editorName;
        item.notes = notes;
        
        if (decision === 'APPROVE') {
            data.approved.push(item);
            console.log(`[Human Review Queue] ✅ Editor ${editorName} APPROVED Story ${storyId}`);
        } else {
            data.rejected.push(item);
            console.log(`[Human Review Queue] ❌ Editor ${editorName} REJECTED Story ${storyId}`);
        }
        
        fs.writeFileSync(QUEUE_FILE, JSON.stringify(data, null, 2));
        return true;
    }
    return false;
}

module.exports = { addToReviewQueue, resolveReview };
