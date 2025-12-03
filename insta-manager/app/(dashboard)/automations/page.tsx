import { automations } from "@/lib/data";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, CheckCircle2, Plus, Workflow } from "lucide-react";

const blueprints = [
  {
    name: "Creator Discovery",
    description: "Find lookalikes for top performing creators and triage them by predicted ROI.",
    status: "Suggested"
  },
  {
    name: "Retention Wave",
    description: "Resurrect dormant audience segments with personalized story sequences.",
    status: "In Testing"
  },
  {
    name: "UGC Remix",
    description: "Auto-cut community reels into 9:16, 1:1, and 4:5 crops with adaptive captions.",
    status: "Proven"
  }
];

export default function AutomationsPage() {
  return (
    <div className="space-y-10 p-10">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Automation Control</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Deploy agents across the creator lifecycle</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/65">
            Build a network of task-specific bots that understand your brand tone, adapt to audience clusters, and close
            the loop from outreach to conversion.
          </p>
        </div>
        <Button className="bg-white/10 text-white hover:bg-white/20">
          <Plus className="mr-2 h-4 w-4" />
          New Automation
        </Button>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {automations.map((automation) => (
          <Card key={automation.id} className="border-white/5 bg-white/10">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-white/90">{automation.name}</CardTitle>
              <Badge className="bg-brand-500/20 text-brand-100">{automation.status}</Badge>
            </div>
            <CardDescription className="mt-3 text-sm text-white/60">{automation.description}</CardDescription>
            <div className="mt-6 flex items-center justify-between text-xs text-white/40">
              <span>{automation.runs}</span>
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Quality score 96
              </span>
            </div>
          </Card>
        ))}
      </section>

      <Card className="border-white/5 bg-slate-900/60 p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-500/20 text-brand-100">
            <Bot className="h-7 w-7" />
          </div>
          <div className="flex-1 space-y-6">
            <div>
              <CardTitle className="text-xl text-white">Blueprint Library</CardTitle>
              <CardDescription className="mt-2 text-sm text-white/65">
                Spin up pre-trained agents that plug into your stack. Each blueprint comes with guardrails, prompts, and
                a training corpus tailored for Insta.
              </CardDescription>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {blueprints.map((blueprint) => (
                <div key={blueprint.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white/80">{blueprint.name}</p>
                  <p className="mt-2 text-xs text-white/60">{blueprint.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/40">
                    <Workflow className="h-3.5 w-3.5" /> {blueprint.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
