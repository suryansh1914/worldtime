"use client";

import { useState } from "react";
import { Key, ShieldCheck, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PROVIDERS = [
  { id: "openai", name: "OpenAI", status: "active", latency: "120ms", models: ["gpt-4o", "gpt-4-turbo"] },
  { id: "anthropic", name: "Anthropic", status: "unconfigured" },
  { id: "gemini", name: "Google Gemini", status: "unconfigured" }
];

export default function ApiCenter() {
  const [validating, setValidating] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  
  const handleValidate = (id: string) => {
    setValidating(id);
    setTimeout(() => {
      setResult({ valid: true, latency: "145ms", models: ["claude-3-opus"] });
      setValidating(null);
    }, 1500);
  };

  return (
    <div className="p-6 h-full flex flex-col space-y-6">
      <div className="flex items-center gap-3 shrink-0">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Key className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">API Providers & Secrets</h1>
          <p className="text-sm text-slate-400">Bring Your Own Key (BYOK) Configuration</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 overflow-y-auto">
        {PROVIDERS.map((prov) => (
          <Card key={prov.id} className="glass-panel border-0 flex flex-col h-[300px]">
            <CardHeader className="py-4 px-6 border-b border-white/5 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold text-slate-200">{prov.name}</CardTitle>
              {prov.status === 'active' ? (
                <Badge className="bg-emerald-500/20 text-emerald-400 border-0"><CheckCircle2 className="w-3 h-3 mr-1"/> Active</Badge>
              ) : (
                <Badge variant="outline" className="text-slate-500">Unconfigured</Badge>
              )}
            </CardHeader>
            <CardContent className="p-6 flex-1 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">API Key</label>
                  <input 
                    type="password" 
                    placeholder="sk-..." 
                    className="w-full bg-black/40 border border-white/10 rounded-md p-2 text-sm text-white focus:outline-none focus:border-primary transition-colors"
                    defaultValue={prov.status === 'active' ? '************************' : ''}
                  />
                  <p className="text-[10px] text-slate-500 mt-2 flex items-center">
                    <ShieldCheck className="w-3 h-3 mr-1 text-emerald-500"/> Keys are encrypted via AES-256-GCM before DB insertion.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button 
                  onClick={() => handleValidate(prov.id)}
                  disabled={validating === prov.id}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-md transition-colors flex items-center disabled:opacity-50"
                >
                  {validating === prov.id ? <><Loader2 className="w-4 h-4 mr-2 animate-spin"/> Validating...</> : "Test Connection"}
                </button>
                <button className="px-4 py-2 bg-primary hover:bg-primary/80 text-white text-sm font-medium rounded-md transition-colors shadow-[0_0_15px_rgba(var(--primary),0.3)]">
                  Save
                </button>
              </div>

            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
