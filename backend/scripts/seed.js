/**
 * Database Seed Script
 * 
 * Populates the database with default Agents, Plugins, and Workflows
 * so the dashboard isn't empty on first install.
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting Database Seed...");

  // 1. Create Default Organization
  const org = await prisma.organization.create({
    data: { name: 'Open Source Newsroom' }
  });

  // 2. Create Default Admin User
  await prisma.user.create({
    data: {
      email: 'admin@worldtime.local',
      name: 'System Admin',
      role: 'admin',
      organizationId: org.id
    }
  });

  // 3. Register Core Agents
  const coreAgents = [
    { id: 'agent_researcher', name: 'Web Researcher', version: '1.0.0', capabilities: ['search', 'read'] },
    { id: 'agent_writer', name: 'Editorial Writer', version: '1.0.0', capabilities: ['write', 'format'] },
    { id: 'agent_factcheck', name: 'Fact Checker', version: '1.0.0', capabilities: ['verify', 'logic'] }
  ];

  for (const agent of coreAgents) {
    await prisma.agent.create({ data: agent });
  }

  // 4. Register Sample Plugins
  await prisma.plugin.create({
    data: {
      id: 'plugin_rss',
      name: 'RSS Feed Ingestor',
      type: 'connector',
      version: '1.0.0',
      isEnabled: true,
      config: { defaultInterval: "15m" }
    }
  });

  console.log("✅ Database seeded successfully!");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
