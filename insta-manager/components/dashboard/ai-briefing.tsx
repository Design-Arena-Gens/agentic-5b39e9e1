"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const baseConversation = [
  {
    id: "assistant-1",
    role: "assistant" as const,
    message: "Drafting a launch cadence for Aurora Runner. Anything specific to prioritize today?"
  },
  {
    id: "user-1",
    role: "user" as const,
    message: "Focus on creators who drove saves last drop and prep a hype reel." 
  },
  {
    id: "assistant-2",
    role: "assistant" as const,
    message:
      "Got it. I shortlisted 8 creators with 20%+ save rates, queued outreach scripts, and choreographed reel beats synced to trending audio."
  }
];

export function AiBriefing() {
  const [messages, setMessages] = useState(baseConversation);
  const [draft, setDraft] = useState("");

  const suggestions = useMemo(
    () => [
      "Ask for creator lookalike expansion",
      "Review paid retargeting audiences",
      "Spin up UGC remix automation"
    ],
    []
  );

  function sendMessage() {
    if (!draft.trim()) return;
    const userMessage = { id: `user-${Date.now()}`, role: "user" as const, message: draft.trim() };
    const assistantMessage = {
      id: `assistant-${Date.now()}`,
      role: "assistant" as const,
      message:
        "Working on it. Spinning up a playbook that cross-references audience clusters and surfaces the next best action."
    };
    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setDraft("");
  }

  return (
    <Card className="border-white/5 bg-gradient-to-br from-brand-600/30 via-slate-900 to-slate-950 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <CardTitle className="flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-white/70">
            <MessageCircle className="h-5 w-5 text-brand-100" />
            Daily Briefing
          </CardTitle>
          <CardDescription className="mt-2 text-white/65">
            Your AI manager summarizes momentum and clears blockers.
          </CardDescription>
        </div>
        <Button onClick={sendMessage} className="shrink-0 bg-white/10 text-white hover:bg-white/20">
          Deploy Action
        </Button>
      </div>

      <div className="mt-6 space-y-4">
        {messages.map((entry) => (
          <div key={entry.id} className="flex flex-col gap-1">
            <span className={`text-xs uppercase tracking-[0.3em] ${entry.role === "assistant" ? "text-brand-100" : "text-white/50"}`}>
              {entry.role === "assistant" ? "Orbit" : "You"}
            </span>
            <p className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm leading-relaxed text-white/80">
              {entry.message}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setDraft(suggestion)}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type a directive for the bot"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            onClick={sendMessage}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/40 transition hover:scale-105"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Card>
  );
}
