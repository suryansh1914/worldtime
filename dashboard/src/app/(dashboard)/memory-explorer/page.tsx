"use client";

import { motion } from "framer-motion";
import { Database, Search, FileText, LayoutGrid, Activity, MoreVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const STATS = [
  { name: "Total Vectors", value: "24,591", icon: Database },
  { name: "Documents", value: "842", icon: FileText },
  { name: "Total Chunks", value: "6,124", icon: LayoutGrid },
  { name: "Avg Retrieval Latency", value: "12ms", icon: Activity },
];

const DOCUMENTS = [
  { id: "doc-114", title: "Quantum Computing Algorithms Review", source: "Science Desk", chunks: 14, date: "10 mins ago" },
  { id: "doc-113", title: "Global Election Results 2026", source: "World Desk", chunks: 42, date: "1 hour ago" },
  { id: "doc-112", title: "Federal Reserve Rate Hikes Q3", source: "Business Desk", chunks: 8, date: "3 hours ago" },
  { id: "doc-111", title: "Apple Vision Pro 3 Specs Leaked", source: "Tech Desk", chunks: 21, date: "5 hours ago" },
];

export default function MemoryExplorer() {
  return (
    <div className="flex flex-col h-full w-full p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Database className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Memory Explorer</h1>
            <p className="text-sm text-slate-400">Knowledge Base & Vector Store Management</p>
          </div>
        </div>
        
        <div className="w-80">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input type="text" placeholder="Semantic Search across knowledge base..." className="pl-9 bg-black/20 border-white/10 text-white" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass-panel border-0">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{stat.name}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className="p-3 bg-white/5 rounded-full">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Left: Document List */}
        <Card className="glass-panel border-0 lg:w-2/3 flex flex-col h-full">
          <CardHeader className="py-4 px-6 border-b border-white/5 shrink-0">
            <CardTitle className="text-sm font-bold text-slate-200">Ingested Documents</CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-y-auto custom-scrollbar">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-black/20 border-b border-white/5 sticky top-0">
                <tr>
                  <th className="px-6 py-3">Document Title</th>
                  <th className="px-6 py-3">Source Desk</th>
                  <th className="px-6 py-3">Chunks</th>
                  <th className="px-6 py-3">Ingested</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {DOCUMENTS.map((doc, i) => (
                  <tr key={doc.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span className="font-medium text-slate-200">{doc.title}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono mt-1 block">{doc.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">{doc.source}</Badge>
                    </td>
                    <td className="px-6 py-4 text-slate-400 font-mono">{doc.chunks}</td>
                    <td className="px-6 py-4 text-slate-500">{doc.date}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-white"><MoreVertical className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Right: Embedded Search Preview / Memory State */}
        <Card className="glass-panel border-0 lg:w-1/3 flex flex-col h-full bg-slate-950/50">
          <CardHeader className="py-4 px-6 border-b border-white/5 shrink-0">
            <CardTitle className="text-sm font-bold text-slate-200">Vector Store Status</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Engine</p>
                <div className="p-3 bg-white/5 rounded-md border border-white/10 flex items-center justify-between">
                  <span className="text-sm font-bold text-white">ChromaDB (Local)</span>
                  <Badge className="bg-emerald-500 text-white">Active</Badge>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Embedding Model</p>
                <div className="p-3 bg-white/5 rounded-md border border-white/10">
                  <span className="text-sm font-mono text-slate-300">text-embedding-3-small</span>
                  <p className="text-[10px] text-slate-500 mt-1">Dimensions: 1536</p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <h4 className="text-sm font-bold text-primary mb-1">Memory Abstraction Enabled</h4>
                <p className="text-xs text-primary/80 leading-relaxed">
                  The Vector Store is fully decoupled. You can switch to Pinecone, Weaviate, or Qdrant without changing agent logic.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
