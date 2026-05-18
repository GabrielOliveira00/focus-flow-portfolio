"use client";

import { FocusRing } from "@/components/focus/focus-ring";
import { EnergyCurve } from "@/components/focus/energy-curve";
import { MetricChip } from "@/components/focus/metric-chip";
import { TaskControlList } from "@/components/focus/task-control-list";
import { TaskStatusGrid } from "@/components/focus/task-status-grid";
import { useFocusFlow } from "@/components/focus/focus-provider";
import { ScreenHeader } from "@/components/ui/screen-header";
import { PanelHeading } from "@/components/ui/panel-heading";
import { insights } from "@/lib/mock-data";

export default function HomePage() {
  const { tasks } = useFocusFlow();

  return (
    <main className="grid gap-6">
      <ScreenHeader
        eyebrow="Command Center"
        title="A productivity app for planning tasks by energy, focus and time blocks."
        description="FocusFlow e um app de produtividade pessoal. Voce adiciona tarefas, define contexto, 
        energia e janela ideal, depois acompanha o dia com mudanca de status e revisao de foco."
        aside={
          <div className="grid gap-4 sm:grid-cols-2">
            {insights.slice(0, 2).map((card) => (
              <MetricChip key={card.id} card={card} />
            ))}
          </div>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <FocusRing value={74} label="Focus state" caption="Stable flow window" />

        <div className="hud-panel p-7">
          <PanelHeading
            label="What this app does"
            title="Plan tasks, match them to energy and move them through the day."
            description="Esse painel deixa o conceito claro para qualquer pessoa olhando o projeto pela primeira vez."
          />
          <div className="mt-6 grid gap-4">
            {[
              "Add tasks with context, time window and energy level.",
              "Move each task from planned to in-progress to done.",
              "Remove low-value work when the day loses stability.",
              "Read simple telemetry to protect better focus blocks.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-7 text-white/[0.66]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hud-panel p-7">
        <PanelHeading
          label="Today overview"
          title="The task system is interactive, not just decorative."
          description="Aqui o tech lead consegue perceber rapidamente que este produto nao e so visual: ele tem fluxo, controle e estado de tarefas."
        />
        <div className="mt-6">
          <TaskStatusGrid />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="hud-panel p-7">
          <PanelHeading
            label="Live task board"
            title="Advance or remove tasks directly from the command center."
            description="As interacoes principais ja aparecem na home para o produto ser entendido sem depender de navegacao adicional."
          />
          <div className="mt-6">
            <TaskControlList tasks={tasks.slice(0, 4)} />
          </div>
        </div>

        <div className="grid gap-6">
          <div className="hud-panel p-7">
            <PanelHeading
              label="Telemetry"
              title="Energy curve across the day"
              description="Visualizacao em HUD para reforcar identidade, mas agora com objetivo mais claro dentro do produto."
            />
            <div className="mt-6">
              <EnergyCurve />
            </div>
          </div>

          <div className="grid gap-6">
            {insights.slice(2).map((card) => (
              <MetricChip key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
