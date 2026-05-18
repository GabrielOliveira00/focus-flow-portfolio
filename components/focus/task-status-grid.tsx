"use client";

import { useMemo } from "react";
import { useFocusFlow } from "@/components/focus/focus-provider";

export function TaskStatusGrid() {
  const { tasks } = useFocusFlow();

  const stats = useMemo(() => {
    const planned = tasks.filter((task) => task.status === "planned").length;
    const active = tasks.filter((task) => task.status === "in-progress").length;
    const completed = tasks.filter((task) => task.status === "done").length;

    return [
      ["Planned", String(planned).padStart(2, "0")],
      ["In flow", String(active).padStart(2, "0")],
      ["Closed", String(completed).padStart(2, "0")],
    ];
  }, [tasks]);

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map(([label, value]) => (
        <div key={label} className="rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-4">
          <p className="text-xs uppercase tracking-[0.2em] text-white/[0.35]">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
        </div>
      ))}
    </div>
  );
}
