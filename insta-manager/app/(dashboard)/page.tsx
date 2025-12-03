import { AnalyticsCards } from "@/components/dashboard/analytics-cards";
import { ScheduleBoard } from "@/components/dashboard/schedule-board";
import { AutomationPanel } from "@/components/dashboard/automation-panel";
import { InboxPanel } from "@/components/dashboard/inbox-panel";
import { AiBriefing } from "@/components/dashboard/ai-briefing";

export default function Page() {
  return (
    <div className="grid gap-8 p-10 xl:grid-cols-[2fr_1fr]">
      <div className="space-y-8">
        <AnalyticsCards />
        <ScheduleBoard />
      </div>
      <div className="space-y-6">
        <AutomationPanel />
        <InboxPanel />
        <AiBriefing />
      </div>
    </div>
  );
}
