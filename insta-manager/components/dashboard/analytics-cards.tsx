import { TrendingUp, Users, Zap, Target } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const metrics = [
  {
    label: "Audience",
    value: "428K",
    delta: "+4.1%",
    description: "Net follower lift in the last 30 days",
    icon: Users
  },
  {
    label: "Engagement",
    value: "8.2%",
    delta: "+1.8%",
    description: "Weighted engagement rate across reels & carousels",
    icon: TrendingUp
  },
  {
    label: "AI Responses",
    value: "1.3K",
    delta: "98% auto-resolved",
    description: "DMs triaged & resolved by the bot this week",
    icon: Zap
  },
  {
    label: "Conversion",
    value: "6.7%",
    delta: "+12%",
    description: "Click to checkout from product tags",
    icon: Target
  }
];

export function AnalyticsCards() {
  return (
    <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label} className="border-white/5 bg-white/10 p-5">
            <CardTitle className="flex items-center justify-between text-sm uppercase tracking-widest text-white/80">
              <span>{metric.label}</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-brand-100">
                <Icon className="h-5 w-5" />
              </span>
            </CardTitle>
            <p className="mt-4 text-3xl font-semibold text-white">{metric.value}</p>
            <p className="mt-2 text-sm text-emerald-300">{metric.delta}</p>
            <CardDescription className="mt-2">{metric.description}</CardDescription>
          </Card>
        );
      })}
    </section>
  );
}
