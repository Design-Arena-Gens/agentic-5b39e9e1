import { Bot, PauseCircle, PlayCircle } from "lucide-react";
import { automations } from "@/lib/data";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const impactColors: Record<string, string> = {
  high: "bg-emerald-500/15 text-emerald-200",
  medium: "bg-amber-500/15 text-amber-200",
  low: "bg-sky-500/15 text-sky-200"
};

export function AutomationPanel() {
  return (
    <Card className="border-white/5 bg-gradient-to-br from-white/10 via-white/5 to-transparent">
      <div className="flex items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-white/70">
            <Bot className="h-5 w-5 text-brand-100" />
            Automations
          </CardTitle>
          <CardDescription className="mt-2 text-white/60">AI agents monitoring creator outreach and conversions.</CardDescription>
        </div>
        <Button className="bg-brand-500/20 text-brand-100 hover:bg-brand-500/30">Create Recipe</Button>
      </div>
      <div className="mt-6 flex flex-col gap-4">
        {automations.map((automation) => (
          <div key={automation.id} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.2em] ${impactColors[automation.impact]}`}>
                  {automation.impact} impact
                </span>
                <p className="text-sm font-semibold text-white/80">{automation.name}</p>
              </div>
              <button className="text-white/50 transition hover:text-white">
                {automation.status === "active" ? <PauseCircle className="h-5 w-5" /> : <PlayCircle className="h-5 w-5" />}
              </button>
            </div>
            <p className="text-sm text-white/70">{automation.description}</p>
            <div className="flex items-center justify-between text-xs text-white/40">
              <span>{automation.runs}</span>
              <span>Status · {automation.status}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
