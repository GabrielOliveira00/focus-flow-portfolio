"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Aperture, ChartColumn, Compass, Sparkles } from "lucide-react";
import { useFocusFlow } from "@/components/focus/focus-provider";

const items = [
  { href: "/", label: "Command", icon: Aperture },
  { href: "/planner", label: "Planner", icon: Compass },
  { href: "/insights", label: "Insights", icon: ChartColumn },
  { href: "/review", label: "Review", icon: Activity }
];

export function FlowSidebar() {
  const pathname = usePathname();
  const { mode, lastCommand } = useFocusFlow();

  return (
    <aside className="relative z-20 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
      <div className="hud-panel flex h-full flex-col justify-between p-4 scanline">
        <div>
          <div className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan/[0.18] text-cyan shadow-glow">
              FF
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/[0.45]">FocusFlow</p>
              <p className="mt-1 text-sm text-white/[0.68]">
                {mode === "deep" ? "Adaptive productivity HUD · deep mode" : "Adaptive productivity HUD · balanced mode"}
              </p>
            </div>
          </div>

          <nav className="mt-6 grid gap-2">
            {items.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-[22px] border px-4 py-3 text-sm transition ${
                    active
                      ? "border-cyan/[0.35] bg-cyan/[0.10] text-white"
                      : "border-white/[0.08] bg-white/[0.03] text-white/[0.62] hover:border-white/[0.16] hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                      active ? "bg-cyan/20 text-cyan" : "bg-white/[0.04] text-white/[0.55]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold">{item.label}</p>
                    <p className="text-xs text-white/[0.38] group-hover:text-white/[0.48]">Control surface</p>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/[0.38]">
            Flow state
          </p>
          <div className="mt-3 flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-mint/[0.30]">
              <span className="absolute inset-2 rounded-full bg-mint/[0.25] animate-pulseSoft" />
              <span className="relative text-xs font-semibold text-mint">74</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Stability index</p>
              <p className="text-xs text-white/[0.42]">{lastCommand}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
