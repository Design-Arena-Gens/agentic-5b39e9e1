import type { ReactNode } from "react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Edit3, Lock, Shield, Sparkles } from "lucide-react";

const toggles = [
  {
    label: "Tone Guardrails",
    description: "Ensure the bot mirrors your brand voice and never publishes outside the approved style guide.",
    enabled: true
  },
  {
    label: "Safety Overrides",
    description: "Escalate sensitive or negative sentiment threads directly to the partnerships team inbox.",
    enabled: true
  },
  {
    label: "Commerce Sync",
    description: "Sync new product tags and promo codes from Shopify every 15 minutes.",
    enabled: false
  }
];

const personas = [
  {
    name: "Community Host",
    description: "Warm, inclusive tone designed for story replies and live chat.",
    version: "v4.2"
  },
  {
    name: "Creator Scout",
    description: "Outbound scripts tuned to macro & micro creator tiers with incentive matrices.",
    version: "v3.7"
  },
  {
    name: "Support Specialist",
    description: "Product expert responses for post-purchase care and returns.",
    version: "v2.3"
  }
];

export default function SettingsPage() {
  return (
    <div className="space-y-8 p-10">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Command Center</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Configure your Orbit AI manager</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/65">
            Govern automations, edit personas, and control publishing guardrails without touching code.
          </p>
        </div>
        <Button className="bg-white/10 text-white hover:bg-white/20">
          <Edit3 className="mr-2 h-4 w-4" />
          Edit brand voice
        </Button>
      </section>

      <Card className="border-white/5 bg-white/10">
        <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle className="text-white">Access Control</CardTitle>
            <CardDescription className="mt-2 text-sm text-white/65">
              Grant precise permissions for stakeholders. Orbit logs every action with version history.
            </CardDescription>
          </div>
          <Badge className="bg-emerald-500/15 text-emerald-200">SOC 2 Aligned</Badge>
        </div>
        <div className="grid gap-4 border-t border-white/10 p-6 md:grid-cols-3">
          <SettingChip icon={<Shield className="h-5 w-5" />} label="Role-based scopes" />
          <SettingChip icon={<Lock className="h-5 w-5" />} label="Approval workflows" />
          <SettingChip icon={<Sparkles className="h-5 w-5" />} label="AI action logs" />
        </div>
      </Card>

      <Card className="border-white/5 bg-slate-900/70 p-6">
        <CardTitle className="text-white">Personas</CardTitle>
        <CardDescription className="mt-2 max-w-2xl text-sm text-white/65">
          Fine-tune how Orbit shows up across Instagram surfaces. Each persona includes prompt stacks, sample content,
          and escalation logic.
        </CardDescription>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {personas.map((persona) => (
            <div key={persona.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white/80">{persona.name}</p>
              <p className="mt-2 text-xs text-white/60">{persona.description}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-white/40">
                <span>Version {persona.version}</span>
                <button className="text-brand-100">View</button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-white/5 bg-white/10 p-6">
        <CardTitle className="text-white">Runtime Guardrails</CardTitle>
        <CardDescription className="mt-2 text-sm text-white/65">
          Toggle safeguards that keep the bot on-brand while moving fast.
        </CardDescription>
        <div className="mt-6 space-y-4">
          {toggles.map((toggle) => (
            <div key={toggle.label} className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div>
                <p className="text-sm font-semibold text-white/80">{toggle.label}</p>
                <p className="mt-1 text-xs text-white/60">{toggle.description}</p>
              </div>
              <button
                className={`flex h-10 w-16 items-center rounded-full border border-white/10 bg-white/5 px-1 transition ${
                  toggle.enabled ? "justify-end text-brand-100" : "justify-start text-white/50"
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/20 text-brand-100 shadow-lg shadow-brand-500/25 transition ${
                    toggle.enabled ? "translate-x-0" : "-translate-x-0"
                  }`}
                >
                  <Check className="h-4 w-4" />
                </span>
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SettingChip({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
      {icon}
      {label}
    </span>
  );
}
