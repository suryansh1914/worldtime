"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Activity,
  Globe,
  Puzzle,
  Settings2,
  Database,
  TerminalSquare,
  ShieldCheck,
  BrainCircuit,
  MessageSquare,
  History
} from "lucide-react";

const mainNav = [
  { name: "System Overview", href: "/", icon: LayoutDashboard },
  { name: "Agents", href: "/agents", icon: Users },
  { name: "Workflow", href: "/workflow", icon: Activity },
  { name: "Newsroom", href: "/newsroom", icon: Globe },
  { name: "Explainability", href: "/explainability", icon: ShieldCheck },
  { name: "Logs & Debug", href: "/logs", icon: TerminalSquare },
  { name: "Analytics", href: "/analytics", icon: History },
];

const intelligenceNav = [
  { name: "AI Playground", href: "/playground", icon: BrainCircuit },
  { name: "Runtime Inspector", href: "/inspector", icon: TerminalSquare },
  { name: "Prompt Studio", href: "/prompt-studio", icon: MessageSquare },
  { name: "Memory Explorer", href: "/memory-explorer", icon: Database },
  { name: "Model Router", href: "/router", icon: Activity },
];

const configNav = [
  { name: "API Center", href: "/api-center", icon: Settings2 },
  { name: "Plugins & MCP", href: "/plugins", icon: Puzzle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-full flex flex-col border-r border-white/10 bg-slate-950/40 backdrop-blur-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
          <Globe className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight leading-none text-white">WorldTime</h1>
          <p className="text-[10px] text-primary font-mono uppercase tracking-widest mt-1">Mission Control</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-8 custom-scrollbar">
        <div>
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Core Operations</h2>
          <nav className="space-y-1">
            {mainNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-200",
                    isActive
                      ? "bg-primary/20 text-primary font-medium"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-slate-500")} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Intelligence Core</h2>
          <nav className="space-y-1">
            {intelligenceNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-200",
                    isActive
                      ? "bg-primary/20 text-primary font-medium"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-slate-500")} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Configuration</h2>
          <nav className="space-y-1">
            {configNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-200",
                    isActive
                      ? "bg-primary/20 text-primary font-medium"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-slate-500")} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-white/5 border border-white/10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-mono text-slate-300">System Online</span>
        </div>
      </div>
    </div>
  );
}
