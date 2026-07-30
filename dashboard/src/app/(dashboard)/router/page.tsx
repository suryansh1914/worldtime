"use client";

import { motion } from "framer-motion";
import { Activity, Plus, Settings2, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

const ROUTING_RULES = [
  { id: 1, condition: "Task Category == 'Reasoning'", action: "Route to Claude 3 Opus", enabled: true, priority: 1 },
  { id: 2, condition: "Context Length > 100k", action: "Route to Gemini 1.5 Pro", enabled: true, priority: 2 },
  { id: 3, condition: "Cost Constraint == 'Low'", action: "Route to Groq (Llama 3 70B)", enabled: true, priority: 3 },
  { id: 4, condition: "Task Category == 'Creative'", action: "Route to GPT-4o", enabled: false, priority: 4 },
];

export default function ModelRouter() {
  return (
    <div className="flex flex-col h-full w-full p-6 space-y-6">
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Model Router Engine</h1>
            <p className="text-sm text-slate-400">Dynamic Task-to-Model Routing Rules</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button className="bg-primary text-white hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" /> Add Routing Rule
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Left: Active Rules */}
        <div className="lg:w-2/3 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-2">
          <Card className="glass-panel border-0">
            <CardHeader className="py-4 px-6 border-b border-white/5">
              <CardTitle className="text-sm font-bold text-slate-200">Execution Priority List</CardTitle>
              <CardDescription className="text-slate-400">Rules are evaluated from top to bottom. The first matching rule applies.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {ROUTING_RULES.map((rule) => (
                  <motion.div 
                    key={rule.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: rule.id * 0.1 }}
                    className={`flex items-center justify-between p-4 ${rule.enabled ? 'hover:bg-white/5' : 'opacity-50'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-xs text-slate-400 font-mono">
                        {rule.priority}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">IF</span>
                          <span className="text-sm font-bold text-white">{rule.condition}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">THEN</span>
                          <span className="text-sm text-slate-300">{rule.action}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <Switch checked={rule.enabled} />
                      <button className="text-slate-500 hover:text-rose-400"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Fallback Configuration */}
        <div className="lg:w-1/3 flex flex-col gap-4">
          <Card className="glass-panel border-0">
            <CardHeader className="py-4 px-6 border-b border-white/5">
              <CardTitle className="text-sm font-bold text-slate-200">Fallback Configuration</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Default Model</p>
                <div className="p-3 bg-white/5 rounded-md border border-white/10 flex justify-between items-center">
                  <span className="text-sm font-bold text-white">GPT-4o</span>
                  <Badge variant="outline" className="border-white/10 text-slate-300">OpenAI</Badge>
                </div>
                <p className="text-[10px] text-slate-500 mt-2">Used if no routing rules match the task profile.</p>
              </div>

              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Failover Strategy</p>
                <div className="p-3 bg-white/5 rounded-md border border-white/10 flex justify-between items-center">
                  <span className="text-sm font-bold text-white">Next Available Provider</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-2">If the primary routed model fails (e.g., API outage), automatically retry with the next configured provider.</p>
              </div>
              
              <div className="pt-4 border-t border-white/5">
                <Button variant="outline" className="w-full border-white/10 bg-white/5 text-white">
                  <Settings2 className="w-4 h-4 mr-2" /> Global Router Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
