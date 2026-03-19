"use client";

import { useSyncExternalStore } from "react";
import { useTaskStore } from "@/store/useTaskStore";
import LoginScreen from "@/components/LoginScreen";
import AppShell from "@/components/AppShell";
import { Bot } from "lucide-react";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Home() {
  const isAuthenticated = useTaskStore((s) => s.isAuthenticated);
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!mounted) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-slate-50">
        <div className="animate-pulse">
          <Bot className="h-10 w-10 text-indigo-300" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return <AppShell />;
}
