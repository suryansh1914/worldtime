"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Play, Settings2, Save, TerminalSquare } from "lucide-react";
import Editor from "@monaco-editor/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock Data for Multi-Model Comparison
const MODELS = [
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", color: "border-green-500/50" },
  { id: "claude-3-opus", name: "Claude 3 Opus", provider: "Anthropic", color: "border-orange-500/50" },
  { id: "gemini-1.5-pro", name: "Gemini 1.5 Pro", provider: "Google", color: "border-blue-500/50" },
  { id: "llama3-70b", name: "Llama 3 70B", provider: "Groq", color: "border-purple-500/50" },
];

export default function AIPlayground() {
  const [prompt, setPrompt] = useState("Write a brief analysis on the impact of quantum computing on modern cryptography.");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [results, setResults] = useState<Record<string, any>>({});

  const handleRun = () => {
    setIsGenerating(true);
    setResults({});
    // Simulate network delay for different models
    MODELS.forEach((model, index) => {
      setTimeout(() => {
        setResults(prev => ({
          ...prev,
          [model.id]: {
            content: `[Simulated Output from ${model.name}]\n\nQuantum computing poses a significant threat to modern cryptography, particularly asymmetric algorithms like RSA and ECC. Shor's algorithm, running on a sufficiently powerful quantum computer, could factor large integers exponentially faster than classical computers, rendering current encryption obsolete. The industry is currently transitioning to Post-Quantum Cryptography (PQC) standards...`,
            latency: (1.2 + Math.random() * 2).toFixed(2),
            tokens: Math.floor(150 + Math.random() * 50),
            cost: (Math.random() * 0.01).toFixed(4)
          }
        }));
        if (index === MODELS.length - 1) setIsGenerating(false);
      }, 1000 + (index * 800)); // Staggered responses
    });
  };

  return (
    <div className="flex flex-col h-full w-full p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <BrainCircuit className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">AI Playground</h1>
            <p className="text-sm text-slate-400">Multi-Model LLM Testing & Comparison</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
            <Save className="w-4 h-4 mr-2" /> Save Prompt
          </Button>
          <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
            <Settings2 className="w-4 h-4 mr-2" /> Config
          </Button>
          <Button onClick={handleRun} disabled={isGenerating} className="bg-primary text-white hover:bg-primary/90">
            {isGenerating ? (
              <span className="flex items-center"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" /> Running...</span>
            ) : (
              <span className="flex items-center"><Play className="w-4 h-4 mr-2" /> Run All Models</span>
            )}
          </Button>
        </div>
      </div>

      {/* Main Split View */}
      <div className="flex flex-col xl:flex-row gap-4 flex-1 min-h-0">
        
        {/* Left: Prompt Editor */}
        <div className="xl:w-1/3 flex flex-col gap-4">
          <Card className="glass-panel border-0 flex-1 flex flex-col min-h-[300px]">
            <CardHeader className="py-3 px-4 border-b border-white/5 shrink-0 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                <TerminalSquare className="w-4 h-4 mr-2 text-primary" /> System Prompt
              </CardTitle>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px]">v1.0.4</Badge>
            </CardHeader>
            <div className="flex-1 rounded-b-xl overflow-hidden">
              <Editor
                height="100%"
                defaultLanguage="markdown"
                theme="vs-dark"
                value={prompt}
                onChange={(val) => setPrompt(val || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: "on",
                  padding: { top: 16 },
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
          </Card>
        </div>

        {/* Right: 4-Model Comparison Grid */}
        <div className="xl:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto custom-scrollbar pr-2 pb-4">
          {MODELS.map((model) => (
            <Card key={model.id} className={`glass-panel border-t-2 ${model.color} bg-slate-900/50 flex flex-col h-[400px]`}>
              <CardHeader className="py-3 px-4 border-b border-white/5 shrink-0 bg-black/20">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-sm font-bold text-white">{model.name}</CardTitle>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">{model.provider}</p>
                  </div>
                  {results[model.id] && (
                    <div className="flex gap-2">
                      <Badge variant="outline" className="bg-white/5 text-slate-300 border-white/10 text-[10px] font-mono">
                        {results[model.id].latency}s
                      </Badge>
                      <Badge variant="outline" className="bg-white/5 text-slate-300 border-white/10 text-[10px] font-mono">
                        {results[model.id].tokens} tkns
                      </Badge>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-4 flex-1 overflow-y-auto custom-scrollbar">
                {isGenerating && !results[model.id] ? (
                  <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-3">
                    <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <p className="text-xs animate-pulse">Generating inference...</p>
                  </div>
                ) : results[model.id] ? (
                  <div className="space-y-4">
                    <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                      {results[model.id].content}
                    </div>
                    <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                      <span>Cost Est: ${results[model.id].cost}</span>
                      <button className="text-primary hover:underline">View Trace</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-600 text-sm">
                    Ready for testing.
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </div>
  );
}
