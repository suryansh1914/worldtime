"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Save, History, Play, CheckCircle2 } from "lucide-react";
import Editor from "@monaco-editor/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const VERSIONS = [
  { id: "v1.4", date: "Today 10:45 AM", author: "admin", active: true },
  { id: "v1.3", date: "Yesterday", author: "admin", active: false },
  { id: "v1.2", date: "Jul 25", author: "system", active: false },
  { id: "v1.1", date: "Jul 24", author: "system", active: false },
];

export default function PromptStudio() {
  const [prompt, setPrompt] = useState(`You are the Editor-in-Chief AI of WorldTime News.
Your goal is to evaluate the provided news ideas and assign them to the appropriate domain desks.

Variables:
- Current Time: {{current_time}}
- Editorial Policy: {{policy_guidelines}}

Input Queue:
{{news_queue}}

Respond ONLY with a JSON array containing the assignments.`);

  return (
    <div className="flex flex-col h-full w-full p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <MessageSquare className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Prompt Studio</h1>
            <p className="text-sm text-slate-400">Manage, version, and test Agent System Prompts</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
            <Play className="w-4 h-4 mr-2" /> Test in Playground
          </Button>
          <Button className="bg-primary text-white hover:bg-primary/90">
            <Save className="w-4 h-4 mr-2" /> Save New Version
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Left: Editor */}
        <div className="lg:w-3/4 flex flex-col h-full">
          <Card className="glass-panel border-0 flex-1 flex flex-col">
            <CardHeader className="py-3 px-4 border-b border-white/5 shrink-0 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold text-slate-200">Prompt: Editor-in-Chief Router</CardTitle>
                <p className="text-[10px] text-slate-400 mt-1">Tags: <Badge variant="outline" className="text-[9px] h-4">routing</Badge> <Badge variant="outline" className="text-[9px] h-4">core</Badge></p>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Active: v1.4</Badge>
            </CardHeader>
            <div className="flex-1 overflow-hidden rounded-b-xl">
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
                }}
              />
            </div>
          </Card>
        </div>

        {/* Right: Version History & Variables */}
        <div className="lg:w-1/4 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
          
          {/* Version History */}
          <Card className="glass-panel border-0">
            <CardHeader className="py-3 px-4 border-b border-white/5">
              <CardTitle className="text-sm font-bold text-slate-200 flex items-center">
                <History className="w-4 h-4 mr-2 text-primary" /> Version History
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {VERSIONS.map((v) => (
                  <div key={v.id} className={`p-4 hover:bg-white/5 cursor-pointer transition-colors ${v.active ? 'bg-white/5' : ''}`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold text-white flex items-center">
                        {v.id} {v.active && <CheckCircle2 className="w-3 h-3 ml-2 text-emerald-500" />}
                      </span>
                      <span className="text-xs text-slate-500">{v.date}</span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono">by {v.author}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Extracted Variables */}
          <Card className="glass-panel border-0">
            <CardHeader className="py-3 px-4 border-b border-white/5">
              <CardTitle className="text-sm font-bold text-slate-200">Detected Variables</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 w-full justify-start font-mono text-xs py-1">{"{{current_time}}"}</Badge>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 w-full justify-start font-mono text-xs py-1">{"{{policy_guidelines}}"}</Badge>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 w-full justify-start font-mono text-xs py-1">{"{{news_queue}}"}</Badge>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
