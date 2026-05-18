import type { InsightCard } from "@/lib/types";

const toneMap: Record<InsightCard["tone"], string> = {
  cyan: "bg-cyan/[0.14] text-cyan border-cyan/20",
  mint: "bg-mint/[0.14] text-mint border-mint/20",
  ember: "bg-ember/[0.14] text-ember border-ember/20",
  violet: "bg-violet/[0.14] text-violet border-violet/20"
};

export function MetricChip({ card }: { card: InsightCard }) {
  return (
    <div className="hud-panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/[0.38]">
            {card.label}
          </p>
          <p className="section-title mt-4 text-4xl font-semibold">{card.value}</p>
        </div>
        <span className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${toneMap[card.tone]}`}>
          Live
        </span>
      </div>
      <div className="mt-6 h-[6px] overflow-hidden rounded-full bg-white/6">
        <div className="metric-rail h-full w-2/3 rounded-full" />
      </div>
      <p className="mt-4 text-sm text-white/[0.56]">{card.delta}</p>
    </div>
  );
}
