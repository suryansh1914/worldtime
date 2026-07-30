"use client";

import { motion } from "framer-motion";
import { Users, Power, RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const agents = [
  { id: "eic-01", name: "Editor-in-Chief AI", role: "Leadership", status: "idle", queue: 0, success: "100%", memory: "124 MB" },
  { id: "tech-01", name: "Tech Correspondent AI", role: "Domain Desk", status: "active", queue: 3, success: "98.2%", memory: "512 MB" },
  { id: "sci-01", name: "Science Desk AI", role: "Domain Desk", status: "idle", queue: 0, success: "99.1%", memory: "256 MB" },
  { id: "fact-01", name: "Fact Checker AI", role: "Shared Desk", status: "active", queue: 12, success: "95.5%", memory: "1024 MB" },
  { id: "seo-01", name: "SEO Optimizer AI", role: "Shared Desk", status: "error", queue: 2, success: "88.0%", memory: "OOM Error" },
  { id: "vis-01", name: "Visual Editor AI", role: "Shared Desk", status: "idle", queue: 0, success: "97.4%", memory: "800 MB" },
];

export default function AgentsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold tracking-tight text-white flex items-center gap-3"
          >
            <Users className="w-8 h-8 text-primary" />
            AI Agents Fleet
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 mt-2 max-w-2xl"
          >
            Monitor and manage all 40+ specialized AI agents within the newsroom ecosystem.
          </motion.p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
             <RefreshCw className="w-4 h-4 mr-2" /> Refresh State
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {agents.map((agent, i) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className={`glass-panel border-0 overflow-hidden relative ${agent.status === 'error' ? 'ring-1 ring-rose-500/50' : ''}`}>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg text-white">{agent.name}</CardTitle>
                    <p className="text-xs text-primary font-mono mt-1">{agent.id} • {agent.role}</p>
                  </div>
                  <div>
                    {agent.status === 'active' && <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30 animate-pulse">Active</Badge>}
                    {agent.status === 'idle' && <Badge variant="outline" className="bg-slate-500/20 text-slate-300 border-slate-500/30">Idle</Badge>}
                    {agent.status === 'error' && <Badge variant="outline" className="bg-rose-500/20 text-rose-400 border-rose-500/30">Error</Badge>}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="grid grid-cols-2 gap-4 mb-4">
                   <div className="space-y-1">
                     <p className="text-[10px] uppercase tracking-wider text-slate-500">Queue</p>
                     <p className="text-xl font-bold text-slate-200">{agent.queue}</p>
                   </div>
                   <div className="space-y-1">
                     <p className="text-[10px] uppercase tracking-wider text-slate-500">Success Rate</p>
                     <p className="text-xl font-bold text-slate-200">{agent.success}</p>
                   </div>
                   <div className="space-y-1">
                     <p className="text-[10px] uppercase tracking-wider text-slate-500">Memory Load</p>
                     <p className={`text-sm font-mono ${agent.status === 'error' ? 'text-rose-400' : 'text-slate-300'}`}>{agent.memory}</p>
                   </div>
                </div>
                
                <div className="flex gap-2 mt-4 pt-4 border-t border-white/5">
                  <Button variant="secondary" size="sm" className="w-full bg-white/5 hover:bg-white/10 text-white">
                    <RefreshCw className="w-3 h-3 mr-2" /> Restart
                  </Button>
                  <Button variant="secondary" size="sm" className="w-full bg-white/5 hover:bg-white/10 text-white">
                    <Power className="w-3 h-3 mr-2 text-rose-400" /> Kill
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
    </div>
  );
}
