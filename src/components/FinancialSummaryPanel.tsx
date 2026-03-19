"use client";

import { useTaskStore } from "@/store/useTaskStore";
import { HealthIndex } from "@/types";
import { TrendingDown, TrendingUp, CalendarClock } from "lucide-react";

const healthConfig: Record<
  HealthIndex,
  { label: string; bg: string; text: string; border: string; panelBg: string }
> = {
  fine: {
    label: "В норме",
    bg: "bg-emerald-500",
    text: "text-white",
    border: "border-emerald-200",
    panelBg: "bg-gradient-to-br from-emerald-50/80 to-white",
  },
  issues: {
    label: "Есть вопросы",
    bg: "bg-amber-500",
    text: "text-white",
    border: "border-amber-200",
    panelBg: "bg-gradient-to-br from-amber-50/80 to-white",
  },
  risky: {
    label: "Риск",
    bg: "bg-red-500",
    text: "text-white",
    border: "border-red-200",
    panelBg: "bg-gradient-to-br from-red-50/80 to-white",
  },
};

function formatCurrency(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)} млн`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(0)} тыс`;
  }
  return value.toLocaleString("ru-RU");
}

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export default function FinancialSummaryPanel() {
  const snapshot = useTaskStore((s) => s.dailySnapshot);
  const health = healthConfig[snapshot.health_index];

  const nearest = snapshot.upcoming_payments.length > 0
    ? snapshot.upcoming_payments.reduce((a, b) =>
        new Date(a.due_date) <= new Date(b.due_date) ? a : b
      )
    : null;

  const nearestDays = nearest ? daysUntil(nearest.due_date) : null;

  return (
    <div
      className={`rounded-2xl border ${health.border} ${health.panelBg} p-4 shadow-sm`}
    >
      <div className="grid grid-cols-3 gap-3 max-[380px]:grid-cols-1 max-[380px]:gap-2">
        <div className="flex flex-col items-center gap-1 max-[380px]:flex-row max-[380px]:justify-between max-[380px]:px-1">
          <div className="flex items-center gap-1.5">
            <TrendingDown className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
              ДЗ
            </span>
          </div>
          <span className="text-base font-bold tabular-nums text-slate-900">
            {formatCurrency(snapshot.accounts_receivable)} ₽
          </span>
        </div>

        <div className="flex flex-col items-center gap-1 max-[380px]:flex-row max-[380px]:justify-between max-[380px]:px-1">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
              КЗ
            </span>
          </div>
          <span className="text-base font-bold tabular-nums text-slate-900">
            {formatCurrency(snapshot.accounts_payable)} ₽
          </span>
        </div>

        <div className="flex flex-col items-center gap-1 max-[380px]:flex-row max-[380px]:justify-between max-[380px]:px-1">
          <div className="flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
              Платёж
            </span>
          </div>
          <span className="text-base font-bold tabular-nums text-slate-900">
            {nearest
              ? `${formatCurrency(nearest.amount)} ₽`
              : "—"}
          </span>
          {nearestDays !== null && (
            <span className="text-[10px] text-slate-400 max-[380px]:ml-1">
              через {nearestDays} дн.
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${health.bg} ${health.text}`}
        >
          {health.label}
        </span>
        <span className="text-[10px] text-slate-400">
          Данные за {new Date(snapshot.sync_date).toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>
    </div>
  );
}
