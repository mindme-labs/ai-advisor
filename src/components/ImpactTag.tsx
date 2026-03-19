"use client";

import { useState } from "react";
import { ImpactMetric, ImpactDirection } from "@/types";
import { ArrowDown, ArrowUp } from "lucide-react";

interface ImpactTagProps {
  metric: ImpactMetric;
  direction: ImpactDirection;
  amount: number;
}

const metricLabels: Record<ImpactMetric, string> = {
  accounts_receivable: "Дебиторская задолженность",
  accounts_payable: "Кредиторская задолженность",
};

const metricShortLabels: Record<ImpactMetric, string> = {
  accounts_receivable: "дебиторской задолженности",
  accounts_payable: "кредиторской задолженности",
};

function formatAmount(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)} млн ₽`;
  }
  if (value >= 1_000) {
    return `${Math.round(value / 1_000)} тыс ₽`;
  }
  return `${value.toLocaleString("ru-RU")} ₽`;
}

export default function ImpactTag({ metric, direction, amount }: ImpactTagProps) {
  const [expanded, setExpanded] = useState(false);

  const isDecrease = direction === "decrease";
  const Icon = isDecrease ? ArrowDown : ArrowUp;

  const pillBg = isDecrease
    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
    : "bg-amber-50 text-amber-700 border-amber-200";

  const iconColor = isDecrease ? "text-emerald-600" : "text-amber-600";

  const sign = isDecrease ? "−" : "+";

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className={`inline-flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors active:opacity-80 ${pillBg}`}
        style={{ minHeight: 28 }}
      >
        <Icon className={`h-3 w-3 ${iconColor}`} />
        <span>{isDecrease ? "↓" : "↑"} {metricLabels[metric]}</span>
      </button>

      {expanded && (
        <div className="mt-1 ml-1 text-[11px] text-slate-500">
          {sign}{formatAmount(amount)} к {metricShortLabels[metric]}
        </div>
      )}
    </div>
  );
}
