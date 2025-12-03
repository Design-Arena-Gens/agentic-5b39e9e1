import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, BarChart3, Compass, Flame, Lightbulb, Target } from "lucide-react";

const growthLoops = [
  {
    name: "Creator Flywheel",
    impact: "+18% reach",
    insight: "Creators with 25k-80k followers who saved >15% of products drive 3x link clicks the following week.",
    action: "Auto-upgrade them to priority nurture and unlock early access codes.",
    icon: Compass
  },
  {
    name: "UGC Remix",
    impact: "+9.8% watch time",
    insight: "User reels remixed into 15s hooks outperform studio assets by 2.4x on saves and 1.8x on comments.",
    action: "Schedule a remix batch nightly and publish the top 3 variations.",
    icon: Flame
  },
  {
    name: "Story Spark",
    impact: "-22% response time",
    insight: "DMs tagged 'question' convert faster when a story sticker poll runs within 24 hours.",
    action: "Spin up a templated story poll triggered by question-tagged threads.",
    icon: Lightbulb
  }
];

const benchmarks = [
  {
    label: "Saves",
    brand: "7.9%",
    industry: "4.1%",
    delta: "+3.8%"
  },
  {
    label: "Reel Watch-Through",
    brand: "62%",
    industry: "47%",
    delta: "+15%"
  },
  {
    label: "Story Replies",
    brand: "2.4%",
    industry: "1.3%",
    delta: "+1.1%"
  }
];

export default function InsightsPage() {
  return (
    <div className="space-y-8 p-10">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Signal Center</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Intelligence distilled from 120K data points</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/65">
            Orbit continuously monitors campaigns, surfaces compounding loops, and recommends the next best experiment.
          </p>
        </div>
        <Badge className="bg-brand-500/20 text-brand-100">Updated 4m ago</Badge>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {growthLoops.map((loop) => {
          const Icon = loop.icon;
          return (
            <Card key={loop.name} className="border-white/5 bg-white/10 p-6">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-white/90">{loop.name}</CardTitle>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-100">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-4 text-sm font-semibold text-emerald-300">{loop.impact}</p>
              <CardDescription className="mt-3 text-sm text-white/65">{loop.insight}</CardDescription>
              <p className="mt-4 text-sm text-white/75">{loop.action}</p>
            </Card>
          );
        })}
      </section>

      <Card className="border-white/5 bg-slate-900/70 p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <CardTitle className="flex items-center gap-3 text-xl text-white">
              <BarChart3 className="h-6 w-6 text-brand-100" />
              Benchmark Pulse
            </CardTitle>
            <CardDescription className="max-w-xl text-sm text-white/65">
              Benchmarking against 145 lifestyle brands in the same follower band. Orbit flags the deltas that move the
              needle and cues experiments.
            </CardDescription>
          </div>
          <ButtonLike />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {benchmarks.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">{metric.label}</p>
              <div className="mt-3 flex items-end gap-3">
                <span className="text-3xl font-semibold text-white">{metric.brand}</span>
                <span className="text-sm text-white/60">Industry {metric.industry}</span>
              </div>
              <p className="mt-2 text-sm text-emerald-300">{metric.delta}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ButtonLike() {
  return (
    <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white">
      <Target className="h-4 w-4" />
      See recommended experiments
      <ArrowUpRight className="h-4 w-4" />
    </button>
  );
}
