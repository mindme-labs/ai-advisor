"use client";

import { useState } from "react";
import { Bot, Brain, Plug, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    icon: Brain,
    title: "Умная диагностика",
    text: "Хватит смотреть в сложные дашборды. AI-агент сам найдет проблемы в финансах.",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: Bot,
    title: "Готовые решения",
    text: "Получайте готовые решения: кому позвонить, кому дать скидку, чтобы избежать кассового разрыва.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Plug,
    title: "Интеграция с 1С",
    text: "Подключите вашу 1С:Бухгалтерию прямо сейчас для проведения бесплатной стартовой диагностики.",
    color: "bg-amber-100 text-amber-600",
  },
];

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const isLastSlide = currentSlide === slides.length - 1;
  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 px-6">
      <div className="flex w-full max-w-sm flex-col items-center gap-8">
        <div
          className={`flex h-24 w-24 items-center justify-center rounded-3xl ${slide.color}`}
        >
          <Icon className="h-12 w-12" />
        </div>

        <div className="flex min-h-[140px] flex-col items-center gap-3 text-center">
          <h2 className="text-xl font-bold text-slate-900">{slide.title}</h2>
          <p className="text-base leading-relaxed text-slate-500">
            {slide.text}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentSlide
                  ? "w-8 bg-indigo-600"
                  : "w-2 bg-slate-300"
              }`}
            />
          ))}
        </div>

        <div className="flex w-full gap-3">
          {currentSlide > 0 && (
            <Button
              variant="outline"
              onClick={() => setCurrentSlide((s) => s - 1)}
              className="h-12 flex-1 rounded-xl"
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Назад
            </Button>
          )}
          {isLastSlide ? (
            <Button
              onClick={onComplete}
              className="h-12 flex-1 rounded-xl bg-indigo-600 text-base font-medium hover:bg-indigo-700"
            >
              <Plug className="mr-2 h-4 w-4" />
              Подключить 1С и запустить диагностику
            </Button>
          ) : (
            <Button
              onClick={() => setCurrentSlide((s) => s + 1)}
              className="h-12 flex-1 rounded-xl bg-indigo-600 text-base font-medium hover:bg-indigo-700"
            >
              Далее
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
