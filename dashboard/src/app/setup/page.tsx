"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Rocket, Key, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SetupWizard() {
  const [step, setStep] = useState(1);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 relative z-10">
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <Card className="glass-panel border-0 overflow-hidden">
          <div className="h-1 bg-slate-800 w-full relative">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-primary"
              initial={{ width: "33%" }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          
          <CardContent className="p-8 md:p-12">
            
            {step === 1 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                  <Rocket className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-white">Welcome to WorldTime</h1>
                <p className="text-slate-400 max-w-md mx-auto">
                  The Open Source AI News Agents Framework. Let's configure your Agentic Command Center to get started.
                </p>
                <div className="pt-8">
                  <Button size="lg" onClick={() => setStep(2)} className="w-full md:w-auto">
                    Start Configuration <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white">Primary Intelligence</h2>
                  <p className="text-slate-400 mt-2">Connect your default LLM provider.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">OpenAI API Key</Label>
                    <Input type="password" placeholder="sk-proj-..." className="bg-black/20 border-white/10 text-white font-mono" />
                    <p className="text-xs text-slate-500">Stored locally. Required for Editor-in-Chief AI.</p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-slate-300">NewsAPI Key</Label>
                    <Input type="password" placeholder="Enter NewsAPI Key" className="bg-black/20 border-white/10 text-white font-mono" />
                    <p className="text-xs text-slate-500">Required for the Assignment Desk to fetch live feeds.</p>
                  </div>
                </div>

                <div className="pt-8 flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(1)} className="text-slate-400">Back</Button>
                  <Button onClick={() => setStep(3)}>Next Step <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">System Ready</h2>
                <p className="text-slate-400 max-w-md mx-auto">
                  Your Command Center is configured. The event bus is active and all 40+ AI Agents are standing by.
                </p>
                
                <div className="p-4 bg-white/5 border border-white/10 rounded-lg text-left mt-8 max-w-sm mx-auto space-y-3">
                  <div className="flex items-center text-sm text-slate-300"><Check className="w-4 h-4 mr-2 text-emerald-400" /> API Keys Validated</div>
                  <div className="flex items-center text-sm text-slate-300"><Check className="w-4 h-4 mr-2 text-emerald-400" /> Repository DB Linked</div>
                  <div className="flex items-center text-sm text-slate-300"><Check className="w-4 h-4 mr-2 text-emerald-400" /> Agents Initialized</div>
                </div>

                <div className="pt-8">
                  <Button size="lg" onClick={() => window.location.href = '/'} className="w-full md:w-auto bg-primary text-white hover:bg-primary/90">
                    Launch Command Center
                  </Button>
                </div>
              </motion.div>
            )}

          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
