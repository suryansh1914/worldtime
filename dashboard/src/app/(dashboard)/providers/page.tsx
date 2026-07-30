"use client";

import { Cpu, Activity, AlertOctagon, CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PROVIDERS = [
  { id: "openai", name: "OpenAI", status: "CLOSED", latency: "145ms", rate: "99.8%", cost: "$12.45" },
  { id: "anthropic", name: "Anthropic", status: "HALF-OPEN", latency: "310ms", rate: "84.2%", cost: "$4.10" },
  { id: "ollama", name: "Ollama (Local)", status: "CLOSED", latency: "45ms", rate: "100%", cost: "$0.00" },
  { id: "gemini", name: "Google Gemini", status: "OPEN", latency: "Timeout", rate: "0%", cost: "$0.00" }
];

export default function ProvidersDashboard() {
  return (
    <div className="p-6 h-full flex flex-col space-y-6">
      <div className="flex items-center gap-3 shrink-0">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <Cpu className="w-6 h-6 text-indigo-500" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Provider Runtime & Circuit Breakers</h1>
          <p className="text-sm text-slate-400">Live Health, Routing, and Cost Analytics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 shrink-0">
        <Card className="glass-panel border-0">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Total Est. Cost (24h)</p>
              <h2 className="text-2xl font-bold text-emerald-400 mt-1">$16.55</h2>
            </div>
            <Activity className="w-8 h-8 text-emerald-500 opacity-80" />
          </CardContent>
        </Card>
        <Card className="glass-panel border-0">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Total Tokens Processed</p>
              <h2 className="text-2xl font-bold text-white mt-1">1.4M</h2>
            </div>
            <Cpu className="w-8 h-8 text-indigo-500 opacity-80" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-y-auto">
        {PROVIDERS.map((prov) => (
          <Card key={prov.id} className="glass-panel border-0">
            <CardHeader className="py-4 px-6 border-b border-white/5 flex flex-row items-center justify-between bg-black/20">
              <CardTitle className="text-lg font-bold text-slate-200">{prov.name}</CardTitle>
              {prov.status === 'CLOSED' && <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/20">Healthy</Badge>}
              {prov.status === 'OPEN' && <Badge className="bg-rose-500/20 text-rose-400 border-rose-500/20">Failing</Badge>}
              {prov.status === 'HALF-OPEN' && <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/20">Testing Recovery</Badge>}
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/5">
                  <span className="text-sm text-slate-400">Circuit Breaker State</span>
                  <span className="text-sm font-mono text-white">{prov.status}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-white/5">
                  <span className="text-sm text-slate-400">Avg Latency</span>
                  <span className={`text-sm font-mono ${prov.latency === 'Timeout' ? 'text-rose-400' : 'text-emerald-400'}`}>{prov.latency}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-white/5">
                  <span className="text-sm text-slate-400">Success Rate</span>
                  <span className="text-sm font-mono text-white">{prov.rate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Cost (24h)</span>
                  <span className="text-sm font-mono text-primary">{prov.cost}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
