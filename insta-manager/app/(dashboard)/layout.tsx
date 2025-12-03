import type { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.35),_transparent_55%)]">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <TopBar />
        {children}
      </main>
    </div>
  );
}
