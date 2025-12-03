"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BotMessageSquare, Home, LineChart, Settings, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/automations", label: "Automations", icon: Workflow },
  { href: "/inbox", label: "Smart Inbox", icon: BotMessageSquare },
  { href: "/insights", label: "Insights", icon: LineChart },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full min-h-screen w-[260px] flex-col border-r border-white/5 bg-slate-950/70 px-6 py-10 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 text-white">
          <Activity className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/60">Insta</p>
          <p className="font-semibold text-white">Manager Bot</p>
        </div>
      </div>

      <nav className="mt-10 flex flex-1 flex-col gap-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group inline-flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                active
                  ? "bg-white/10 text-white shadow-[0_30px_80px_-40px_rgba(124,58,237,0.8)]"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className={cn("h-4 w-4", active ? "text-brand-100" : "text-white/50")} /> {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-2xl border border-white/5 bg-gradient-to-br from-brand-500/20 via-brand-500/10 to-purple-600/10 p-4 text-sm text-white/70">
        <p className="text-xs uppercase tracking-wide text-white/50">Mission Control</p>
        <p className="mt-2 text-sm font-medium text-white">Automation runbook updated 1h ago</p>
        <p className="mt-2 text-xs text-white/60">All workflows are synced. 3 new AI recipes ready for review.</p>
      </div>
    </aside>
  );
}
