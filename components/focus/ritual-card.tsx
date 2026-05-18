import type { FocusRitual } from "@/lib/types";

export function RitualCard({ ritual }: { ritual: FocusRitual }) {
  return (
    <article className="hud-panel p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/[0.38]">
            {ritual.cadence}
          </p>
          <h3 className="section-title mt-4 text-2xl font-semibold">{ritual.title}</h3>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan">
          {ritual.intensity}
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-white/[0.58]">{ritual.description}</p>
      <div className="mt-6 flex items-center justify-between rounded-[20px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm">
        <span className="text-white/[0.44]">Activation confidence</span>
        <span className="text-mint">Recommended</span>
      </div>
    </article>
  );
}
