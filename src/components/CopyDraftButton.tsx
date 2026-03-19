"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CopyDraftButtonProps {
  text: string;
}

export default function CopyDraftButton({ text }: CopyDraftButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleCopy}
      className="h-10 w-full justify-start gap-2 rounded-lg text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-700"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-500" />
          <span className="text-emerald-600">Текст скопирован</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>Скопировать текст</span>
        </>
      )}
    </Button>
  );
}
