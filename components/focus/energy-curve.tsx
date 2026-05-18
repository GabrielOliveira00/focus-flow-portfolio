import { energyCurve } from "@/lib/mock-data";

export function EnergyCurve() {
  return (
    <div className="hud-panel p-6">
      <div className="flex items-end gap-3">
        {energyCurve.map((point) => (
          <div key={point.label} className="flex flex-1 flex-col items-center gap-3">
            <div className="relative flex w-full items-end justify-center rounded-full bg-white/[0.04]" style={{ height: "13rem" }}>
              <div
                className="w-full rounded-full bg-gradient-to-t from-cyan via-violet to-mint shadow-[0_0_24px_rgba(74,213,255,0.18)]"
                style={{ height: `${point.value}%` }}
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-white">{point.value}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/[0.36]">{point.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
