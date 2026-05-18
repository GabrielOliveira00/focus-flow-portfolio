import type { FocusTask } from "@/lib/types";

const energyTone = {
  low: "border-white/10 bg-white/[0.03]",
  medium: "border-violet/20 bg-violet/[0.10]",
  high: "border-cyan/20 bg-cyan/[0.10]"
};

const statusTone = {
  planned: "text-white/[0.48]",
  "in-progress": "text-cyan",
  done: "text-mint"
};

export function TimelineLane({ tasks }: { tasks: FocusTask[] }) {
  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`hud-panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between ${energyTone[task.energy]}`}
        >
          <div className="flex gap-4">
            <div className="mt-1 h-3 w-3 rounded-full bg-cyan/70 shadow-[0_0_20px_rgba(74,213,255,0.55)]" />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-semibold text-white">{task.title}</h3>
                <span className={`text-xs font-semibold uppercase tracking-[0.24em] ${statusTone[task.status]}`}>
                  {task.status}
                </span>
              </div>
              <p className="mt-2 text-sm leading-7 text-white/[0.58]">
                {task.context} · {task.duration} · {task.window}
              </p>
            </div>
          </div>

          <div className="grid min-w-[10rem] gap-2 text-sm text-white/[0.56]">
            <div className="flex items-center justify-between">
              <span>Energy fit</span>
              <span className="capitalize text-white">{task.energy}</span>
            </div>
            <div className="h-[5px] overflow-hidden rounded-full bg-white/6">
              <div
                className={`h-full rounded-full ${
                  task.energy === "high"
                    ? "w-[88%] bg-cyan"
                    : task.energy === "medium"
                      ? "w-[64%] bg-violet"
                      : "w-[38%] bg-mint"
                }`}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
