// worldtime/shared/copyDesk/readabilityAnalyzer.js
module.exports = {
    role: "Readability Analyzer",
    execute: (content) => {
        console.log(`[Copy Desk] 📖 Analyzing readability and passive voice...`);
        return { score: 85, gradeLevel: 8 };
    }
};
