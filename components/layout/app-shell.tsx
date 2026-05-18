import { ReactNode } from "react";
import { CommandHud } from "@/components/layout/command-hud";
import { FlowSidebar } from "@/components/layout/flow-sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="shell pb-8 pt-6">
      <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)]">
        <FlowSidebar />

        <div className="grid gap-6">
          <CommandHud />
          {children}
        </div>
      </div>
    </div>
  );
}
