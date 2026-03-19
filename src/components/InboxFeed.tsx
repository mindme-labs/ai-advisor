"use client";

import { useTaskStore } from "@/store/useTaskStore";
import TaskCard from "./TaskCard";
import FinancialSummaryPanel from "./FinancialSummaryPanel";
import { Inbox } from "lucide-react";

export default function InboxFeed() {
  const tasks = useTaskStore((s) => s.tasks);
  const newTasks = tasks
    .filter((t) => t.status === "new")
    .sort((a, b) => {
      if (a.ignored && !b.ignored) return -1;
      if (!a.ignored && b.ignored) return 1;
      return 0;
    });

  return (
    <div className="flex flex-col gap-4 pb-4">
      <FinancialSummaryPanel />

      <div>
        <h1 className="text-lg font-bold text-slate-900">
          Результаты стартовой диагностики
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Найдено проблем: {newTasks.length}
        </p>
      </div>

      {newTasks.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
            <Inbox className="h-8 w-8 text-emerald-600" />
          </div>
          <p className="text-sm font-medium text-slate-700">
            Все проблемы обработаны!
          </p>
          <p className="text-xs text-slate-400">
            Новые рекомендации появятся после обновления данных из 1С
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {newTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
