"use client";

import { useState, useCallback, useEffect, useSyncExternalStore } from "react";
import { useTaskStore } from "@/store/useTaskStore";
import Onboarding from "./Onboarding";
import DiagnosticsLoader from "./DiagnosticsLoader";
import InboxFeed from "./InboxFeed";
import TaskManager from "./TaskManager";
import BottomNav from "./BottomNav";
import { Bot, LogOut, User, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type Tab = "inbox" | "tasks";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export default function AppShell() {
  const {
    userName,
    hasSeenOnboarding,
    hasDiagnosticsComplete,
    setOnboardingSeen,
    setDiagnosticsComplete,
    simulateSync,
    logout,
  } = useTaskStore();

  const [activeTab, setActiveTab] = useState<Tab>("inbox");
  const [isLoading, setIsLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (mounted && hasDiagnosticsComplete) {
      simulateSync();
    }
  }, [mounted, hasDiagnosticsComplete, simulateSync]);

  const handleOnboardingComplete = useCallback(() => {
    setOnboardingSeen();
    setIsLoading(true);
  }, [setOnboardingSeen]);

  const handleDiagnosticsComplete = useCallback(() => {
    setDiagnosticsComplete();
    setIsLoading(false);
  }, [setDiagnosticsComplete]);

  const handleRefresh = useCallback(() => {
    setSyncing(true);
    setTimeout(() => {
      simulateSync();
      setSyncing(false);
    }, 800);
  }, [simulateSync]);

  if (!mounted) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-slate-50">
        <div className="animate-pulse">
          <Bot className="h-10 w-10 text-indigo-300" />
        </div>
      </div>
    );
  }

  if (!hasSeenOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (isLoading || !hasDiagnosticsComplete) {
    return <DiagnosticsLoader onComplete={handleDiagnosticsComplete} />;
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-900">AI-Агент</h1>
              <p className="text-[10px] text-slate-400">
                Оборотный капитал
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              disabled={syncing}
              className="h-8 w-8 p-0 text-slate-400 hover:text-slate-600"
            >
              <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
            </Button>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100">
              <User className="h-3.5 w-3.5 text-indigo-600" />
            </div>
            <span className="text-xs text-slate-500">{userName}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="h-8 w-8 p-0 text-slate-400 hover:text-slate-600"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 pb-20">
        {activeTab === "inbox" ? <InboxFeed /> : <TaskManager />}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
