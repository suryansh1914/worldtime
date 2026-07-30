"use client";

import { motion } from "framer-motion";
import { 
  Activity, 
  Cpu, 
  Server, 
  BrainCircuit, 
  Clock, 
  Database,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock Data for Mission Control
const systemMetrics = [
  { name: "Active Agents", value: "42", status: "online", icon: BrainCircuit, trend: "+4" },
  { name: "Queue Size", value: "128", status: "warning", icon: Database, trend: "+12" },
  { name: "System Load", value: "34%", status: "online", icon: Cpu, trend: "-2%" },
  { name: "Uptime", value: "99.99%", status: "online", icon: Clock, trend: "0%" },
];

const recentActivity = [
  { id: 1, agent: "Editor-in-Chief", action: "Approved Story #842", time: "2 min ago", status: "success" },
  { id: 2, agent: "FactCheck Desk", action: "Flagged claim in Story #845", time: "5 min ago", status: "warning" },
  { id: 3, agent: "Tech Desk", action: "Drafting 'Quantum Supremacy'", time: "12 min ago", status: "processing" },
  { id: 4, agent: "Visual Desk", action: "Failed to generate hero image", time: "15 min ago", status: "error" },
];

export default function MissionControlHome() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold tracking-tight text-white"
          >
            Mission Control
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 mt-1"
          >
            System Overview & Real-time AI Agent Metrics
          </motion.p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/20 font-mono">
            STATUS: NOMINAL
          </Badge>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 font-mono">
            v4.4.0
          </Badge>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemMetrics.map((metric, i) => (
          <motion.div
            key={metric.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass-panel border-0 overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-400">{metric.name}</p>
                    <p className="text-3xl font-bold text-white tracking-tight">{metric.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${metric.status === 'warning' ? 'text-amber-400' : 'text-primary'}`}>
                    <metric.icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-xs font-mono">
                  {metric.trend.startsWith('+') ? (
                    <span className="text-emerald-400 flex items-center"><ArrowUpRight className="w-3 h-3 mr-1" /> {metric.trend}</span>
                  ) : metric.trend.startsWith('-') ? (
                    <span className="text-rose-400 flex items-center"><ArrowDownRight className="w-3 h-3 mr-1" /> {metric.trend}</span>
                  ) : (
                    <span className="text-slate-400">{metric.trend}</span>
                  )}
                  <span className="text-slate-500 ml-2">vs last hour</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Log */}
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="glass-panel border-0 h-full">
            <CardHeader>
              <CardTitle className="text-lg text-slate-200 flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                Live Agent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((log) => (
                  <div key={log.id} className="flex items-start gap-4 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="mt-0.5">
                      {log.status === 'success' && <div className="w-2 h-2 rounded-full bg-emerald-400" />}
                      {log.status === 'warning' && <div className="w-2 h-2 rounded-full bg-amber-400" />}
                      {log.status === 'processing' && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                      {log.status === 'error' && <div className="w-2 h-2 rounded-full bg-rose-500" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium text-slate-200">{log.agent}</p>
                      <p className="text-xs text-slate-400">{log.action}</p>
                    </div>
                    <div className="text-xs font-mono text-slate-500">
                      {log.time}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="glass-panel border-0 h-full">
            <CardHeader>
              <CardTitle className="text-lg text-slate-200 flex items-center gap-2">
                <Server className="w-4 h-4 text-primary" />
                Subsystem Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                {[
                  { name: "Event Bus", health: 100 },
                  { name: "Repository DB", health: 100 },
                  { name: "Vector Search", health: 85 },
                  { name: "LLM Router", health: 92 },
                ].map((sys) => (
                  <div key={sys.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">{sys.name}</span>
                      <span className="text-slate-400 font-mono">{sys.health}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${sys.health}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full ${sys.health < 90 ? 'bg-amber-400' : 'bg-primary'}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
    </div>
  );
}
