"use client";

import * as React from "react";
import Image from "next/image";
import { Terminal, Server, LayoutDashboard, Rocket, Palette, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";

type TabId = "dashboard" | "servers" | "deployments" | "design";

interface ScreenshotItem {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  route: string;
  darkSrc: string;
  lightSrc: string;
  description: string;
}

const TABS: ScreenshotItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    route: "aethera://dashboard",
    darkSrc: "/screenshots/dashboard-dark.png",
    lightSrc: "/screenshots/dashboard-light.png",
    description: "High-density overview of your infrastructure, running services, and recent pipelines.",
  },
  {
    id: "servers",
    label: "Servers & Agents",
    icon: Server,
    route: "aethera://servers",
    darkSrc: "/screenshots/servers-dark.png",
    lightSrc: "/screenshots/servers-light.png",
    description: "Multi-server fleet connected via outbound-only mTLS agents with live hardware metrics.",
  },
  {
    id: "deployments",
    label: "Deploy Pipeline",
    icon: Rocket,
    route: "aethera://deployments/01a1075f",
    darkSrc: "/screenshots/phase4/09-deployment-live-dark.png",
    lightSrc: "/screenshots/phase4/34-deployment-detail-light.png",
    description: "Deterministic 9-stage deployment engine with real-time streaming logs and instant rollback.",
  },
  {
    id: "design",
    label: "Design Tokens",
    icon: Palette,
    route: "aethera://design",
    darkSrc: "/screenshots/design-dark.png",
    lightSrc: "/screenshots/design-light.png",
    description: "Subtle hairline borders, lime accents, and dense monospace typography with no bloat.",
  },
];

export function ScreenshotGallery() {
  const { resolved } = useTheme();
  const [activeTab, setActiveTab] = React.useState<TabId>("dashboard");
  const [previewTheme, setPreviewTheme] = React.useState<"dark" | "light">("dark");

  // Sync initial preview theme with system/site theme
  React.useEffect(() => {
    setPreviewTheme(resolved);
  }, [resolved]);

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];
  const imageSrc = previewTheme === "dark" ? currentTab.darkSrc : currentTab.lightSrc;

  return (
    <div className="w-full space-y-4">
      {/* Tab controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono transition-all duration-150 border cursor-pointer",
                  isActive
                    ? "bg-card border-lime text-lime font-semibold shadow-xs"
                    : "border-border/80 bg-card/40 text-muted-foreground hover:text-foreground hover:bg-card"
                )}
              >
                <Icon className="size-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Theme preview switch */}
        <div className="flex items-center gap-1.5 text-2xs font-mono text-muted-foreground">
          <span>Preview mode:</span>
          <div className="inline-flex border border-border p-0.5 bg-card/60">
            <button
              type="button"
              onClick={() => setPreviewTheme("dark")}
              className={cn(
                "px-2 py-0.5 transition-colors cursor-pointer flex items-center gap-1",
                previewTheme === "dark" ? "bg-card text-foreground border border-border/80 font-bold" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Moon className="size-3 text-info" />
              <span>Dark</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewTheme("light")}
              className={cn(
                "px-2 py-0.5 transition-colors cursor-pointer flex items-center gap-1",
                previewTheme === "light" ? "bg-card text-foreground border border-border/80 font-bold" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Sun className="size-3 text-warning" />
              <span>Light</span>
            </button>
          </div>
        </div>
      </div>

      {/* Browser mockup container */}
      <div className="relative border border-border bg-card/90 shadow-2xl overflow-hidden group">
        {/* Browser Topbar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface text-xs font-mono">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-border-strong inline-block" />
              <span className="size-2.5 rounded-full bg-border-strong inline-block" />
              <span className="size-2.5 rounded-full bg-border-strong inline-block" />
            </div>
            <div className="hidden sm:flex items-center gap-1 px-3 py-1 bg-card border border-border/80 text-2xs text-muted-foreground min-w-[280px]">
              <span className="text-lime">https://</span>
              <span>control.aethera.internal/</span>
              <span className="text-foreground">{activeTab}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-2xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-success animate-pulse inline-block" />
              <span>mTLS Connected</span>
            </span>
            <span className="font-mono text-lime border-l border-border pl-2.5">v0.2.1 · beta</span>
          </div>
        </div>

        {/* Screenshot display */}
        <div className="relative aspect-[16/9.8] w-full overflow-hidden bg-background">
          <Image
            key={`${imageSrc}-${previewTheme}`}
            src={imageSrc}
            alt={`Aethera Forge ${currentTab.label} interface`}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover object-top transition-all duration-300"
            priority={activeTab === "dashboard"}
          />
        </div>

        {/* Floating caption at bottom */}
        <div className="border-t border-border/80 bg-surface/95 backdrop-blur-xs px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-lime font-semibold">──</span>
            <span>{currentTab.description}</span>
          </div>
          <div className="text-2xs text-muted-foreground shrink-0">
            Rendered with 100% genuine application tokens
          </div>
        </div>
      </div>
    </div>
  );
}
