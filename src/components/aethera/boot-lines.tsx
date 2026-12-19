"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const DEFAULT_BOOT_LINES = [
  "connecting to control plane",
  "discovering servers and agents (mTLS)",
  "verifying cryptographic boundaries",
  "loading workspace configurations",
  "ready",
];

export function BootLines({
  lines = DEFAULT_BOOT_LINES,
  onComplete,
  className,
}: {
  lines?: string[];
  onComplete?: () => void;
  className?: string;
}) {
  const [visibleCount, setVisibleCount] = React.useState(1);

  React.useEffect(() => {
    if (visibleCount < lines.length) {
      const timer = setTimeout(() => {
        setVisibleCount((c) => c + 1);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, lines.length, onComplete]);

  return (
    <div className={cn("font-mono text-xs sm:text-sm space-y-1.5 leading-relaxed", className)}>
      {lines.slice(0, visibleCount).map((line, idx) => {
        const isLast = idx === lines.length - 1;
        return (
          <div key={idx} className="flex items-center gap-2">
            {isLast ? (
              <span className="text-lime font-bold">▮</span>
            ) : (
              <span className="text-muted-foreground">[ <span className="text-lime font-medium">ok</span> ]</span>
            )}
            <span className={cn(isLast ? "text-lime font-semibold" : "text-foreground/90")}>
              {line}
            </span>
          </div>
        );
      })}
    </div>
  );
}
