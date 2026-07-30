/**
 * Publisher Registry
 * 
 * Manages output formatting plugins (Markdown, HTML, JSON).
 */

class PublisherRegistry {
  constructor() {
    this.publishers = new Map();
  }

  register(format, publisherFn) {
    this.publishers.set(format, publisherFn);
  }

  async publish(format, contentData) {
    const publisher = this.publishers.get(format);
    if (!publisher) throw new Error(`Publisher for format ${format} not found`);
    
    return await publisher(contentData);
  }
}

const MarkdownPublisher = (data) => {
  return `# ${data.title}\n\n${data.body}\n\n*Sources: ${data.sources.join(', ')}*`;
};

const JSONPublisher = (data) => {
  return JSON.stringify(data, null, 2);
};

module.exports = { PublisherRegistry, MarkdownPublisher, JSONPublisher };
