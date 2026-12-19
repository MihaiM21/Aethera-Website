"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Terminal,
  Server,
  Layers,
  Rocket,
  Globe,
  Key,
  Shield,
  Database,
  ArrowLeftRight,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const DOCS_NAV = [
  {
    group: "Getting Started",
    items: [
      { title: "Documentation Overview", href: "/docs", icon: BookOpen },
      { title: "Installation Guide", href: "/docs/installation", icon: Terminal },
      { title: "5-Minute Quickstart", href: "/docs/quickstart", icon: Rocket },
      { title: "Coolify Migration Guide", href: "/docs/migration", icon: ArrowLeftRight },
    ],
  },
  {
    group: "Workloads & Fleet",
    items: [
      { title: "Apps, Compose & Previews", href: "/docs/applications", icon: Layers },
      { title: "Deployment Pipeline (01-09)", href: "/docs/deployments", icon: Rocket },
      { title: "Multi-Server, Mesh & Agents", href: "/docs/servers", icon: Server },
      { title: "Services & S3/R2 Backups", href: "/docs/services", icon: Database },
      { title: "Domains, DNS-01 & Proxy", href: "/docs/domains", icon: Globe },
      { title: "Secrets, Alerts & Tasks", href: "/docs/secrets", icon: Key },
    ],
  },
  {
    group: "Operations & Reference",
    items: [
      { title: "Host CLI Command (`aethera`)", href: "/docs/cli", icon: Terminal },
      { title: "Security Architecture", href: "/security", icon: Shield },
    ],
  },
];

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Sticky Sidebar */}
        <aside className="lg:col-span-3 border border-border bg-card/60 p-4 sm:p-5 backdrop-blur-xs lg:sticky lg:top-20 space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="font-mono text-2xs uppercase tracking-widest text-lime">── QUICK DOCS</span>
            <span className="font-mono text-2xs text-muted-foreground">v0.2.1</span>
          </div>

          <nav className="space-y-6">
            {DOCS_NAV.map((group) => (
              <div key={group.group} className="space-y-2">
                <div className="font-mono text-2xs uppercase tracking-wider text-muted-foreground font-semibold">
                  {group.group}
                </div>
                <ul className="space-y-1">
                  {group.items.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center gap-2 px-2.5 py-1.5 text-xs font-mono transition-colors rounded-xs",
                            isActive
                              ? "bg-card border-l-2 border-lime text-lime font-bold shadow-xs"
                              : "text-muted-foreground hover:text-foreground hover:bg-card/40"
                          )}
                        >
                          <Icon className="size-3.5 shrink-0" />
                          <span className="truncate">{item.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="border-t border-border pt-4 space-y-2">
            <div className="font-mono text-2xs text-muted-foreground">
              Full technical docs &amp; ADRs (0001–0012):
            </div>
            <a
              href="https://github.com/MihaiM21/Aethera-Forge/tree/master/docs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-lime hover:underline"
            >
              <span>GitHub /docs Repository</span>
              <ExternalLink className="size-3" />
            </a>
          </div>
        </aside>

        {/* Right Main Content Area */}
        <article className="lg:col-span-9 min-w-0">{children}</article>
      </div>
    </div>
  );
}
