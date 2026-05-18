"use client";

import { FormEvent, useState } from "react";
import { useFocusFlow } from "@/components/focus/focus-provider";
import { PanelHeading } from "@/components/ui/panel-heading";
import type { EnergyLevel } from "@/lib/types";

const initialForm = {
  title: "",
  context: "Deep work",
  duration: "45 min",
  energy: "medium" as EnergyLevel,
  window: "14:00 - 14:45",
};

export function TaskComposer() {
  const { addTask } = useFocusFlow();
  const [form, setForm] = useState(initialForm);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.title.trim()) {
      return;
    }

    addTask({
      title: form.title.trim(),
      context: form.context.trim(),
      duration: form.duration.trim(),
      energy: form.energy,
      window: form.window.trim(),
    });

    setForm(initialForm);
  }

  return (
    <div className="hud-panel p-7">
      <PanelHeading
        label="Create task"
        title="Add a focus block"
        description="Crie uma tarefa com contexto, janela e nivel de energia para o planner ficar claramente funcional."
      />

      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm text-white/[0.66]">
          Task title
          <input
            value={form.title}
            onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            placeholder="Example: Refine onboarding interaction states"
            className="rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/[0.28] focus:border-cyan/[0.32]"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-white/[0.66]">
            Context
            <input
              value={form.context}
              onChange={(event) => setForm((current) => ({ ...current, context: event.target.value }))}
              className="rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-cyan/[0.32]"
            />
          </label>

          <label className="grid gap-2 text-sm text-white/[0.66]">
            Duration
            <input
              value={form.duration}
              onChange={(event) => setForm((current) => ({ ...current, duration: event.target.value }))}
              className="rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-cyan/[0.32]"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-white/[0.66]">
            Energy fit
            <select
              value={form.energy}
              onChange={(event) =>
                setForm((current) => ({ ...current, energy: event.target.value as EnergyLevel }))
              }
              className="rounded-[22px] border border-white/10 bg-deep px-4 py-3 text-white outline-none transition focus:border-cyan/[0.32]"
            >
              <option value="low">Low energy</option>
              <option value="medium">Medium energy</option>
              <option value="high">High energy</option>
            </select>
          </label>

          <label className="grid gap-2 text-sm text-white/[0.66]">
            Time window
            <input
              value={form.window}
              onChange={(event) => setForm((current) => ({ ...current, window: event.target.value }))}
              className="rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-cyan/[0.32]"
            />
          </label>
        </div>

        <button
          type="submit"
          className="mt-2 inline-flex items-center justify-center rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-night transition hover:translate-y-[-1px]"
        >
          Add task to planner
        </button>
      </form>
    </div>
  );
}
