"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyButton({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? "Copied to clipboard" : "Copy to clipboard"}
      className={cn(
        "inline-flex items-center justify-center size-7 text-muted-foreground hover:text-foreground border border-border bg-card/60 hover:bg-card transition-colors duration-150 cursor-pointer",
        copied && "text-lime border-lime/40",
        className
      )}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </button>
  );
}

export function CodeBlock({
  code,
  language = "bash",
  filename,
  className,
}: {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}) {
  return (
    <div className={cn("ae-terminal text-left overflow-hidden border border-border bg-card/80", className)}>
      <div className="ae-terminal__bar flex items-center justify-between px-3 py-2 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <span className="ae-terminal__dots flex gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-border-strong inline-block" />
            <span className="size-2 rounded-full bg-border-strong inline-block" />
            <span className="size-2 rounded-full bg-border-strong inline-block" />
          </span>
          <span className="font-mono text-2xs text-muted-foreground tracking-wider uppercase">
            {filename || language}
          </span>
        </div>
        <CopyButton text={code} />
      </div>
      <div className="p-4 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-foreground/90 selection:bg-lime/20">
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
