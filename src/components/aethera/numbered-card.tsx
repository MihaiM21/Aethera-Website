import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Square outlined card with a lime mono index (`01`), a title and a description.
 */
export function NumberedCard({
  index,
  title,
  description,
  children,
  className,
  as: Comp = "div",
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  index: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  as?: React.ElementType;
}) {
  return (
    <Comp
      data-slot="numbered-card"
      className={cn(
        "flex min-h-44 flex-col justify-between gap-6 p-6 text-card-foreground bg-card/60 backdrop-blur-xs border border-border/80",
        "transition-all duration-[var(--ae-duration-fast)] hover:border-lime/40 hover:bg-card/90",
        className,
      )}
      {...props}
    >
      <span className="ae-numbered__index font-mono text-xs font-semibold tracking-wider text-lime">{index}</span>
      <div className="flex flex-col gap-2">
        {children}
        <h3 className="text-base sm:text-lg leading-snug font-medium tracking-subheading text-foreground">{title}</h3>
        {description && (
          <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
    </Comp>
  );
}

export function NumberedCardGrid({
  className,
  columns = 4,
  ...props
}: React.ComponentProps<"div"> & { columns?: 2 | 3 | 4 }) {
  return (
    <div
      data-slot="numbered-card-grid"
      className={cn(
        "grid border-t border-l border-border bg-card/20 [&>*]:border-r [&>*]:border-b [&>*]:border-border",
        columns === 2 && "grid-cols-1 sm:grid-cols-2",
        columns === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
      {...props}
    />
  );
}
