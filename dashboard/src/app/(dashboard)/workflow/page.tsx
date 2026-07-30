"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, LayoutTemplate, MessageSquare, Play, RefreshCw, AlertTriangle, ShieldCheck, Database, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ACTIVE_WORKFLOWS = [
  {
    id: "wf-18892",
    task: "Quantum Cryptography Threat Analysis",
    status: "running",
    currentStep: "FactCheck",
    progress: 40,
    checkpoints: [
      { name: "PRE_RESEARCH", status: "done" },
      { name: "POST_RESEARCH", status: "done" },
      { name: "PRE_FACTCHECK", status: "active" }
    ],
    qualityScore: 92
  }
];

const BLACKBOARD_STATE = {
  evidence: [
    { source: "Nature.com", data: "Shor's algorithm impact on RSA...", agent: "Tech Researcher" }
  ],
  drafts: {
    "v1": "Quantum computing is rapidly advancing..."
  }
};

const REFLECTION_LOG = [
  { stage: "SelfReview", status: "passed", feedback: "Tone is objective." },
  { stage: "EvidenceReview", status: "failed", feedback: "Missing citation for Shor's algorithm speedup claim." },
  { stage: "Recovery", status: "action", feedback: "Retrying with WebSearch Tool for citations." }
];

export default function WorkflowDashboard() {
  return (
    <div className="flex flex-col h-full w-full p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Autonomous Workflows</h1>
            <p className="text-sm text-slate-400">Live Agent Collaboration & Orchestration</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-3 py-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" /> Live
          </Badge>
        </div>
      </div>

      {/* Top: Active Workflows & Checkpoints */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 shrink-0">
        
        {/* Active Workflow Timeline */}
        <Card className="glass-panel border-0">
          <CardHeader className="py-4 px-6 border-b border-white/5">
            <CardTitle className="text-sm font-bold text-slate-200 flex items-center">
              <RefreshCw className="w-4 h-4 mr-2 text-primary" /> Running Workflows
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {ACTIVE_WORKFLOWS.map((wf) => (
              <div key={wf.id} className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-white">{wf.task}</h3>
                    <p className="text-xs text-slate-400 font-mono mt-1">{wf.id}</p>
                  </div>
                  <Badge className="bg-primary text-white">Step: {wf.currentStep}</Badge>
                </div>
                
                <div className="w-full bg-black/40 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${wf.progress}%` }} />
                </div>
                
                <div className="flex gap-2 pt-2">
                  {wf.checkpoints.map((cp, idx) => (
                    <Badge key={idx} variant="outline" className={`text-[10px] ${cp.status === 'done' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-primary/20 text-primary border-primary/30'}`}>
                      {cp.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quality & Policy Governance */}
        <Card className="glass-panel border-0">
          <CardHeader className="py-4 px-6 border-b border-white/5">
            <CardTitle className="text-sm font-bold text-slate-200 flex items-center">
              <ShieldCheck className="w-4 h-4 mr-2 text-primary" /> Governance & Policy Gates
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 grid grid-cols-2 gap-4">
            <div className="bg-black/20 p-4 rounded-lg border border-white/5">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Live Quality Score</p>
              <div className="text-3xl font-bold text-emerald-400">92<span className="text-sm text-slate-500">/100</span></div>
            </div>
            <div className="bg-black/20 p-4 rounded-lg border border-white/5">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Deterministic Checks</p>
              <div className="text-sm font-medium text-slate-300 space-y-1 mt-2">
                <div className="flex justify-between"><span>Sources</span><span className="text-emerald-400">Pass</span></div>
                <div className="flex justify-between"><span>Plagiarism</span><span className="text-emerald-400">Pass</span></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom: Blackboard & Reflection */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Left: Blackboard Viewer */}
        <div className="lg:w-2/3 flex flex-col h-full">
          <Card className="glass-panel border-0 flex-1 flex flex-col">
            <CardHeader className="py-4 px-6 border-b border-white/5 shrink-0 bg-black/20">
              <CardTitle className="text-sm font-bold text-slate-200 flex items-center">
                <Database className="w-4 h-4 mr-2 text-primary" /> Shared Blackboard State
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex">
              <div className="w-1/2 border-r border-white/5 p-4 overflow-y-auto custom-scrollbar">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center"><FileText className="w-3 h-3 mr-1" /> Evidence Block</h4>
                <div className="space-y-3">
                  {BLACKBOARD_STATE.evidence.map((ev, i) => (
                    <div key={i} className="bg-white/5 p-3 rounded border border-white/10 text-sm">
                      <span className="text-primary font-mono text-[10px] block mb-1">Added by: {ev.agent}</span>
                      <span className="text-emerald-400 font-mono text-[10px] block mb-1">Source: {ev.source}</span>
                      <p className="text-slate-300 mt-2 text-xs">{ev.data}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-1/2 p-4 overflow-y-auto custom-scrollbar">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center"><MessageSquare className="w-3 h-3 mr-1" /> Current Drafts</h4>
                <div className="bg-white/5 p-3 rounded border border-white/10 text-sm">
                  <span className="text-primary font-mono text-[10px] block mb-2">Version: v1</span>
                  <p className="text-slate-300 text-xs italic">"{BLACKBOARD_STATE.drafts.v1}"</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Reflection & Recovery Engine */}
        <div className="lg:w-1/3 flex flex-col h-full">
          <Card className="glass-panel border-0 flex-1 flex flex-col">
            <CardHeader className="py-4 px-6 border-b border-white/5 shrink-0 bg-black/20">
              <CardTitle className="text-sm font-bold text-slate-200 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-primary" /> Multi-Stage Reflection
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 flex-1 overflow-y-auto custom-scrollbar bg-slate-950/50">
              <div className="relative border-l border-white/10 ml-2 space-y-6">
                {REFLECTION_LOG.map((log, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative pl-6"
                  >
                    <div className={`absolute -left-1.5 top-1 w-3 h-3 rounded-full border-2 border-slate-950 
                      ${log.status === 'passed' ? 'bg-emerald-500' : log.status === 'action' ? 'bg-blue-500' : 'bg-rose-500'}`} />
                    <h4 className="text-sm font-bold text-slate-200">{log.stage}</h4>
                    <p className={`text-xs mt-1 font-mono ${log.status === 'passed' ? 'text-slate-400' : log.status === 'action' ? 'text-blue-400' : 'text-rose-400'}`}>
                      {log.feedback}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
