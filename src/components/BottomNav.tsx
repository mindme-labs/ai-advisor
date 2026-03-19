"use client";

import { Inbox, ListChecks } from "lucide-react";
import { useTaskStore } from "@/store/useTaskStore";

type Tab = "inbox" | "tasks";

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tasks = useTaskStore((s) => s.tasks);
  const newCount = tasks.filter((t) => t.status === "new").length;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-md items-center justify-around">
        <button
          onClick={() => onTabChange("inbox")}
          className={`flex flex-1 flex-col items-center gap-1 py-2 transition-colors ${
            activeTab === "inbox"
              ? "text-indigo-600"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <div className="relative">
            <Inbox className="h-6 w-6" />
            {newCount > 0 && (
              <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {newCount}
              </span>
            )}
          </div>
          <span className="text-xs font-medium">Входящие</span>
        </button>

        <button
          onClick={() => onTabChange("tasks")}
          className={`flex flex-1 flex-col items-center gap-1 py-2 transition-colors ${
            activeTab === "tasks"
              ? "text-indigo-600"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <ListChecks className="h-6 w-6" />
          <span className="text-xs font-medium">Мои задачи</span>
        </button>
      </div>
    </nav>
  );
}
