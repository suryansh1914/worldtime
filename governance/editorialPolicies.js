// worldtime/governance/editorialPolicies.js

/**
 * Editorial Policy Rule Engine (Directive 1)
 * Enforces strict policies based on the assigned desk.
 */
function enforcePolicy(deskName, content, sources) {
    const violations = [];

    if (deskName === 'TechnologyDesk') {
        if (content.toLowerCase().includes('rumor') && !content.toLowerCase().includes('speculation')) {
            violations.push("Tech rumors must be explicitly labeled as 'speculation'.");
        }
    }

    if (deskName === 'HealthDesk') {
        if (sources.length < 2) {
            violations.push("Health Desk requires a minimum of 2 medical/reputable sources.");
        }
        if (content.toLowerCase().includes('cure') && !content.toLowerCase().includes('clinical trial')) {
            violations.push("Health Desk: Cannot use the word 'cure' without mentioning clinical trials or evidence.");
        }
    }

    if (deskName === 'BusinessDesk') {
        if (!content.includes('Disclaimer:')) {
            violations.push("Business Desk stories must include a market disclaimer.");
        }
    }

    return {
        compliant: violations.length === 0,
        violations
    };
}

module.exports = { enforcePolicy };
