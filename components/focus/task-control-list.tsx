"use client";

import { RotateCw, Trash2 } from "lucide-react";
import { useFocusFlow } from "@/components/focus/focus-provider";
import type { FocusTask, TaskStatus } from "@/lib/types";

const energyTone = {
  low: "border-white/10 bg-white/[0.03]",
  medium: "border-violet/20 bg-violet/[0.10]",
  high: "border-cyan/20 bg-cyan/[0.10]",
};

const statusTone: Record<TaskStatus, string> = {
  planned: "text-white/[0.48]",
  "in-progress": "text-cyan",
  done: "text-mint",
};

const statusAction: Record<TaskStatus, string> = {
  planned: "Start task",
  "in-progress": "Mark done",
  done: "Reset cycle",
};

export function TaskControlList({ tasks }: { tasks: FocusTask[] }) {
  const { cycleTaskStatus, removeTask } = useFocusFlow();

  if (tasks.length === 0) {
    return (
      <div className="hud-panel p-8 text-center">
        <h3 className="section-title text-2xl font-semibold">No tasks in this view</h3>
        <p className="mt-3 text-sm leading-7 text-white/[0.58]">
          Add a task or relax the current filters to repopulate the planner.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`hud-panel flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between ${energyTone[task.energy]}`}
        >
          <div className="flex gap-4">
            <div className="mt-1 h-3 w-3 rounded-full bg-cyan/70 shadow-[0_0_20px_rgba(74,213,255,0.55)]" />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-semibold text-white">{task.title}</h3>
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.24em] ${statusTone[task.status]}`}
                >
                  {task.status}
                </span>
              </div>
              <p className="mt-2 text-sm leading-7 text-white/[0.58]">
                {task.context} · {task.duration} · {task.window}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-[auto_auto] sm:items-center">
            <button
              type="button"
              onClick={() => cycleTaskStatus(task.id)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan/[0.28] bg-cyan/[0.12] px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan/[0.4] hover:bg-cyan/[0.18]"
            >
              <RotateCw className="h-4 w-4" />
              {statusAction[task.status]}
            </button>
            <button
              type="button"
              onClick={() => removeTask(task.id)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/[0.72] transition hover:border-ember/[0.4] hover:bg-ember/[0.12] hover:text-white"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
