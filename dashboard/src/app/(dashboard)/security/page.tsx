"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, Key, Users, Activity, Eye, AlertTriangle, Fingerprint } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const AUDIT_LOGS = [
  { action: "POST /api/v1/workflows/start", actor: "Admin (admin@local)", ip: "192.168.1.100", status: 200, time: "2 mins ago", risk: "low" },
  { action: "PUT /api/v1/providers/openai", actor: "Admin (admin@local)", ip: "192.168.1.100", status: 200, time: "1 hour ago", risk: "medium" },
  { action: "DELETE /api/v1/agents/researcher", actor: "Editor (editor@local)", ip: "10.0.0.5", status: 403, time: "3 hours ago", risk: "high", reason: "Permission Denied" }
];

export default function SecurityDashboard() {
  return (
    <div className="flex flex-col h-full w-full p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-rose-500/20 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Security & Compliance</h1>
            <p className="text-sm text-slate-400">Identity, Access Management, and Audit Logs</p>
          </div>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
        <Card className="glass-panel border-0">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Active Sessions</p>
              <h2 className="text-2xl font-bold text-white mt-1">12</h2>
            </div>
            <Fingerprint className="w-8 h-8 text-emerald-500 opacity-80" />
          </CardContent>
        </Card>
        <Card className="glass-panel border-0">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Registered Users</p>
              <h2 className="text-2xl font-bold text-white mt-1">5</h2>
            </div>
            <Users className="w-8 h-8 text-blue-500 opacity-80" />
          </CardContent>
        </Card>
        <Card className="glass-panel border-0">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Failed Logins (24h)</p>
              <h2 className="text-2xl font-bold text-rose-500 mt-1">3</h2>
            </div>
            <ShieldAlert className="w-8 h-8 text-rose-500 opacity-80" />
          </CardContent>
        </Card>
        <Card className="glass-panel border-0">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">API Keys Health</p>
              <h2 className="text-2xl font-bold text-emerald-500 mt-1">100%</h2>
            </div>
            <Key className="w-8 h-8 text-emerald-500 opacity-80" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        
        {/* Left: Security Events & Access Control */}
        <div className="lg:col-span-1 space-y-6 flex flex-col h-full">
          <Card className="glass-panel border-0 flex-1 flex flex-col">
            <CardHeader className="py-4 px-6 border-b border-white/5 shrink-0 bg-black/20">
              <CardTitle className="text-sm font-bold text-slate-200 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-rose-500" /> Security Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg">
                <h4 className="text-sm font-bold text-rose-400">Multiple Failed Logins Detected</h4>
                <p className="text-xs text-slate-300 mt-1">IP 10.0.0.5 attempted to login 5 times in the last 10 minutes. IP has been temporarily blocked.</p>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-lg">
                <h4 className="text-sm font-bold text-amber-400">Stale API Key Warning</h4>
                <p className="text-xs text-slate-300 mt-1">NewsAPI key has not been rotated in 90 days.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Audit Timeline */}
        <div className="lg:col-span-2 flex flex-col h-full">
          <Card className="glass-panel border-0 flex-1 flex flex-col">
            <CardHeader className="py-4 px-6 border-b border-white/5 shrink-0 bg-black/20">
              <CardTitle className="text-sm font-bold text-slate-200 flex items-center justify-between">
                <div className="flex items-center"><Activity className="w-4 h-4 mr-2 text-primary" /> Audit Log Explorer</div>
                <Badge variant="outline" className="text-xs border-white/10">Live</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 overflow-y-auto custom-scrollbar bg-slate-950/50 flex-1">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-black/40 border-b border-white/5 sticky top-0">
                  <tr>
                    <th className="px-6 py-3">Timestamp</th>
                    <th className="px-6 py-3">Actor & IP</th>
                    <th className="px-6 py-3">Action</th>
                    <th className="px-6 py-3">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {AUDIT_LOGS.map((log, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">{log.time}</td>
                      <td className="px-6 py-4">
                        <div className="text-slate-200">{log.actor}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{log.ip}</div>
                      </td>
                      <td className="px-6 py-4 font-mono text-primary text-xs">{log.action}</td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={`text-xs ${
                          log.status === 200 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                          'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        }`}>
                          {log.status} {log.reason && `- ${log.reason}`}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
