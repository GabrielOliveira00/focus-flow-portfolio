import type { FocusTask, InsightCard } from "@/lib/types";

export const focusTasks: FocusTask[] = [
  {
    id: "t-01",
    title: "Build wireframe pass for hiring dashboard",
    context: "Deep work",
    duration: "90 min",
    energy: "high",
    status: "in-progress",
    window: "09:00 - 10:30"
  },
  {
    id: "t-02",
    title: "Review PR notes and align animation tokens",
    context: "Review",
    duration: "45 min",
    energy: "medium",
    status: "planned",
    window: "11:15 - 12:00"
  },
  {
    id: "t-03",
    title: "Prepare async handoff for product sync",
    context: "Comms",
    duration: "30 min",
    energy: "low",
    status: "planned",
    window: "13:30 - 14:00"
  },
  {
    id: "t-04",
    title: "Prototype interaction states for command palette",
    context: "Design systems",
    duration: "75 min",
    energy: "high",
    status: "planned",
    window: "15:00 - 16:15"
  },
  {
    id: "t-05",
    title: "Close daily review and capture friction points",
    context: "Reflection",
    duration: "25 min",
    energy: "low",
    status: "done",
    window: "17:30 - 17:55"
  }
];



export const insights: InsightCard[] = [
  {
    id: "i-01",
    label: "Focus consistency",
    value: "82%",
    delta: "+7% vs last week",
    tone: "cyan"
  },
  {
    id: "i-02",
    label: "High-energy output",
    value: "4.2h",
    delta: "+1.1h today",
    tone: "mint"
  },
  {
    id: "i-03",
    label: "Context switching",
    value: "6 jumps",
    delta: "-3 fewer than yesterday",
    tone: "ember"
  },
  {
    id: "i-04",
    label: "Recovery margin",
    value: "74%",
    delta: "Within target band",
    tone: "violet"
  }
];

export const energyCurve = [
  { label: "08", value: 42 },
  { label: "10", value: 88 },
  { label: "12", value: 62 },
  { label: "14", value: 54 },
  { label: "16", value: 81 },
  { label: "18", value: 48 }
];

export const commandSuggestions = [
  "Start deep focus",
  "Promote quick win",
  "Close active task",
  "Clear completed"
];
