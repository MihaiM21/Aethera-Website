import * as React from "react";
import { Check, Minus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusDot } from "./status-dot";

export type PipelineState = "pending" | "running" | "success" | "failed" | "skipped";

export type PipelineStep = {
  title: string;
  meta?: string;
  state: PipelineState;
  failure?: { reason: string; logTail?: string[] };
};

const cssState: Record<PipelineState, string> = {
  pending: "pending",
  running: "active",
  success: "done",
  failed: "failed",
  skipped: "skipped",
};

const stateLabel: Record<PipelineState, string> = {
  pending: "pending",
  running: "running",
  success: "done",
  failed: "failed",
  skipped: "skipped",
};

function StateMark({ state }: { state: PipelineState }) {
  const base = "inline-flex items-center gap-1 font-mono text-2xs uppercase tracking-[0.06em]";
  switch (state) {
    case "running":
      return (
        <span className={cn(base, "text-lime")}>
          <StatusDot tone="brand" live /> {stateLabel.running}
        </span>
      );
    case "success":
      return (
        <span className={cn(base, "text-success")}>
          <Check className="size-3" aria-hidden="true" /> {stateLabel.success}
        </span>
      );
    case "failed":
      return (
        <span className={cn(base, "text-danger")}>
          <X className="size-3" aria-hidden="true" /> {stateLabel.failed}
        </span>
      );
    case "skipped":
      return (
        <span className={cn(base, "text-muted-foreground")}>
          <Minus className="size-3" aria-hidden="true" /> {stateLabel.skipped}
        </span>
      );
    default:
      return <span className={cn(base, "text-muted-foreground")}>{stateLabel.pending}</span>;
  }
}

export function PipelineSteps({
  steps,
  className,
  onStepClick,
  activeStepIndex,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & {
  steps: PipelineStep[];
  onStepClick?: (index: number) => void;
  activeStepIndex?: number;
}) {
  return (
    <ol data-slot="pipeline-steps" className={cn("ae-pipeline", className)} {...props}>
      {steps.map((step, i) => {
        const isSelected = activeStepIndex === i;
        return (
          <li
            key={`${i}-${step.title}`}
            className={cn(
              "ae-pipeline__step cursor-pointer transition-colors duration-150 rounded-xs p-1.5 -ml-1.5 hover:bg-card/40",
              isSelected && "bg-card/80 border-l-2 border-lime pl-3"
            )}
            data-state={cssState[step.state]}
            onClick={() => onStepClick?.(i)}
          >
            <span className="ae-pipeline__index font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span
                  className={cn(
                    "ae-pipeline__title font-medium",
                    step.state === "pending" && "text-muted-foreground",
                    step.state === "skipped" && "text-muted-foreground line-through",
                    isSelected && "text-lime"
                  )}
                >
                  {step.title}
                </span>
                <StateMark state={step.state} />
              </div>
              {step.meta && <div className="ae-pipeline__meta font-mono text-2xs text-muted-foreground mt-0.5">{step.meta}</div>}
              {step.state === "failed" && step.failure && (
                <div
                  role="group"
                  aria-label={`${step.title} failure details`}
                  className="mt-3 border border-danger/50 bg-danger-soft p-2 text-2xs"
                >
                  <p className="text-danger font-medium">{step.failure.reason}</p>
                  {step.failure.logTail && step.failure.logTail.length > 0 && (
                    <pre className="ae-log overflow-x-auto border-t border-danger/30 mt-1 pt-1 font-mono text-muted-foreground">
                      {step.failure.logTail.join("\n")}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
