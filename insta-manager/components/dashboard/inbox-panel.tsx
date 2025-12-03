import Image from "next/image";
import { dmInbox } from "@/lib/data";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const sentimentStyles: Record<string, string> = {
  positive: "text-emerald-300",
  neutral: "text-sky-300",
  negative: "text-rose-300"
};

export function InboxPanel() {
  return (
    <Card className="border-white/5 bg-slate-900/70">
      <CardTitle className="flex items-center justify-between text-sm uppercase tracking-[0.35em] text-white/60">
        Smart Inbox
        <Badge className="bg-brand-500/20 text-xs text-brand-100">Live</Badge>
      </CardTitle>
      <CardDescription className="mt-2 text-white/60">AI has triaged 82% of conversations. 6 threads need human review.</CardDescription>
      <div className="mt-5 flex flex-col gap-3">
        {dmInbox.map((thread) => (
          <div
            key={thread.id}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-white/20"
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-full">
              <Image
                src={thread.avatar}
                alt={thread.user}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white/90">{thread.user}</p>
                <span className="text-xs text-white/40">{new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(new Date(thread.updatedAt))}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-white/60">{thread.lastMessage}</p>
            </div>
            <span className={`text-xs font-medium uppercase tracking-[0.25em] ${sentimentStyles[thread.sentiment]}`}>
              {thread.sentiment}
            </span>
            {thread.unread && <span className="h-2 w-2 rounded-full bg-rose-400"></span>}
          </div>
        ))}
      </div>
    </Card>
  );
}
