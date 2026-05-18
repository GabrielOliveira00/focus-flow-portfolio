export type EnergyLevel = "low" | "medium" | "high";
export type TaskStatus = "planned" | "in-progress" | "done";

export type FocusTask = {
  id: string;
  title: string;
  context: string;
  duration: string;
  energy: EnergyLevel;
  status: TaskStatus;
  window: string;
};

export type FocusRitual = {
  id: string;
  title: string;
  description: string;
  cadence: string;
  intensity: string;
};

export type InsightCard = {
  id: string;
  label: string;
  value: string;
  delta: string;
  tone: "cyan" | "mint" | "ember" | "violet";
};
