"use client";

import { Plug, Zap, Box, Check, RefreshCw, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const CONNECTORS = [
  { id: "rss", name: "RSS News Ingestor", type: "Data Source", version: "1.0.0", author: "WorldTime Core", status: "Active", calls: "1.2k/day" },
  { id: "mcp_weather", name: "Weather MCP", type: "Tool (MCP)", version: "0.5.1", author: "Community", status: "Active", calls: "450/day" },
  { id: "mcp_github", name: "GitHub Repository MCP", type: "Tool (MCP)", version: "1.2.0", author: "Community", status: "Offline", calls: "0/day" }
];

export default function ConnectorsDashboard() {
  return (
    <div className="p-6 h-full flex flex-col space-y-6">
      <div className="flex items-center gap-3 shrink-0">
        <div className="p-2 bg-pink-500/20 rounded-lg">
          <Plug className="w-6 h-6 text-pink-500" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Connector Marketplace</h1>
          <p className="text-sm text-slate-400">Manage RSS Feeds and Model Context Protocol (MCP) integrations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 overflow-y-auto">
        {CONNECTORS.map((conn) => (
          <Card key={conn.id} className="glass-panel border-0">
            <CardHeader className="py-4 px-6 border-b border-white/5 flex flex-row items-center justify-between bg-black/20">
              <div>
                <CardTitle className="text-lg font-bold text-slate-200">{conn.name}</CardTitle>
                <p className="text-xs text-slate-500 mt-1">v{conn.version} by {conn.author}</p>
              </div>
              <Badge variant="outline" className="bg-white/5">{conn.type}</Badge>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Status</span>
                {conn.status === 'Active' ? 
                  <span className="text-sm text-emerald-400 flex items-center"><Check className="w-3 h-3 mr-1"/> Active</span> :
                  <span className="text-sm text-rose-400 flex items-center"><XCircle className="w-3 h-3 mr-1"/> Offline</span>
                }
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Activity</span>
                <span className="text-sm text-white font-mono">{conn.calls}</span>
              </div>
              
              <div className="pt-4 mt-4 border-t border-white/5">
                <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-white text-sm rounded-md transition-colors flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 mr-2" /> Sync Connector
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
