"use client";

import { Search, SlidersHorizontal, Zap } from "lucide-react";
import { commandSuggestions } from "@/lib/mock-data";
import { useFocusFlow } from "@/components/focus/focus-provider";

const commandActions: Record<string, "start-deep-focus" | "promote-quick-win" | "close-active-task" | "clear-completed"> = {
  "Start deep focus": "start-deep-focus",
  "Promote quick win": "promote-quick-win",
  "Close active task": "close-active-task",
  "Clear completed": "clear-completed",
};

export function CommandHud() {
  const { lastCommand, mode, runCommand, toggleMode } = useFocusFlow();

  return (
    <div className="hud-panel relative z-20 px-5 py-4">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-1 items-center gap-3 rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-3">
          <Search className="h-4 w-4 text-cyan" />
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/[0.38]">
              Command layer
            </p>
            <p className="mt-1 text-sm text-white/[0.72]">
              What do you need to rebalance, protect or accelerate today?
            </p>
          </div>
          <button
            type="button"
            onClick={toggleMode}
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/[0.45] transition hover:border-cyan/[0.3] hover:text-white md:flex"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {mode === "deep" ? "Deep mode" : "Balanced mode"}
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          {commandSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => runCommand(commandActions[suggestion])}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/[0.68] transition hover:border-cyan/[0.30] hover:bg-cyan/[0.10] hover:text-white"
            >
              <Zap className="h-4 w-4 text-cyan" />
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-[20px] border border-cyan/[0.18] bg-cyan/[0.08] px-4 py-3 text-sm text-white/[0.74] animate-pulseSoft">
        <span className="font-semibold text-cyan">Command feedback:</span> {lastCommand}
      </div>
    </div>
  );
}
