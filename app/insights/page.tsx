"use client";

import { EnergyCurve } from "@/components/focus/energy-curve";
import { FocusRing } from "@/components/focus/focus-ring";
import { MetricChip } from "@/components/focus/metric-chip";
import { useFocusFlow } from "@/components/focus/focus-provider";
import { ScreenHeader } from "@/components/ui/screen-header";
import { buildInsightCards, buildInsightRecommendations, getFocusStats } from "@/lib/focus-analytics";

export default function InsightsPage() {
  const { tasks, mode } = useFocusFlow();
  const cards = buildInsightCards(tasks, mode);
  const recommendations = buildInsightRecommendations(tasks, mode);
  const stats = getFocusStats(tasks);

  return (
    <main className="grid gap-6">
      <ScreenHeader
        eyebrow="Insights"
        title="Telemetry that helps the user understand focus, not just count tasks."
        description="Aqui o sistema le o estado atual das tarefas e transforma isso em sinais de foco, conclusao e risco de troca de contexto."
        aside={<FocusRing value={stats.focusScore} label="Stability" caption={`${stats.completionRate}% completion rate`} />}
      />

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <MetricChip key={card.id} card={card} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="hud-panel p-7">
          <EnergyCurve />
        </div>
        <div className="hud-panel p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/[0.38]">
            System reading
          </p>
          <h2 className="section-title mt-4 text-3xl font-semibold">
            The analytics now respond to what changed in the planner.
          </h2>
          <p className="mt-4 text-sm leading-8 text-white/[0.58]">
            If tasks are completed, removed or pushed into progress, this screen updates to reflect
            better completion, lower switching risk or a heavier demand on high-energy work.
          </p>
          <div className="mt-8 grid gap-4">
            {recommendations.map((note) => (
              <div key={note} className="rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white/[0.66]">
                {note}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
