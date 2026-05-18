"use client";

import { useFocusFlow } from "@/components/focus/focus-provider";
import { ScreenHeader } from "@/components/ui/screen-header";
import { buildReviewSummary } from "@/lib/focus-analytics";

export default function ReviewPage() {
  const { tasks, mode } = useFocusFlow();
  const review = buildReviewSummary(tasks, mode);

  return (
    <main className="grid gap-6">
      <ScreenHeader
        eyebrow="Review"
        title="Close the loop with a calmer, more reflective interface layer."
        description="O Review agora resume o que realmente aconteceu com as tarefas: o que foi concluido, onde houve deriva e qual ajuste faz mais sentido para o proximo ciclo."
        aside={
          <div className="hud-panel p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/[0.38]">
              Daily score
            </p>
            <p className="section-title mt-4 text-4xl font-semibold">{review.score} / 10</p>
            <p className="mt-4 text-sm text-white/[0.56]">
              Generated from task completion, context spread and current mode.
            </p>
          </div>
        }
      />

      <section className="grid gap-6 xl:grid-cols-3">
        {[
          {
            title: "What worked",
            text: review.worked,
          },
          {
            title: "What drifted",
            text: review.drifted,
          },
          {
            title: "Next adjustment",
            text: review.nextAdjustment,
          }
        ].map((block) => (
          <div key={block.title} className="hud-panel p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/[0.38]">
              Reflection
            </p>
            <h2 className="section-title mt-4 text-2xl font-semibold">{block.title}</h2>
            <p className="mt-4 text-sm leading-8 text-white/[0.58]">{block.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
