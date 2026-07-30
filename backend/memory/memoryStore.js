/**
 * Memory Interface - Pluggable Memory Backend
 * 
 * Future-proof abstraction for JSON, SQLite, ChromaDB, etc.
 */

class MemoryStore {
  constructor(adapter) {
    this.adapter = adapter; // The actual storage engine
  }

  async storeDocument(docId, content, metadata = {}) {
    return await this.adapter.store(docId, content, metadata);
  }

  async retrieveContext(query, topK = 3) {
    return await this.adapter.retrieve(query, topK);
  }

  async storeExecutionTrace(traceId, traceData) {
    return await this.adapter.storeTrace(traceId, traceData);
  }
}

// Default In-Memory / JSON Adapter for now
class JSONMemoryAdapter {
  constructor() {
    this.documents = new Map();
    this.traces = new Map();
  }
  
  async store(docId, content, metadata) {
    this.documents.set(docId, { content, metadata, timestamp: Date.now() });
    return true;
  }

  async retrieve(query, topK) {
    // Basic mock keyword search instead of real embeddings
    const results = [];
    for (const [id, doc] of this.documents.entries()) {
      if (doc.content.toLowerCase().includes(query.toLowerCase())) {
        results.push({ id, ...doc, score: 0.8 });
      }
    }
    return results.slice(0, topK);
  }

  async storeTrace(traceId, data) {
    this.traces.set(traceId, data);
    return true;
  }
}

module.exports = { MemoryStore, JSONMemoryAdapter };
