import * as React from "react";
import Link from "next/link";
import { ArrowRight, Terminal, Server, Layers, Shield, ExternalLink, Database, Globe } from "lucide-react";
import { Eyebrow } from "@/components/aethera/eyebrow";

export const metadata = {
  title: "Docs Overview · Architecture & Quick Reference",
  description: "Quick reference documentation for Aethera Forge v0.4.0 self-hosted infrastructure platform.",
};

export default function DocsIndexPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>AETHERA FORGE · v0.4.0 DOCUMENTATION</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Platform Architecture &amp; Quick Reference
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Welcome to the technical overview for Aethera Forge v0.4.0 (beta). Explore how the .NET 10 control plane,
          outbound mTLS Go 1.24 agents, WireGuard private mesh, PR preview engine, and encrypted S3/R2 backups fit together.
        </p>
      </div>

      {/* Dedicated Documentation Portal Callout */}
      <div className="border border-lime/30 bg-lime/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-mono text-2xs uppercase tracking-widest text-lime font-semibold">
            ── DEDICATED DOCUMENTATION &amp; ADRs
          </div>
          <p className="text-xs sm:text-sm text-foreground/90">
            This section provides a concise quick reference on the main presentation site. Full guides and Architecture
            Decision Records (ADRs 0001–0012) are maintained in the repository and dedicated documentation portal.
          </p>
        </div>
        <a
          href="https://github.com/MihaiM21/Aethera-Forge/tree/master/docs"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs border border-lime/40 bg-card text-lime hover:bg-card/80 transition-colors shrink-0"
        >
          <span>Browse /docs on GitHub</span>
          <ExternalLink className="size-3.5" />
        </a>
      </div>

      {/* Architecture Overview Diagram Card */}
      <div className="border border-border bg-card/60 p-6 sm:p-8 space-y-6">
        <h2 className="text-xl font-bold text-foreground">System Architecture (v0.4.0)</h2>
        <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
          Aethera consists of a centralized <strong className="text-foreground">Control Plane</strong> and one{" "}
          <strong className="text-foreground">Go Server Agent</strong> per managed host (including an auto-enrolled{" "}
          <code className="font-mono">local</code> agent in <code className="font-mono">network_mode: host</code> on the control plane machine),
          optionally linked by an encrypted <strong className="text-foreground">WireGuard Mesh</strong> (<code className="font-mono">aethera0</code>).
        </p>

        <div className="border border-border bg-surface p-4 sm:p-6 font-mono text-xs leading-relaxed text-muted-foreground space-y-4 overflow-x-auto">
          <div className="border border-lime/30 bg-lime/5 p-4 text-foreground">
            <div className="text-lime font-bold">┌─ CONTROL PLANE (/opt/aethera) ────────────────────────────────────┐</div>
            <div className="pl-4 py-2 space-y-1 text-2xs">
              <p>├── ASP.NET Core (.NET 10) REST API, SignalR Log Hub &amp; Job Engine</p>
              <p>├── Next.js Static Web UI (Port 8080 or HTTPS via Dynamic Traefik Route)</p>
              <p>├── PostgreSQL 17 (AES-256-GCM Encrypted Secrets, Durable Job Queue)</p>
              <p>├── Redis 7 (Pub/Sub &amp; Live Deployment Event Stream)</p>
              <p>├── Updater Daemon (/usr/local/bin/aethera · Self-Update &amp; DB Rollback)</p>
              <p>└── Internal CA (mTLS Gateway on Port 9443)</p>
            </div>
            <div className="text-lime font-bold">└───────────────────────────────────────────────────────────────────┘</div>
          </div>

          <div className="text-center text-lime font-bold">
            ▲ Outbound-only mTLS gRPC (Port 9443) · Typed Protobuf Command Allowlist
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border border-border bg-card p-4">
              <div className="text-foreground font-bold">Node A (Master + Build)</div>
              <p className="text-2xs text-muted-foreground mt-1">
                Go Agent (host net) · BuildKit Quota Container · Traefik Ingress · GHCR Push
              </p>
            </div>
            <div className="border border-border bg-card p-4">
              <div className="text-foreground font-bold">Node B (Worker)</div>
              <p className="text-2xs text-muted-foreground mt-1">
                Go Agent · Traefik (HTTP-01 / Cloudflare DNS-01) · Apps &amp; PR Previews
              </p>
            </div>
            <div className="border border-border bg-card p-4">
              <div className="text-foreground font-bold">Node C (Storage)</div>
              <p className="text-2xs text-muted-foreground mt-1">
                Go Agent · Private Mesh DBs (Postgres/Mongo/Redis) · AEB1 S3/R2 Backups
              </p>
            </div>
          </div>

          <div className="border border-border/80 bg-card/60 p-3 text-center text-2xs text-lime">
            ◄── WireGuard Full Mesh (aethera0 · 10.210.0.0/16 · UDP 51820) or Tailscale (tailscale0) ──►
          </div>
        </div>
      </div>

      {/* Quick Links Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          href="/docs/installation"
          className="border border-border bg-card/40 p-6 space-y-2 hover:border-lime/40 hover:bg-card transition-all"
        >
          <div className="flex items-center justify-between">
            <Terminal className="size-4 text-lime" />
            <ArrowRight className="size-3.5 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold text-foreground">Installation Guide</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Linux one-liner (`install.sh`), flags (`--acme-email`, `--host`, `--version`), ports (8080, 9443, 51820/udp), and 0.1 → 0.2 upgrades.
          </p>
        </Link>

        <Link
          href="/docs/servers"
          className="border border-border bg-card/40 p-6 space-y-2 hover:border-lime/40 hover:bg-card transition-all"
        >
          <div className="flex items-center justify-between">
            <Server className="size-4 text-lime" />
            <ArrowRight className="size-3.5 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold text-foreground">Multi-Server, Mesh &amp; Agents</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Server roles, automatic memory placement, remote BuildKit builds, WireGuard private mesh (`aethera0`), and private ports.
          </p>
        </Link>

        <Link
          href="/docs/applications"
          className="border border-border bg-card/40 p-6 space-y-2 hover:border-lime/40 hover:bg-card transition-all"
        >
          <div className="flex items-center justify-between">
            <Layers className="size-4 text-lime" />
            <ArrowRight className="size-3.5 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold text-foreground">Apps, Compose &amp; PR Previews</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Dockerfile, Compose from Git (`build:` &amp; per-service domains), EXPOSE auto-detection, and GitHub/GitLab PR preview environments.
          </p>
        </Link>

        <Link
          href="/docs/services"
          className="border border-border bg-card/40 p-6 space-y-2 hover:border-lime/40 hover:bg-card transition-all"
        >
          <div className="flex items-center justify-between">
            <Database className="size-4 text-lime" />
            <ArrowRight className="size-3.5 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold text-foreground">Services &amp; S3/R2 Backups</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            9 database/service YAML templates, client-side encrypted `AEB1` streaming backups to Cloudflare R2/S3, and 1-click restores.
          </p>
        </Link>

        <Link
          href="/docs/domains"
          className="border border-border bg-card/40 p-6 space-y-2 hover:border-lime/40 hover:bg-card transition-all"
        >
          <div className="flex items-center justify-between">
            <Globe className="size-4 text-lime" />
            <ArrowRight className="size-3.5 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold text-foreground">Domains, DNS-01 &amp; Proxy</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Automatic `sslip.io` &amp; wildcard domains, Cloudflare DNS-01 certificates, orange-cloud checks, redirects, and basic auth.
          </p>
        </Link>

        <Link
          href="/docs/cli"
          className="border border-border bg-card/40 p-6 space-y-2 hover:border-lime/40 hover:bg-card transition-all"
        >
          <div className="flex items-center justify-between">
            <Shield className="size-4 text-lime" />
            <ArrowRight className="size-3.5 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold text-foreground">Host CLI (`aethera`)</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Complete reference for `status`, `version`, `logs`, `update`, `backup`, `restore`, `reset-password`, and `backup-decrypt`.
          </p>
        </Link>
      </div>
    </div>
  );
}
