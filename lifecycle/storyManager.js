// worldtime/lifecycle/storyManager.js
const fs = require('fs');
const path = require('path');

/**
 * Story Lifecycle Manager (Directive 5)
 * Tracks the state of an ongoing story: BREAKING -> DEVELOPING -> UPDATED -> ARCHIVE
 */
const LIFECYCLE_FILE = path.join(__dirname, 'lifecycle.json');

if (!fs.existsSync(LIFECYCLE_FILE)) {
    fs.writeFileSync(LIFECYCLE_FILE, JSON.stringify({ activeStories: [] }, null, 2));
}

function loadStories() {
    try {
        return JSON.parse(fs.readFileSync(LIFECYCLE_FILE, 'utf8'));
    } catch (e) {
        return { activeStories: [] };
    }
}

function saveStories(data) {
    fs.writeFileSync(LIFECYCLE_FILE, JSON.stringify(data, null, 2));
}

function logStoryEvent(storyId, title, state) {
    const data = loadStories();
    let story = data.activeStories.find(s => s.id === storyId);
    
    if (!story) {
        story = { id: storyId, title, state, history: [], createdAt: new Date().toISOString() };
        data.activeStories.push(story);
    }
    
    story.state = state; // 'BREAKING', 'DEVELOPING', 'UPDATED', 'ARCHIVE'
    story.history.push({ state, timestamp: new Date().toISOString() });
    
    // Auto-archive stories older than 7 days
    const now = Date.now();
    data.activeStories = data.activeStories.filter(s => {
        const ageDays = (now - new Date(s.createdAt).getTime()) / (1000 * 60 * 60 * 24);
        if (ageDays > 7 && s.state !== 'ARCHIVE') s.state = 'ARCHIVE';
        return true;
    });

    saveStories(data);
    return story;
}

module.exports = { logStoryEvent, loadStories };
