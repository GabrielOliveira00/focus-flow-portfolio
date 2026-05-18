"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import type { FocusMode } from "@/lib/focus-analytics";
import { focusTasks as seedTasks } from "@/lib/mock-data";
import type { EnergyLevel, FocusTask, TaskStatus } from "@/lib/types";

type DraftTask = {
  title: string;
  context: string;
  duration: string;
  energy: EnergyLevel;
  window: string;
};

type FocusState = {
  tasks: FocusTask[];
  hydrated: boolean;
  mode: FocusMode;
  lastCommand: string;
};

type FocusContextValue = {
  tasks: FocusTask[];
  hydrated: boolean;
  mode: FocusMode;
  lastCommand: string;
  addTask: (task: DraftTask) => void;
  removeTask: (taskId: string) => void;
  cycleTaskStatus: (taskId: string) => void;
  setTasks: (tasks: FocusTask[]) => void;
  toggleMode: () => void;
  runCommand: (command: "start-deep-focus" | "promote-quick-win" | "close-active-task" | "clear-completed") => void;
};

type FocusAction =
  | { type: "hydrate"; payload: FocusTask[] }
  | { type: "add"; payload: DraftTask }
  | { type: "remove"; payload: string }
  | { type: "cycle"; payload: string }
  | { type: "toggle-mode" }
  | {
      type: "command";
      payload: "start-deep-focus" | "promote-quick-win" | "close-active-task" | "clear-completed";
    };

const storageKey = "focusflow-tasks";

const FocusContext = createContext<FocusContextValue | null>(null);

const statusCycle: Record<TaskStatus, TaskStatus> = {
  planned: "in-progress",
  "in-progress": "done",
  done: "planned",
};

function createTaskId() {
  return `task-${Math.random().toString(36).slice(2, 10)}`;
}

function reducer(state: FocusState, action: FocusAction): FocusState {
  switch (action.type) {
    case "hydrate":
      return {
        tasks: action.payload,
        hydrated: true,
        mode: state.mode,
        lastCommand: state.lastCommand,
      };

    case "add":
      return {
        ...state,
        tasks: [
          {
            id: createTaskId(),
            status: "planned",
            ...action.payload,
          },
          ...state.tasks,
        ],
        lastCommand: "Task added to planner",
      };

    case "remove":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
        lastCommand: "Task removed from planner",
      };

    case "cycle":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? {
                ...task,
                status: statusCycle[task.status],
              }
            : task,
        ),
        lastCommand: "Task status updated",
      };

    case "toggle-mode":
      return {
        ...state,
        mode: state.mode === "balanced" ? "deep" : "balanced",
        lastCommand:
          state.mode === "balanced"
            ? "Deep mode enabled to protect focus blocks"
            : "Balanced mode enabled for more flexible flow",
      };

    case "command": {
      if (action.payload === "clear-completed") {
        const remaining = state.tasks.filter((task) => task.status !== "done");

        return {
          ...state,
          tasks: remaining,
          lastCommand: "Completed tasks cleared from the planner",
        };
      }

      if (action.payload === "close-active-task") {
        const activeTask = state.tasks.find((task) => task.status === "in-progress");

        if (!activeTask) {
          return {
            ...state,
            lastCommand: "No active task available to close",
          };
        }

        return {
          ...state,
          tasks: state.tasks.map((task) =>
            task.id === activeTask.id ? { ...task, status: "done" } : task,
          ),
          lastCommand: `Closed ${activeTask.title}`,
        };
      }

      if (action.payload === "promote-quick-win") {
        const quickWin = state.tasks.find(
          (task) => task.status === "planned" && task.energy === "low",
        );

        if (!quickWin) {
          return {
            ...state,
            lastCommand: "No low-energy quick win is available right now",
          };
        }

        return {
          ...state,
          tasks: state.tasks.map((task) =>
            task.id === quickWin.id ? { ...task, status: "in-progress" } : task,
          ),
          lastCommand: `Promoted ${quickWin.title} as the next quick win`,
        };
      }

      const deepTask = state.tasks.find(
        (task) => task.status === "planned" && task.energy === "high",
      );

      if (!deepTask) {
        return {
          ...state,
          lastCommand: "No high-energy block is waiting to be started",
        };
      }

      return {
        ...state,
        mode: "deep",
        tasks: state.tasks.map((task) =>
          task.id === deepTask.id
            ? { ...task, status: "in-progress" }
            : task.status === "in-progress"
              ? { ...task, status: "planned" }
              : task,
        ),
        lastCommand: `Deep focus started on ${deepTask.title}`,
      };
    }

    default:
      return state;
  }
}

export function FocusProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    tasks: seedTasks,
    hydrated: false,
    mode: "balanced",
    lastCommand: "System ready",
  });

  useEffect(() => {
    const snapshot = window.localStorage.getItem(storageKey);

    if (!snapshot) {
      dispatch({ type: "hydrate", payload: seedTasks });
      return;
    }

    try {
      dispatch({ type: "hydrate", payload: JSON.parse(snapshot) as FocusTask[] });
    } catch {
      dispatch({ type: "hydrate", payload: seedTasks });
    }
  }, []);

  useEffect(() => {
    if (!state.hydrated) {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(state.tasks));
  }, [state.hydrated, state.tasks]);

  const value = useMemo<FocusContextValue>(
    () => ({
      tasks: state.tasks,
      hydrated: state.hydrated,
      mode: state.mode,
      lastCommand: state.lastCommand,
      addTask: (task) => dispatch({ type: "add", payload: task }),
      removeTask: (taskId) => dispatch({ type: "remove", payload: taskId }),
      cycleTaskStatus: (taskId) => dispatch({ type: "cycle", payload: taskId }),
      setTasks: (tasks) => dispatch({ type: "hydrate", payload: tasks }),
      toggleMode: () => dispatch({ type: "toggle-mode" }),
      runCommand: (command) => dispatch({ type: "command", payload: command }),
    }),
    [state.hydrated, state.lastCommand, state.mode, state.tasks],
  );

  return <FocusContext.Provider value={value}>{children}</FocusContext.Provider>;
}

export function useFocusFlow() {
  const context = useContext(FocusContext);

  if (!context) {
    throw new Error("useFocusFlow must be used inside FocusProvider");
  }

  return context;
}
