// worldtime/evidence/explainability.js

/**
 * Explainability Layer (Module 8)
 * Generates the "Why was this published?" audit report from an Evidence Package.
 */
function generateAuditReport(evidencePackage) {
    console.log(`[Explainability Layer] 📄 Generating audit report for Story ${evidencePackage.storyId}`);
    
    let report = `======================================\n`;
    report += `STORY AUDIT LOG: ${evidencePackage.storyId}\n`;
    report += `======================================\n`;
    
    // Assignment Decision
    report += `1. ASSIGNMENT DECISION\n`;
    report += `   - Original Idea: ${evidencePackage.idea.title || 'N/A'}\n`;
    report += `   - Assigned Desk: ${evidencePackage.assignment?.desk || 'Unknown'}\n`;
    report += `   - Priority: ${evidencePackage.assignment?.priority || 'Unknown'}\n\n`;

    // Model Routing Decision
    report += `2. AI MODEL ROUTING\n`;
    if (evidencePackage.modelContributors) {
        for (const [task, model] of Object.entries(evidencePackage.modelContributors)) {
            report += `   - ${task}: ${model}\n`;
        }
    } else {
        report += `   - No model data recorded.\n`;
    }
    report += `\n`;

    // Sources & Fact Check
    report += `3. SOURCES & EVIDENCE\n`;
    report += `   - Confidence Score: ${evidencePackage.factCheckScore}%\n`;
    if (evidencePackage.sources && evidencePackage.sources.length > 0) {
        evidencePackage.sources.forEach(src => {
            report += `   - [Reputation ${src.reputation}] ${src.url}\n`;
        });
    } else {
        report += `   - No sources recorded.\n`;
    }
    report += `\n`;

    // Timeline
    report += `4. EDITORIAL TIMELINE\n`;
    if (evidencePackage.timeline && evidencePackage.timeline.length > 0) {
        evidencePackage.timeline.forEach(event => {
            report += `   - [${event.timestamp}] ${event.desk}: ${event.action}\n`;
        });
    } else {
        report += `   - No events recorded.\n`;
    }
    
    return report;
}

module.exports = { generateAuditReport };
