import * as React from "react";
import Link from "next/link";
import { MessageSquare, Terminal, Heart, Shield, Code, Cpu } from "lucide-react";
import { Github } from "@/components/icons/github";
import { AetheraLogo, AetheraLogoMark } from "@/components/aethera/logo";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { TerminalCard } from "@/components/aethera/terminal-card";

export const metadata = {
  title: "About · Turn One & Aethera Forge",
  description: "The origin story of Aethera Forge: built for Turn One infrastructure and open-sourced for the self-hosted community.",
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <Eyebrow>ABOUT THE PROJECT</Eyebrow>
        <h1 className="text-4xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Built for developers who own their infrastructure.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Aethera Forge originated from a simple conviction: deploying your software on your own servers
          should be as frictionless as managed clouds, without giving away sovereignty or paying endless monthly taxes.
        </p>
      </div>

      {/* The Turn One Origin Story */}
      <div className="border border-border bg-card/60 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-lime font-mono text-xs font-semibold uppercase tracking-wider">
          <Terminal className="size-4" />
          <span>The Turn One Connection</span>
        </div>
        <h2 className="text-2xl font-bold text-foreground">Tested in Real Production Fire</h2>
        <div className="space-y-4 text-xs sm:text-sm text-foreground/80 leading-relaxed">
          <p>
            Aethera Forge wasn&apos;t conceived as a theoretical marketing exercise. It was engineered directly to
            power the infrastructure behind <strong className="text-foreground">Turn One</strong>—orchestrating
            frontend web apps, T1API backend services, time-series telemetry pipelines (InfluxDB, Grafana, Prometheus),
            and production PostgreSQL, MongoDB, and Redis workloads across multiple Linux servers connected over a private WireGuard mesh.
          </p>
          <p>
            When existing solutions struggled with unreliable SSH connectivity, high overhead, or cumbersome
            migration paths, we engineered a dedicated outbound-only Go agent protocol with mutual TLS (mTLS)
            and a resilient .NET 10 control plane.
          </p>
          <p>
            Seeing how transformative this stack was for Turn One, creator <strong className="text-foreground">Mihai M.</strong> decided
            to release Aethera Forge to the world as an unencumbered, free, open-source platform under the Apache 2.0 license.
          </p>
        </div>
      </div>

      {/* Creator Card */}
      <div className="border border-border bg-card/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="font-mono text-2xs text-lime uppercase tracking-widest">Creator & Maintainer</div>
          <h3 className="text-xl font-bold text-foreground">Mihai M.</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Systems architect, backend engineer, and open-source enthusiast behind Turn One and Aethera Forge.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://github.com/MihaiM21"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs border border-border bg-card hover:border-lime/40 transition-colors text-foreground"
          >
            <Github className="size-3.5" />
            <span>GitHub Profile</span>
          </a>
        </div>
      </div>

      {/* Architectural Tenets */}
      <div className="space-y-6">
        <Eyebrow>CORE PHILOSOPHY</Eyebrow>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="border border-border bg-card/60 p-5 space-y-2.5">
            <Shield className="size-5 text-lime" />
            <h4 className="font-semibold text-foreground">Radical Ownership</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No telemetry, no remote killswitches, no phoning home. When you run Aethera, you are the sole master.
            </p>
          </div>

          <div className="border border-border bg-card/60 p-5 space-y-2.5">
            <Code className="size-5 text-lime" />
            <h4 className="font-semibold text-foreground">Crafted Aesthetics</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              High density, hairline borders, monospace clarity, and zero animations that waste developer time.
            </p>
          </div>

          <div className="border border-border bg-card/60 p-5 space-y-2.5">
            <Cpu className="size-5 text-lime" />
            <h4 className="font-semibold text-foreground">Zero Overhead</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Native compiled Go agents consuming &lt; 20MB of RAM. The server&apos;s resources belong to your applications.
            </p>
          </div>
        </div>
      </div>

      {/* Brand & Visual Identity */}
      <div className="space-y-6">
        <Eyebrow>BRAND &amp; SYMBOLISM</Eyebrow>
        <div className="border border-border bg-card/50 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border pb-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-xl font-bold text-foreground">The Æ-Forge Monogram</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Forged on a 32×32 geometric grid with zero corner radius and 1px hairline fiducials.
                The mark fuses an architectural <strong className="text-foreground">Æ</strong> ligature,
                a flat <strong className="text-foreground">anvil crown</strong> with dual server-blade crossbars,
                and an active <strong className="text-lime">control-plane mesh node</strong> at the upper terminal vector.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href="/logo-mark.png"
                download
                className="px-3 py-1.5 font-mono text-2xs uppercase tracking-wider border border-lime/40 bg-lime/10 hover:bg-lime/20 text-lime transition-colors"
              >
                Mark (.png · 2048px)
              </a>
              <a
                href="/logo-mark-transparent.png"
                download
                className="px-3 py-1.5 font-mono text-2xs uppercase tracking-wider border border-border hover:border-lime/40 bg-card text-foreground transition-colors"
              >
                Glyph Only (.png)
              </a>
              <a
                href="/logo-dark.png"
                download
                className="px-3 py-1.5 font-mono text-2xs uppercase tracking-wider border border-border hover:border-lime/40 bg-card text-foreground transition-colors"
              >
                Lockup (.png)
              </a>
              <a
                href="/logo-mark.svg"
                download
                className="px-3 py-1.5 font-mono text-2xs uppercase tracking-wider border border-border hover:border-lime/40 bg-card text-muted-foreground hover:text-foreground transition-colors"
              >
                .svg
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border border-border bg-background/80 p-5 flex flex-col items-center justify-center gap-3 ae-grid-bg">
              <AetheraLogoMark variant="framed" className="size-12" />
              <span className="font-mono text-2xs text-muted-foreground uppercase tracking-widest">
                01 · Framed Terminal
              </span>
            </div>
            <div className="border border-border bg-background/80 p-5 flex flex-col items-center justify-center gap-3 ae-grid-bg">
              <AetheraLogoMark variant="minimal" className="size-12" />
              <span className="font-mono text-2xs text-muted-foreground uppercase tracking-widest">
                02 · Minimal Glyph
              </span>
            </div>
            <div className="border border-border bg-background/80 p-5 flex flex-col items-center justify-center gap-3 ae-grid-bg">
              <AetheraLogoMark variant="solid" className="size-12" />
              <span className="font-mono text-2xs text-muted-foreground uppercase tracking-widest">
                03 · High-Contrast Solid
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Community Links */}
      <div className="border-t border-border pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Heart className="size-4 text-danger fill-danger" />
          <span>Contributions, documentation improvements, and bug fixes welcome.</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/MihaiM21/Aethera-Forge/blob/master/CONTRIBUTING.md"
            target="_blank"
            rel="noreferrer"
            className="text-lime hover:underline"
          >
            Contributing Guide →
          </a>
        </div>
      </div>
    </div>
  );
}
