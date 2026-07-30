/**
 * Security & Identity Simulation (Sprint 2)
 * 
 * Verifies JWT Issuance, RBAC Policies, Secret Encryption, and Provider Validation.
 */

const JwtService = require('../auth/jwtService');
const { PolicyEngine, ROLES, PERMISSIONS } = require('../auth/policyEngine');
const EncryptionService = require('../storage/encryption');
const ProviderValidator = require('../secrets/providerValidator');

async function runSimulation() {
  console.log("==========================================");
  console.log("🔐 SPRINT 2 SECURITY SIMULATION");
  console.log("==========================================\n");

  try {
    // 1. JWT Issuance Test
    console.log("1️⃣ Testing JWT Generation & Verification...");
    const payload = { userId: "user_123", role: ROLES.EDITOR };
    const tokens = JwtService.generateTokens(payload);
    console.log(`   Tokens Generated! JTI: ${tokens.jti}`);
    const verified = JwtService.verifyAccessToken(tokens.accessToken);
    if (!verified) throw new Error("JWT Verification Failed");
    console.log(`   ✅ JWT Verified for role: ${verified.role}\n`);

    // 2. RBAC Policy Test
    console.log("2️⃣ Testing RBAC & Policy Engine...");
    
    // Editor trying to start workflow (Allowed)
    const canStart = PolicyEngine.evaluate({ role: ROLES.EDITOR }, PERMISSIONS.START_WORKFLOW);
    console.log(`   Editor Start Workflow: ${canStart.allowed ? '✅ ALLOWED' : '❌ DENIED'}`);
    
    // Viewer trying to manage secrets (Denied)
    const canManageSecrets = PolicyEngine.evaluate({ role: ROLES.VIEWER }, PERMISSIONS.MANAGE_SECRETS);
    console.log(`   Viewer Manage Secrets: ${canManageSecrets.allowed ? '✅ ALLOWED' : '❌ DENIED'} (Reason: ${canManageSecrets.reason})\n`);

    // 3. Secret Encryption Test
    console.log("3️⃣ Testing AES-256-GCM Secret Encryption...");
    const rawApiKey = "sk-mock-123456789";
    const encrypted = EncryptionService.encrypt(rawApiKey);
    console.log(`   Encrypted Ciphertext Length: ${encrypted.ciphertext.length}`);
    const decrypted = EncryptionService.decrypt(encrypted);
    console.log(`   Decrypted matches Original: ${rawApiKey === decrypted ? '✅ YES' : '❌ NO'}\n`);

    // 4. Provider Validation Test
    console.log("4️⃣ Testing Provider Validation...");
    const validationResult = await ProviderValidator.validate('openai', 'sk-test-key');
    console.log(`   OpenAI Connection Test: ${validationResult.valid ? '✅ PASSED' : '❌ FAILED'} (Latency: ${validationResult.latencyMs}ms)`);
    console.log(`   Supported Models: ${validationResult.supportedModels.join(', ')}\n`);

    console.log("==========================================");
    console.log("✅ SECURITY SIMULATION COMPLETE");
    console.log("==========================================");

  } catch (err) {
    console.error("Simulation Failed:", err);
  }
}

runSimulation();
