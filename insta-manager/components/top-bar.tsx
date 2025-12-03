"use client";

import { Bell, ChevronDown, Search, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function TopBar() {
  const [query, setQuery] = useState("");

  return (
    <header className="flex items-center justify-between gap-6 border-b border-white/5 bg-slate-950/40 px-10 py-6 backdrop-blur-xl">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative hidden w-full max-w-xl items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/70 shadow-inner shadow-black/20 sm:flex">
          <Search className="h-4 w-4" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search creators, posts, automations…"
            className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <kbd className="hidden rounded-md bg-white/10 px-2 py-1 text-[11px] uppercase tracking-[0.25em] text-white/40 lg:inline-flex">
            ⌘K
          </kbd>
        </div>
        <Button className="gap-2 bg-white/10 text-sm font-medium text-white hover:bg-white/20">
          <Sparkles className="h-4 w-4" />
          Generate Playbook
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative rounded-full border border-white/10 bg-white/5 p-3 text-white/60 transition hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500"></span>
          </span>
        </button>
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
          <Image
            src="https://i.pravatar.cc/64?img=47"
            alt="Brand manager avatar"
            width={32}
            height={32}
            className="rounded-full"
          />
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-medium text-white">Amelia Rivers</span>
            <span className="text-xs text-white/50">Head of Community</span>
          </div>
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}
