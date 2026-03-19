"use client";

import { Task, TaskStatus } from "@/types";
import { useTaskStore } from "@/store/useTaskStore";
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ImpactTag from "./ImpactTag";
import CopyDraftButton from "./CopyDraftButton";

const priorityConfig = {
  critical: {
    label: "Критично",
    badge: "bg-red-100 text-red-700 border-red-200",
    dot: "🔴",
  },
  high: {
    label: "Высокий",
    badge: "bg-orange-100 text-orange-700 border-orange-200",
    dot: "🟠",
  },
  medium: {
    label: "Средний",
    badge: "bg-yellow-100 text-yellow-700 border-yellow-200",
    dot: "🟡",
  },
  low: {
    label: "Низкий",
    badge: "bg-blue-100 text-blue-700 border-blue-200",
    dot: "🔵",
  },
};

const statusConfig: Record<
  TaskStatus,
  { label: string; icon: typeof Clock; color: string }
> = {
  new: { label: "Новые", icon: ArrowRight, color: "text-slate-500" },
  in_progress: { label: "В работе", icon: Clock, color: "text-blue-500" },
  resolved: { label: "Решены", icon: CheckCircle2, color: "text-emerald-500" },
  stuck: { label: "Зависли", icon: AlertTriangle, color: "text-amber-500" },
};

interface TaskCardProps {
  task: Task;
  showActions?: boolean;
}

export default function TaskCard({ task, showActions = true }: TaskCardProps) {
  const updateTaskStatus = useTaskStore((s) => s.updateTaskStatus);
  const config = priorityConfig[task.priority];

  return (
    <Card className="overflow-hidden border-slate-200 shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="p-4">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className={`shrink-0 text-xs font-medium ${config.badge}`}
            >
              {config.dot} {task.type}
            </Badge>
            {task.ignored && (
              <Badge
                variant="outline"
                className="shrink-0 border-red-300 bg-red-50 text-[10px] font-semibold text-red-600"
              >
                Без реакции
              </Badge>
            )}
          </div>
          <span className="shrink-0 text-xs text-slate-400">
            {new Date(task.date).toLocaleDateString("ru-RU", {
              day: "numeric",
              month: "short",
            })}
          </span>
        </div>

        <h3 className="mb-2 text-sm font-semibold leading-snug text-slate-900">
          {task.title}
        </h3>

        <div className="mb-3">
          <ImpactTag
            metric={task.impact_metric}
            direction={task.impact_direction}
            amount={task.impact_amount}
          />
        </div>

        <p className="mb-3 text-sm leading-relaxed text-slate-500">
          {task.description}
        </p>

        <div className="mb-3 rounded-lg border border-indigo-100 bg-indigo-50/50 p-3">
          <div className="mb-1 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
            <span className="text-xs font-medium text-indigo-600">
              AI-рекомендация
            </span>
          </div>
          <p className="text-xs leading-relaxed text-indigo-700/80">
            {task.ai_draft}
          </p>
        </div>

        {showActions && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {task.status === "new" && (
                <>
                  <Button
                    size="sm"
                    onClick={() => updateTaskStatus(task.id, "in_progress")}
                    className="h-11 flex-1 gap-1.5 rounded-lg bg-indigo-600 text-xs font-medium hover:bg-indigo-700"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                    Взять в работу
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateTaskStatus(task.id, "stuck")}
                    className="h-11 rounded-lg text-xs"
                  >
                    <Ban className="mr-1 h-3.5 w-3.5" />
                    Зависло
                  </Button>
                </>
              )}
              {task.status !== "new" && (() => {
                const current = statusConfig[task.status];
                const CurrentIcon = current.icon;
                return (
                  <Select
                    value={task.status}
                    onValueChange={(val) =>
                      updateTaskStatus(task.id, val as TaskStatus)
                    }
                  >
                    <SelectTrigger className="h-11 w-full rounded-lg text-xs">
                      <div className="flex items-center gap-2">
                        <CurrentIcon className={`h-3.5 w-3.5 ${current.color}`} />
                        <span>{current.label}</span>
                      </div>
                    </SelectTrigger>
                    <SelectContent align="start" alignItemWithTrigger={false}>
                      {Object.entries(statusConfig).map(([value, cfg]) => {
                        const Icon = cfg.icon;
                        return (
                          <SelectItem key={value} value={value}>
                            <Icon className={`h-3.5 w-3.5 ${cfg.color}`} />
                            {cfg.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                );
              })()}
            </div>

            {task.ai_full_text && (
              <CopyDraftButton text={task.ai_full_text} />
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
