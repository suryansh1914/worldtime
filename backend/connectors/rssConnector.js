/**
 * RSS Connector
 * 
 * Ingests RSS feeds efficiently using ETag and Last-Modified caching.
 */

const Parser = require('rss-parser');

class RSSConnector {
  constructor() {
    this.parser = new Parser();
    // In production, this would be a DB table
    this.feedMetadata = new Map(); // url -> { etag, lastModified, lastFetch, failureCount }
  }

  async fetchFeed(url) {
    console.log(`[RSS Connector] Fetching feed: ${url}`);
    const metadata = this.feedMetadata.get(url) || { failureCount: 0 };
    
    try {
      const headers = {};
      if (metadata.etag) headers['If-None-Match'] = metadata.etag;
      if (metadata.lastModified) headers['If-Modified-Since'] = metadata.lastModified;

      const response = await fetch(url, { headers });
      
      if (response.status === 304) {
        console.log(`[RSS Connector] Feed not modified (304)`);
        metadata.lastFetch = Date.now();
        this.feedMetadata.set(url, metadata);
        return []; // No new items
      }

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const xml = await response.text();
      const feed = await this.parser.parseString(xml);
      
      // Update metadata
      metadata.etag = response.headers.get('etag');
      metadata.lastModified = response.headers.get('last-modified');
      metadata.lastFetch = Date.now();
      metadata.failureCount = 0;
      this.feedMetadata.set(url, metadata);

      return feed.items.map(item => ({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        content: item.contentSnippet || item.content
      }));

    } catch (error) {
      metadata.failureCount += 1;
      this.feedMetadata.set(url, metadata);
      console.error(`[RSS Connector] Failed to fetch feed: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new RSSConnector();
