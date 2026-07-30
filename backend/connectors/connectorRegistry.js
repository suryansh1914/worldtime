/**
 * Connector Registry
 * 
 * Universal interface for RSS, NewsAPI, GNews, REST, and custom data sources.
 */

class ConnectorRegistry {
  constructor() {
    this.connectors = new Map();
  }

  register(id, connectorInstance) {
    this.connectors.set(id, connectorInstance);
    console.log(`[Connector] Registered: ${id}`);
  }

  async fetchData(connectorId, params) {
    const connector = this.connectors.get(connectorId);
    if (!connector) throw new Error(`Connector ${connectorId} not found`);
    
    return await connector.fetch(params);
  }
}

class MockRSSConnector {
  async fetch(url) {
    return [{ title: "Mock RSS Headline", link: url }];
  }
}

class MockNewsAPIConnector {
  async fetch(query) {
    return [{ title: `NewsAPI Mock for ${query}`, source: "CNN" }];
  }
}

module.exports = { ConnectorRegistry, MockRSSConnector, MockNewsAPIConnector };
