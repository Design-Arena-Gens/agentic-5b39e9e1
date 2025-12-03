import Image from "next/image";
import { CalendarClock, PlayCircle } from "lucide-react";
import { scheduledPosts } from "@/lib/data";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function formatDay(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit"
  });
}

export function ScheduleBoard() {
  return (
    <Card className="col-span-2 border-white/5 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#3b0764]">
      <div className="flex items-center justify-between">
        <div>
          <CardTitle className="text-lg uppercase tracking-[0.35em] text-white/70">Flight Plan</CardTitle>
          <CardDescription className="mt-2 text-white/60">Upcoming drops and retrospectives powered by the bot.</CardDescription>
        </div>
        <Badge className="bg-brand-500/20 text-brand-100">Auto-Optimized</Badge>
      </div>
      <div className="mt-6 grid gap-4">
        {scheduledPosts.map((post) => (
          <div
            key={post.id}
            className="grid gap-5 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-brand-500/40 sm:grid-cols-[120px_1fr_auto]"
          >
            <div className="relative h-24 w-full overflow-hidden rounded-xl sm:h-28">
              <Image
                src={post.asset}
                alt={post.caption.slice(0, 60)}
                fill
                sizes="(max-width: 640px) 100vw, 220px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50">
                <CalendarClock className="h-3.5 w-3.5" />
                {formatDay(post.scheduledFor)} · {post.platform}
              </div>
              <p className="text-base font-medium text-white/90">{post.caption}</p>
              {post.metrics ? (
                <div className="flex flex-wrap gap-3 text-xs text-white/60">
                  <span>Reach · {post.metrics.reach.toLocaleString()}</span>
                  <span>Likes · {post.metrics.likes.toLocaleString()}</span>
                  <span>Comments · {post.metrics.comments.toLocaleString()}</span>
                  <span>Saves · {post.metrics.saves.toLocaleString()}</span>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2 text-xs text-brand-100">
                  <span className="inline-flex items-center gap-1">
                    <PlayCircle className="h-3 w-3" />
                    Auto Reels remix scheduled
                  </span>
                  <span>Caption will adapt to trending audio 30m before launch.</span>
                </div>
              )}
            </div>
            <div className="flex flex-col items-end justify-between text-right text-xs text-white/50">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${
                  post.status === "queued" ? "bg-brand-500/10 text-brand-100" : "bg-emerald-500/10 text-emerald-200"
                }`}
              >
                {post.status}
              </span>
              <button className="text-white/60 transition hover:text-white">Request tweak</button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
