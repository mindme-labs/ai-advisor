"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Task, TaskStatus, DailySnapshot, HealthIndex } from "@/types";
import { mockTasks, mockSnapshot } from "@/data/mockData";

interface TaskStore {
  tasks: Task[];
  isAuthenticated: boolean;
  userName: string;
  hasSeenOnboarding: boolean;
  hasDiagnosticsComplete: boolean;
  dailySnapshot: DailySnapshot;
  syncCount: number;
  login: (name?: string) => void;
  logout: () => void;
  setOnboardingSeen: () => void;
  setDiagnosticsComplete: () => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  getTasksByStatus: (status: TaskStatus) => Task[];
  simulateSync: () => void;
  resetStore: () => void;
}

function computeHealthIndex(ar: number, ap: number, hasOverdue: boolean): HealthIndex {
  const ratio = ar / ap;
  if (hasOverdue || ratio < 0.8) return "risky";
  if (ratio < 1.2) return "issues";
  return "fine";
}

function randomInRange(min: number, max: number): number {
  return Math.round((min + Math.random() * (max - min)) / 100000) * 100000;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: mockTasks,
      isAuthenticated: false,
      userName: "",
      hasSeenOnboarding: false,
      hasDiagnosticsComplete: false,
      dailySnapshot: mockSnapshot,
      syncCount: 0,

      login: (name = "CEO Demo") =>
        set({ isAuthenticated: true, userName: name }),

      logout: () =>
        set({
          isAuthenticated: false,
          userName: "",
          hasSeenOnboarding: false,
          hasDiagnosticsComplete: false,
          tasks: mockTasks,
          dailySnapshot: mockSnapshot,
          syncCount: 0,
        }),

      setOnboardingSeen: () => set({ hasSeenOnboarding: true }),

      setDiagnosticsComplete: () => set({ hasDiagnosticsComplete: true }),

      updateTaskStatus: (taskId: string, status: TaskStatus) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, status, ignored: false } : task
          ),
        })),

      getTasksByStatus: (status: TaskStatus) =>
        get().tasks.filter((task) => task.status === status),

      simulateSync: () => {
        const state = get();
        const newSyncCount = state.syncCount + 1;

        const newTasks = state.tasks.map((task) => {
          if (task.status === "new" && newSyncCount >= 2) {
            return { ...task, ignored: true };
          }
          return task;
        });

        if (newSyncCount > 1) {
          const resolvableNew = newTasks.filter(
            (t) => t.status === "new" && Math.random() < 0.3
          );
          resolvableNew.slice(0, 1).forEach((t) => {
            const idx = newTasks.findIndex((x) => x.id === t.id);
            if (idx !== -1) {
              newTasks[idx] = { ...newTasks[idx], status: "resolved", ignored: false };
            }
          });
        }

        const ar = randomInRange(8_000_000, 16_000_000);
        const ap = randomInRange(5_000_000, 12_000_000);

        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const syncDate = yesterday.toISOString().split("T")[0];

        const nearestDays = [3, 5, 8];
        const counterparties = [
          "ООО «Альфа Трейд»",
          "ИП Козлов",
          "ПАО «Монополия»",
          "ООО «СпецСнаб»",
          "ООО «Вектор»",
        ];

        const upcoming = nearestDays.map((d, i) => {
          const due = new Date(today);
          due.setDate(due.getDate() + d);
          return {
            counterparty: counterparties[i % counterparties.length],
            amount: randomInRange(400_000, 3_500_000),
            due_date: due.toISOString().split("T")[0],
          };
        });

        const hasOverdue = upcoming.some(
          (p) => new Date(p.due_date) <= today
        );

        set({
          tasks: newTasks,
          syncCount: newSyncCount,
          dailySnapshot: {
            sync_date: syncDate,
            accounts_receivable: ar,
            accounts_payable: ap,
            upcoming_payments: upcoming,
            health_index: computeHealthIndex(ar, ap, hasOverdue),
          },
        });
      },

      resetStore: () =>
        set({
          tasks: mockTasks,
          isAuthenticated: false,
          userName: "",
          hasSeenOnboarding: false,
          hasDiagnosticsComplete: false,
          dailySnapshot: mockSnapshot,
          syncCount: 0,
        }),
    }),
    {
      name: "ai-agent-tasks",
      version: 2,
      migrate: () => ({
        tasks: mockTasks,
        isAuthenticated: false,
        userName: "",
        hasSeenOnboarding: false,
        hasDiagnosticsComplete: false,
        dailySnapshot: mockSnapshot,
        syncCount: 0,
      }),
    }
  )
);
