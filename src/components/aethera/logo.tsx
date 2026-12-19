import * as React from "react";
import { cn } from "@/lib/utils";

export interface AetheraLogoMarkProps extends React.SVGProps<SVGSVGElement> {
  /**
   * Visual style of the mark:
   * - `framed`: Square terminal frame with corner fiducial ticks (default, matches navbar/rail)
   * - `minimal`: Pure geometric Stacked Server Blades 'A' glyph without outer container box
   * - `solid`: High-contrast solid lime fill with dark glyph
   */
  variant?: "framed" | "minimal" | "solid";
}

/**
 * Aethera Forge geometric brand mark — Concept 07: Stacked Server Blades.
 *
 * Three horizontal 1U server blades stacked into an architectural "A" pyramid,
 * sliced by a diagonal pipeline vector in the middle tier.
 */
export function AetheraLogoMark({
  variant = "framed",
  className,
  ...props
}: AetheraLogoMarkProps) {
  if (variant === "minimal") {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn("size-7 shrink-0 text-lime", className)}
        {...props}
      >
        {/* Top Blade (Apex) */}
        <path
          d="M12.25 5.5H19.75L21.5 10H10.5L12.25 5.5Z"
          fill="currentColor"
        />
        {/* Middle Blade Left */}
        <path
          d="M9 13.5H16.75L15.25 18H7.25L9 13.5Z"
          fill="currentColor"
        />
        {/* Middle Blade Right (Pipeline Cut) */}
        <path
          d="M18.5 13.5H23L24.75 18H17L18.5 13.5Z"
          fill="currentColor"
          fillOpacity="0.82"
        />
        {/* Bottom Blade Left & Right Legs */}
        <path
          d="M5.75 21.5H12.25L10.5 26H4L5.75 21.5Z"
          fill="currentColor"
        />
        <path
          d="M19.75 21.5H26.25L28 26H21.5L19.75 21.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (variant === "solid") {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn("size-7 shrink-0", className)}
        {...props}
      >
        <rect width="32" height="32" className="fill-primary" />
        <rect
          x="0.5"
          y="0.5"
          width="31"
          height="31"
          className="stroke-primary-foreground/20"
          strokeWidth="1"
        />
        {/* Top Blade */}
        <path
          d="M12.75 7.5H19.25L20.75 11.25H11.25L12.75 7.5Z"
          className="fill-primary-foreground"
        />
        {/* Middle Blade */}
        <path
          d="M10 14H16.75L15.5 17.75H8.5L10 14Z"
          className="fill-primary-foreground"
        />
        <path
          d="M18.25 14H22L23.5 17.75H17L18.25 14Z"
          className="fill-primary-foreground"
          fillOpacity="0.82"
        />
        {/* Bottom Blade Legs */}
        <path
          d="M7.25 20.5H12.75L11.25 24.25H5.75L7.25 20.5Z"
          className="fill-primary-foreground"
        />
        <path
          d="M19.25 20.5H24.75L26.25 24.25H20.75L19.25 20.5Z"
          className="fill-primary-foreground"
        />
      </svg>
    );
  }

  // Default: "framed" — matches Aethera's sharp 1px bordered terminal aesthetic
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-7 shrink-0 text-lime", className)}
      {...props}
    >
      {/* Terminal surface background */}
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        className="fill-card stroke-current"
        strokeWidth="1"
      />

      {/* Inner technical grid / fiducial corner ticks */}
      <path
        d="M3.5 6.5V3.5H6.5M25.5 3.5H28.5V6.5M28.5 25.5V28.5H25.5M6.5 28.5H3.5V25.5"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1"
      />

      {/* Top Blade (Apex) */}
      <path
        d="M12.75 7.5H19.25L20.75 11.25H11.25L12.75 7.5Z"
        fill="currentColor"
      />

      {/* Middle Blade (Crossbar with diagonal telemetry cut) */}
      <path
        d="M10 14H16.75L15.5 17.75H8.5L10 14Z"
        fill="currentColor"
      />
      <path
        d="M18.25 14H22L23.5 17.75H17L18.25 14Z"
        fill="currentColor"
        fillOpacity="0.82"
      />

      {/* Bottom Blade (Split into Left & Right Legs of A) */}
      <path
        d="M7.25 20.5H12.75L11.25 24.25H5.75L7.25 20.5Z"
        fill="currentColor"
      />
      <path
        d="M19.25 20.5H24.75L26.25 24.25H20.75L19.25 20.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export interface AetheraLogoProps extends React.HTMLAttributes<HTMLDivElement> {
  markVariant?: AetheraLogoMarkProps["variant"];
  size?: "sm" | "md" | "lg";
  showBadge?: boolean;
}

/**
 * Full Aethera Forge brand lockup (Mark + Wordmark + FORGE mono badge).
 */
export function AetheraLogo({
  markVariant = "framed",
  size = "md",
  showBadge = true,
  className,
  ...props
}: AetheraLogoProps) {
  const markSizeClass =
    size === "sm" ? "size-6" : size === "lg" ? "size-9" : "size-7";
  const textSizeClass =
    size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base";

  return (
    <div
      className={cn("inline-flex items-center gap-2.5 group", className)}
      {...props}
    >
      <div className="relative flex items-center justify-center">
        {/* Subtle offset shadow plate on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-0.5 translate-y-0.5 bg-lime/20 opacity-0 transition-all duration-150 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:opacity-100"
        />
        <AetheraLogoMark
          variant={markVariant}
          className={cn(
            markSizeClass,
            "relative transition-transform duration-150 group-hover:scale-[1.03]"
          )}
        />
      </div>
      <div className="flex items-center gap-1.5">
        <span
          className={cn(
            "font-sans font-semibold tracking-tight text-foreground",
            textSizeClass
          )}
        >
          Aethera
        </span>
        {showBadge && (
          <span className="font-mono text-2xs uppercase tracking-widest text-lime px-1 py-0.2 border border-lime/30 bg-lime/10">
            Forge
          </span>
        )}
      </div>
    </div>
  );
}
