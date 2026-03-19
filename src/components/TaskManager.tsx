"use client";

import { useTaskStore } from "@/store/useTaskStore";
import TaskCard from "./TaskCard";
import { TaskStatus } from "@/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Inbox,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ListChecks,
} from "lucide-react";

const tabConfig: { value: TaskStatus; label: string; icon: typeof Inbox }[] = [
  { value: "new", label: "Новые", icon: Inbox },
  { value: "in_progress", label: "В работе", icon: Clock },
  { value: "resolved", label: "Решены", icon: CheckCircle2 },
  { value: "stuck", label: "Зависли", icon: AlertTriangle },
];

export default function TaskManager() {
  const tasks = useTaskStore((s) => s.tasks);

  const getCount = (status: TaskStatus) =>
    tasks.filter((t) => t.status === status).length;

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Мои задачи</h1>
        <p className="mt-1 text-sm text-slate-500">
          Всего задач: {tasks.length}
        </p>
      </div>

      <Tabs defaultValue="new" className="w-full">
        <TabsList className="grid !h-auto w-full grid-cols-4 bg-slate-100 p-1 rounded-xl">
          {tabConfig.map(({ value, label, icon: Icon }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="!h-auto flex flex-col items-center gap-0.5 rounded-lg px-1 py-2.5 text-[10px] text-slate-500 data-active:bg-white data-active:text-indigo-600 data-active:shadow-sm"
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
              <span className="text-xs font-bold">{getCount(value)}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabConfig.map(({ value }) => {
          const filtered = tasks.filter((t) => t.status === value);
          return (
            <TabsContent key={value} value={value} className="mt-4">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                    <ListChecks className="h-7 w-7 text-slate-400" />
                  </div>
                  <p className="text-sm text-slate-400">
                    Нет задач в этом статусе
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {filtered.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
