// worldtime/simulation/scenarioRunner.js
const { startSimulation } = require('./newsroomSimulator');

module.exports = {
    run: (scenarioName) => {
        console.log(`[Scenario Runner] 🏃 Running ${scenarioName} scenario...`);
        startSimulation(scenarioName);
    }
};
