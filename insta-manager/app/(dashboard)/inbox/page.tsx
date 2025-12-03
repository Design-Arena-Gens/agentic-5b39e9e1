import Image from "next/image";
import { dmInbox } from "@/lib/data";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BotMessageSquare, Filter, Reply, Sparkles } from "lucide-react";

const responseSnippets = [
  "Warm invite to collab day",
  "Request high-res assets",
  "Send product seeding brief"
];

export default function InboxPage() {
  return (
    <div className="grid gap-8 p-10 xl:grid-cols-[320px_1fr]">
      <Card className="h-fit border-white/5 bg-white/10 p-5">
        <CardTitle className="flex items-center justify-between">
          <span className="text-sm uppercase tracking-[0.4em] text-white/60">Threads</span>
          <Badge className="bg-emerald-500/15 text-emerald-200">82% auto</Badge>
        </CardTitle>
        <CardDescription className="mt-3 text-sm text-white/60">
          Orbit auto-classifies incoming DMs and flags only the ones that need a human touch.
        </CardDescription>
        <div className="mt-5 flex flex-col gap-3">
          {dmInbox.map((thread) => (
            <button
              key={thread.id}
              className={`flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-left transition hover:border-brand-500/40 ${
                thread.unread ? "shadow-[0_20px_60px_-30px_rgba(124,58,237,0.5)]" : ""
              }`}
            >
              <div className="relative h-12 w-12 overflow-hidden rounded-full">
                <Image src={thread.avatar} alt={thread.user} fill sizes="48px" className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white/90">{thread.user}</p>
                <p className="mt-1 line-clamp-2 text-xs text-white/60">{thread.lastMessage}</p>
              </div>
              {thread.unread && <span className="h-2 w-2 rounded-full bg-brand-400"></span>}
            </button>
          ))}
        </div>
      </Card>

      <Card className="border-white/5 bg-slate-900/70 p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle className="text-lg text-white">Luna Studio</CardTitle>
            <CardDescription className="mt-1 text-sm text-white/60">Active negotiations · Creator tier: Macro</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button className="bg-white/10 text-white hover:bg-white/20">
              <Filter className="mr-2 h-4 w-4" />
              Sort intents
            </Button>
            <Button className="bg-brand-500/20 text-brand-100 hover:bg-brand-500/30">
              <Sparkles className="mr-2 h-4 w-4" />
              Summarize
            </Button>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.35em] text-brand-100">Orbit</p>
            <p className="mt-2 text-sm text-white/70">
              Luna is greenlit for Priority Creator tier. Recommend offering Aurora Runner bundle + 2 custom colorways
              in exchange for a 60s reel & 3 story frames. I drafted a reply ready for send.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Latest Messages</p>
            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/40">Luna · 9:20 AM</p>
                <p className="mt-1 text-sm text-white/80">We can shoot the product reel on Tuesday, fits your launch timeline!</p>
              </div>
              <div className="rounded-2xl border border-brand-500/20 bg-brand-500/10 p-4">
                <p className="text-xs text-brand-100">Orbit Draft</p>
                <p className="mt-1 text-sm text-white/85">
                  Amazing! Let&apos;s lock Tuesday. Sending you two colorways + product rundown today. Can you drop a teaser
                  story on Monday tagging @aurora.run and the #runwithaurora community tag?
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Suggested Replies</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {responseSnippets.map((snippet) => (
                <button key={snippet} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/60">
                  {snippet}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/80 p-4">
              <textarea
                placeholder="Type to edit the AI draft before sending"
                className="min-h-[120px] flex-1 resize-none bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                defaultValue={`Love that. Tuesday works perfectly on our schedule. We'll courier both colorways + spec sheet tomorrow. Happy to cover studio costs—just send the invoice. Let's also grab 3x story frames teasing the drop (tag @aurora.run + #runwithaurora).`}
              />
              <Button className="mt-1 h-fit bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                <Reply className="mr-2 h-4 w-4" />
                Send
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
