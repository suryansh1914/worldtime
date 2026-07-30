"use client";

import { motion } from "framer-motion";
import { TerminalSquare, PlayCircle, Clock, Search, ChevronRight, CheckCircle2, Server } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

// Mock Trace Data
const TRACES = [
  {
    id: "trace-994821",
    task: "Draft Analysis: Quantum Computing in Banking",
    agent: "Tech Correspondent AI",
    status: "completed",
    time: "2 mins ago",
    duration: "4.2s",
    steps: [
      { name: "Planner", status: "success", time: "12ms", detail: "Parsed task into 3 steps." },
      { name: "Memory Retrieval", status: "success", time: "145ms", detail: "Found 4 relevant documents." },
      { name: "Tool Selection", status: "success", time: "5ms", detail: "Selected WebSearch tool." },
      { name: "LLM (GPT-4o)", status: "success", time: "3.1s", detail: "Generated 450 tokens." },
      { name: "Reflection", status: "success", time: "850ms", detail: "Self-correction: Added citation." },
      { name: "Validation", status: "success", time: "10ms", detail: "Passed policy check." },
    ]
  },
  {
    id: "trace-994820",
    task: "Fact Check: Election Claims in Article 84",
    agent: "Fact Checker AI",
    status: "failed",
    time: "15 mins ago",
    duration: "2.1s",
    steps: [
      { name: "Planner", status: "success", time: "15ms", detail: "Parsed task." },
      { name: "Memory Retrieval", status: "success", time: "120ms", detail: "Found 0 context docs." },
      { name: "Tool Selection", status: "success", time: "4ms", detail: "Selected WebSearch tool." },
      { name: "LLM (Claude 3)", status: "error", time: "1.9s", detail: "API Timeout Exception." }
    ]
  }
];

export default function RuntimeInspector() {
  const activeTrace = TRACES[0];

  return (
    <div className="flex flex-col h-full w-full p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <TerminalSquare className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Runtime Inspector</h1>
            <p className="text-sm text-slate-400">Execution Traces and Agent Logs</p>
          </div>
        </div>
        
        <div className="w-72">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input type="text" placeholder="Search Trace ID..." className="pl-9 bg-black/20 border-white/10 text-white" />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Left: Trace List */}
        <div className="lg:w-1/3 flex flex-col gap-3 overflow-y-auto custom-scrollbar pr-2">
          {TRACES.map((trace) => (
            <Card key={trace.id} className={`glass-panel border-0 cursor-pointer transition-colors ${trace.id === activeTrace.id ? 'bg-white/10 ring-1 ring-primary/50' : 'hover:bg-white/5'}`}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="bg-black/30 border-white/10 font-mono text-[10px] text-slate-300">
                    {trace.id}
                  </Badge>
                  {trace.status === 'completed' ? (
                    <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/20 text-emerald-400">Success</Badge>
                  ) : (
                    <Badge variant="outline" className="bg-rose-500/10 border-rose-500/20 text-rose-400">Failed</Badge>
                  )}
                </div>
                <h3 className="text-sm font-medium text-white mb-1 line-clamp-1">{trace.task}</h3>
                <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                  <span className="flex items-center"><Server className="w-3 h-3 mr-1" /> {trace.agent}</span>
                  <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {trace.time}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Right: Trace Detail View */}
        <div className="lg:w-2/3 flex flex-col h-full">
          <Card className="glass-panel border-0 flex-1 flex flex-col">
            <CardHeader className="py-4 px-6 border-b border-white/5 shrink-0 bg-black/20">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg font-bold text-white">{activeTrace.task}</CardTitle>
                  <p className="text-sm text-primary font-mono mt-1">{activeTrace.id} • {activeTrace.agent}</p>
                </div>
                <div className="flex gap-4 text-sm text-slate-400 font-mono">
                  <span className="flex items-center"><Clock className="w-4 h-4 mr-1 text-slate-500" /> {activeTrace.duration}</span>
                  <span className="flex items-center"><PlayCircle className="w-4 h-4 mr-1 text-slate-500" /> {activeTrace.steps.length} steps</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-y-auto custom-scrollbar bg-slate-950/50">
              <div className="p-6">
                <div className="relative border-l border-white/10 ml-3 space-y-6">
                  {activeTrace.steps.map((step, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative pl-6"
                    >
                      <div className={`absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-slate-950 ${step.status === 'success' ? 'bg-primary' : 'bg-rose-500'}`} />
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-slate-200">{step.name}</h4>
                        <span className="text-xs font-mono text-slate-500">{step.time}</span>
                      </div>
                      <div className="p-3 mt-2 rounded-md bg-white/5 border border-white/5 text-sm text-slate-300 font-mono">
                        {step.status === 'error' ? (
                          <span className="text-rose-400">{step.detail}</span>
                        ) : (
                          step.detail
                        )}
                      </div>
                    </motion.div>
                  ))}
                  
                  {activeTrace.status === 'completed' && (
                     <div className="relative pl-6 pt-2">
                       <CheckCircle2 className="absolute -left-2 top-2.5 w-4 h-4 text-emerald-500 bg-slate-950 rounded-full" />
                       <h4 className="text-sm font-bold text-emerald-400 mt-2">Execution Completed</h4>
                     </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
