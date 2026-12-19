import * as React from "react";
import Link from "next/link";
import { MessageSquare, Terminal } from "lucide-react";
import { Github } from "@/components/icons/github";
import { AetheraLogo } from "@/components/aethera/logo";
import { StatusDot } from "@/components/aethera/status-dot";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 text-card-foreground">
      {/* Upper Status Line */}
      <div className="border-b border-border/60 py-2.5 px-4 sm:px-6 lg:px-8 text-xs font-mono text-muted-foreground flex flex-wrap items-center justify-between gap-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <StatusDot tone="brand" live />
          <span>Aethera Engine: v0.2.1 (beta) · Open Source Core</span>
        </div>
        <div className="flex items-center gap-4 text-2xs uppercase tracking-wider">
          <span>Self-Hosted</span>
          <span>·</span>
          <span>WireGuard Mesh</span>
          <span>·</span>
          <span>Zero Lock-In</span>
          <span>·</span>
          <span>Apache 2.0</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-flex" aria-label="Aethera Forge Home">
              <AetheraLogo />
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
              Self-hosted infrastructure and modern deployment platform for running applications,
              databases, and containers on your own servers with total autonomy.
            </p>
            <div className="text-2xs font-mono text-muted-foreground border-l-2 border-lime/60 pl-2.5 py-0.5 space-y-1">
              <p>Designed and built by <span className="text-foreground font-medium">Mihai M.</span></p>
              <p>Engineered for <span className="text-foreground font-medium">Turn One</span> infrastructure.</p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/MihaiM21/Aethera-Forge"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-border hover:border-lime/40 bg-card hover:bg-card/80 transition-colors"
              >
                <Github className="size-3.5" />
                <span>Source Code</span>
              </a>
              <a
                href="https://discord.gg"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-border hover:border-lime/40 bg-card hover:bg-card/80 transition-colors"
              >
                <MessageSquare className="size-3.5" />
                <span>Discord</span>
              </a>
            </div>
          </div>

          {/* Links Column 1: Product */}
          <div className="space-y-3">
            <div className="font-mono text-2xs font-semibold uppercase tracking-widest text-lime">
              ── Product
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/features" className="text-muted-foreground hover:text-foreground transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/get-started" className="text-muted-foreground hover:text-foreground transition-colors">
                  Get Started
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pricing (Free & OSS)
                </Link>
              </li>
              <li>
                <Link href="/docs/migration" className="text-muted-foreground hover:text-foreground transition-colors">
                  Migrate from Coolify
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Documentation */}
          <div className="space-y-3">
            <div className="font-mono text-2xs font-semibold uppercase tracking-widest text-lime">
              ── Docs
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/docs" className="text-muted-foreground hover:text-foreground transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/docs/installation" className="text-muted-foreground hover:text-foreground transition-colors">
                  Installation Guide
                </Link>
              </li>
              <li>
                <Link href="/docs/applications" className="text-muted-foreground hover:text-foreground transition-colors">
                  Deploy Applications
                </Link>
              </li>
              <li>
                <Link href="/docs/servers" className="text-muted-foreground hover:text-foreground transition-colors">
                  Server Agents & mTLS
                </Link>
              </li>
              <li>
                <Link href="/docs/cli" className="text-muted-foreground hover:text-foreground transition-colors">
                  CLI Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Legal & Community */}
          <div className="space-y-3">
            <div className="font-mono text-2xs font-semibold uppercase tracking-widest text-lime">
              ── Project
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About & Turn One
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                  Blog & Releases
                </Link>
              </li>
              <li>
                <Link href="/security" className="text-muted-foreground hover:text-foreground transition-colors">
                  Security
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <p>© {new Date().getFullYear()} Aethera Forge Contributors. Licensed under Apache 2.0.</p>
          <div className="flex items-center gap-4 text-2xs">
            <span>Geist Sans / Geist Mono</span>
            <span>·</span>
            <span>Zero Tracking</span>
            <span>·</span>
            <span className="text-lime">Free Forever</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
