import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Terminal-window card: three dots, a centred `aethera://path` title, an
 * optional right-hand label, and an offset shadow plate.
 */
export function TerminalCard({
  path,
  label,
  plate = true,
  className,
  bodyClassName,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  path: string;
  label?: React.ReactNode;
  plate?: boolean;
  bodyClassName?: string;
}) {
  return (
    <section
      data-slot="terminal-card"
      aria-label={`aethera://${path}`}
      className={cn(
        "ae-terminal",
        plate ? "mr-[var(--ae-plate-offset-x)] mb-[var(--ae-plate-offset-y)]" : "before:hidden",
        className,
      )}
      {...props}
    >
      <div className="ae-terminal__bar">
        <span className="ae-terminal__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ae-terminal__title">aethera://{path}</span>
        <span className="ae-terminal__index">{label}</span>
      </div>
      <div className={cn("ae-terminal__body", bodyClassName)}>{children}</div>
    </section>
  );
}
