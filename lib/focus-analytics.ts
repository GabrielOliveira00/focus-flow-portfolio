import type { FocusTask, InsightCard } from "@/lib/types";

export type FocusMode = "balanced" | "deep";

export function getFocusStats(tasks: FocusTask[]) {
  const total = tasks.length;
  const planned = tasks.filter((task) => task.status === "planned").length;
  const inProgress = tasks.filter((task) => task.status === "in-progress").length;
  const done = tasks.filter((task) => task.status === "done").length;
  const highEnergyOpen = tasks.filter(
    (task) => task.energy === "high" && task.status !== "done",
  ).length;
  const lowEnergyOpen = tasks.filter(
    (task) => task.energy === "low" && task.status !== "done",
  ).length;
  const contexts = new Set(tasks.map((task) => task.context)).size;
  const completionRate = total === 0 ? 0 : Math.round((done / total) * 100);
  const focusScore = Math.max(
    28,
    Math.min(96, Math.round(completionRate * 0.45 + inProgress * 16 + highEnergyOpen * 8 - contexts * 3 + 42)),
  );

  return {
    total,
    planned,
    inProgress,
    done,
    highEnergyOpen,
    lowEnergyOpen,
    contexts,
    completionRate,
    focusScore,
  };
}

export function buildInsightCards(tasks: FocusTask[], mode: FocusMode): InsightCard[] {
  const stats = getFocusStats(tasks);

  return [
    {
      id: "i-01",
      label: "Focus consistency",
      value: `${stats.focusScore}%`,
      delta: mode === "deep" ? "Deep mode is protecting fewer, stronger blocks" : "Balanced mode keeps the day flexible",
      tone: "cyan",
    },
    {
      id: "i-02",
      label: "Completion rate",
      value: `${stats.completionRate}%`,
      delta: `${stats.done} of ${stats.total} tasks are already closed`,
      tone: "mint",
    },
    {
      id: "i-03",
      label: "Open high-energy work",
      value: `${stats.highEnergyOpen}`,
      delta: stats.highEnergyOpen > 0 ? "Complex work is still waiting for a protected window" : "No deep block is waiting right now",
      tone: "ember",
    },
    {
      id: "i-04",
      label: "Context spread",
      value: `${stats.contexts}`,
      delta: stats.contexts > 4 ? "High switching risk detected" : "Context switching is within a healthier range",
      tone: "violet",
    },
  ];
}

export function buildInsightRecommendations(tasks: FocusTask[], mode: FocusMode) {
  const stats = getFocusStats(tasks);

  return [
    stats.inProgress > 1
      ? "Reduce parallel execution and finish the active block before opening another one."
      : "Keep a single active block alive to preserve continuity.",
    stats.highEnergyOpen > 1
      ? "Protect the next strong energy window for a high-complexity task."
      : "High-energy demand is under control right now.",
    mode === "deep"
      ? "Deep mode is active, so defer shallow work until the main block is closed."
      : "Balanced mode allows one lighter task between intense sessions.",
  ];
}

export function buildReviewSummary(tasks: FocusTask[], mode: FocusMode) {
  const stats = getFocusStats(tasks);

  const score = Math.max(
    5.8,
    Math.min(9.8, Number((stats.focusScore / 12).toFixed(1))),
  );

  return {
    score,
    worked:
      stats.done > 0
        ? `You closed ${stats.done} task${stats.done > 1 ? "s" : ""}, which means the system turned planning into visible progress.`
        : "The planner is holding structure, but nothing has been fully closed yet.",
    drifted:
      stats.contexts > 4
        ? "There are too many contexts competing for attention, which increases switching cost and mental drag."
        : "Context switching stayed relatively controlled across the day.",
    nextAdjustment:
      mode === "deep"
        ? "Stay in deep mode until the current high-energy block is closed, then reopen lighter tasks."
        : "Use balanced mode to close a quick task before returning to deeper work.",
  };
}
