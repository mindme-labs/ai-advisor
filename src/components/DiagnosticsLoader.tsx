"use client";

import { useState, useEffect } from "react";
import { Bot, CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

const steps = [
  "Подключение к 1С:Бухгалтерия...",
  "Загрузка реестра дебиторов...",
  "Анализ оборачиваемости запасов...",
  "Проверка кассовых разрывов...",
  "Генерация AI-рекомендаций...",
];

interface DiagnosticsLoaderProps {
  onComplete: () => void;
}

export default function DiagnosticsLoader({
  onComplete,
}: DiagnosticsLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const duration = 4000;
    const interval = 50;
    const increment = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    const stepInterval = 4000 / steps.length;
    const timer = setInterval(() => {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }, stepInterval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 px-6">
      <div className="flex w-full max-w-sm flex-col items-center gap-8">
        <div className="flex h-20 w-20 animate-pulse items-center justify-center rounded-2xl bg-indigo-100">
          <Bot className="h-10 w-10 text-indigo-600" />
        </div>

        <div className="text-center">
          <h2 className="mb-2 text-xl font-bold text-slate-900">
            Диагностика бизнеса
          </h2>
          <p className="text-sm text-slate-500">
            Анализируем данные из вашей 1С...
          </p>
        </div>

        <div className="w-full">
          <Progress value={progress} className="h-2" />
          <p className="mt-2 text-right text-sm font-medium text-indigo-600">
            {Math.round(progress)}%
          </p>
        </div>

        <div className="w-full space-y-3">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              {i <= currentStep ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              ) : (
                <div className="h-4 w-4 shrink-0 rounded-full border-2 border-slate-200" />
              )}
              <span
                className={`text-sm ${
                  i <= currentStep ? "text-slate-700" : "text-slate-400"
                }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="w-full space-y-3 rounded-xl border border-slate-200 bg-white p-4">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    </div>
  );
}
