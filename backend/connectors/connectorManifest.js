/**
 * Connector Manifest (Marketplace Foundation)
 * 
 * Standard metadata format for all WorldTime connectors.
 */

const BaseManifest = {
  name: "string",
  version: "string",
  author: "string",
  license: "string",
  type: "string", // "mcp" | "rss" | "http" | "webhook"
  requiredSecrets: [],
  permissions: [],
  supportedCapabilities: [],
  healthStatus: "string" // "healthy" | "degraded" | "offline"
};

module.exports = { BaseManifest };
