// worldtime/knowledge/graphStore.js
const fs = require('fs');
const path = require('path');

/**
 * Knowledge Graph Store (Directive 2)
 * Stores entities and their relationships to build context over time.
 */
const GRAPH_FILE = path.join(__dirname, 'graph.json');

if (!fs.existsSync(GRAPH_FILE)) {
    fs.writeFileSync(GRAPH_FILE, JSON.stringify({ nodes: [], edges: [] }, null, 2));
}

function loadGraph() {
    try {
        return JSON.parse(fs.readFileSync(GRAPH_FILE, 'utf8'));
    } catch (e) {
        return { nodes: [], edges: [] };
    }
}

function saveGraph(graph) {
    fs.writeFileSync(GRAPH_FILE, JSON.stringify(graph, null, 2));
}

function addEntityNode(id, type, name) {
    const graph = loadGraph();
    const exists = graph.nodes.find(n => n.id === id);
    if (!exists) {
        graph.nodes.push({ id, type, name, addedAt: new Date().toISOString(), references: 1 });
    } else {
        exists.references = (exists.references || 1) + 1;
        exists.lastSeen = new Date().toISOString();
    }
    saveGraph(graph);
}

function addEdge(sourceId, targetId, relationshipType) {
    const graph = loadGraph();
    const exists = graph.edges.find(e => e.source === sourceId && e.target === targetId);
    if (!exists) {
        graph.edges.push({ source: sourceId, target: targetId, relationship: relationshipType, weight: 1 });
    } else {
        exists.weight = (exists.weight || 1) + 1;
    }
    saveGraph(graph);
}

function getRelatedEntities(entityId) {
    const graph = loadGraph();
    return graph.edges
        .filter(e => e.source === entityId || e.target === entityId)
        .map(e => (e.source === entityId ? e.target : e.source));
}

module.exports = { loadGraph, addEntityNode, addEdge, getRelatedEntities };
