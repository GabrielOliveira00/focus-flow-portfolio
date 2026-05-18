"use client";

import { useMemo, useState } from "react";
import { TaskComposer } from "@/components/focus/task-composer";
import { TaskControlList } from "@/components/focus/task-control-list";
import { TaskStatusGrid } from "@/components/focus/task-status-grid";
import { useFocusFlow } from "@/components/focus/focus-provider";
import { PanelHeading } from "@/components/ui/panel-heading";
import { ScreenHeader } from "@/components/ui/screen-header";
import type { EnergyLevel, TaskStatus } from "@/lib/types";

type FilterMode = "all" | EnergyLevel;
type StatusMode = "all" | TaskStatus;

export default function PlannerPage() {
  const { tasks } = useFocusFlow();
  const [energyFilter, setEnergyFilter] = useState<FilterMode>("all");
  const [statusFilter, setStatusFilter] = useState<StatusMode>("all");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchEnergy = energyFilter === "all" ? true : task.energy === energyFilter;
      const matchStatus = statusFilter === "all" ? true : task.status === statusFilter;

      return matchEnergy && matchStatus;
    });
  }, [energyFilter, statusFilter, tasks]);

  return (
    <main className="grid gap-6">
      <ScreenHeader
        eyebrow="Planner"
        title="Create, organize and move tasks through a day that reacts to your energy."
        description="Esta tela deixa a proposta direta: adicionar tarefa, filtrar por energia, avancar status e remover o que perdeu relevancia."
        aside={
          <div className="hud-panel p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/[0.38]">
              Day load
            </p>
            <div className="mt-4">
              <TaskStatusGrid />
            </div>
          </div>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <div className="grid gap-6">
          <TaskComposer />

          <div className="hud-panel p-7">
            <PanelHeading
              label="Filters"
              title="Control the task stream"
              description="Agora os filtros ajudam a demonstrar comportamento real de planner, nao apenas mock visual."
            />

            <div className="mt-6 grid gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/[0.36]">
                  Energy fit
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {[
                    ["All", "all"],
                    ["Low", "low"],
                    ["Medium", "medium"],
                    ["High", "high"],
                  ].map(([label, value]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setEnergyFilter(value as FilterMode)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        energyFilter === value
                          ? "border-cyan/[0.35] bg-cyan/[0.10] text-white"
                          : "border-white/10 bg-white/[0.03] text-white/[0.60] hover:border-white/[0.18] hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/[0.36]">
                  Status
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {[
                    ["All", "all"],
                    ["Planned", "planned"],
                    ["In progress", "in-progress"],
                    ["Done", "done"],
                  ].map(([label, value]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setStatusFilter(value as StatusMode)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        statusFilter === value
                          ? "border-violet/[0.35] bg-violet/[0.12] text-white"
                          : "border-white/10 bg-white/[0.03] text-white/[0.60] hover:border-white/[0.18] hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hud-panel p-7">
          <PanelHeading
            label="Task stream"
            title="Every task can be added, advanced or removed."
            description="Esse e o ponto central para a leitura do projeto: ha interacao real e o produto fica compreensivel logo de cara."
          />
          <div className="mt-6">
            <TaskControlList tasks={filteredTasks} />
          </div>
        </div>
      </section>
    </main>
  );
}
