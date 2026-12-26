import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Terminal,
  Server,
  ShieldCheck,
  Zap,
  RotateCcw,
  Layers,
  Database,
  Lock,
  Cpu,
  Globe,
  CheckCircle2,
  Boxes,
  Network,
  GitPullRequest,
  Archive,
  Bell,
} from "lucide-react";
import { Github } from "@/components/icons/github";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { TerminalCard } from "@/components/aethera/terminal-card";
import { NumberedCard, NumberedCardGrid } from "@/components/aethera/numbered-card";
import { CopyButton } from "@/components/aethera/copy-button";
import { BootLines } from "@/components/aethera/boot-lines";
import { StatusDot } from "@/components/aethera/status-dot";
import { FadeIn } from "@/components/animations/fade-in";
import { ScreenshotGallery } from "@/components/home/screenshot-gallery";
import { PipelineShowcase } from "@/components/home/pipeline-showcase";

const INSTALL_CMD_SHORT =
  "curl -fsSL https://github.com/MihaiM21/aethera-forge/releases/latest/download/install.sh | sudo bash";

const INSTALL_CMD_FULL =
  "curl -fsSL https://github.com/MihaiM21/aethera-forge/releases/latest/download/install.sh | sudo bash -s -- --admin-email you@example.com --host aethera.example.com --acme-email you@example.com";

const TEMPLATE_SERVICES = [
  { name: "PostgreSQL 17", category: "Relational DB", icon: Database, note: "pg_dump -Fc S3/R2 backup ready" },
  { name: "Redis 7", category: "In-Memory Cache", icon: Zap, note: "AOF enabled + optional RDB snapshots" },
  { name: "MongoDB", category: "Document Store", icon: Database, note: "mongodump --archive --gzip backups" },
  { name: "MySQL", category: "Relational DB", icon: Database, note: "Single-transaction dump & restore" },
  { name: "MariaDB", category: "Relational DB", icon: Database, note: "Transactional mariadb-dump support" },
  { name: "MinIO (PGSTY Silo)", category: "S3 Object Store", icon: Boxes, note: "pgsty/silo maintained community build" },
  { name: "Grafana", category: "Observability UI", icon: Layers, note: "Auto-assigned HTTP domain route" },
  { name: "Prometheus", category: "Metrics Engine", icon: Cpu, note: "Bind-mount config under /var/lib/aethera" },
  { name: "InfluxDB 2", category: "Time-Series DB", icon: Database, note: "High-throughput telemetry storage" },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <FadeIn delay={0.1}>
                <div className="flex flex-wrap items-center gap-3">
                  <Eyebrow>SELF-HOSTED INFRASTRUCTURE</Eyebrow>
                  <Link
                    href="/blog/aethera-0-4-github-app-terminal-coolify-import"
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-2xs font-mono border border-lime/40 bg-lime/10 text-lime hover:bg-lime/15 transition-colors"
                  >
                    <span>NEW: v0.4.0 Beta · GitHub App, Web Terminal &amp; Coolify Import</span>
                    <ArrowRight className="size-3" />
                  </Link>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-bold tracking-display leading-[1.05] text-foreground">
                  Your infrastructure,{" "}
                  <span className="text-lime block sm:inline">under control.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.3}>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Open-source self-hosted deployment and infrastructure management platform. Deploy from Git,
                  Dockerfiles, and Compose across multiple servers with an agent-managed WireGuard private mesh,
                  PR preview environments, and encrypted S3/R2 backups.
                </p>
              </FadeIn>

              {/* Install CLI Snippet */}
              <FadeIn delay={0.4}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <div className="flex-1 flex items-center justify-between border border-border bg-card/80 px-4 py-2.5 font-mono text-xs text-foreground shadow-xs min-w-0">
                    <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap">
                      <span className="text-lime select-none font-bold">$</span>
                      <span className="text-foreground font-mono">{INSTALL_CMD_SHORT}</span>
                    </div>
                    <CopyButton text={INSTALL_CMD_FULL} className="shrink-0 ml-2" />
                  </div>
                  <Link
                    href="/get-started"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-wider bg-primary hover:bg-primary-hover text-primary-foreground font-semibold transition-colors duration-150 shrink-0"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </FadeIn>

              {/* Badges / Micro Meta */}
              <FadeIn delay={0.5}>
                <div className="flex flex-wrap items-center gap-y-2 gap-x-6 pt-2 text-xs font-mono text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-lime" />
                    <span>Apache 2.0 Open Source</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-lime" />
                    <span>Outbound-Only mTLS Agents</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-lime" />
                    <span>WireGuard Private Mesh</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-lime" />
                    <span>Encrypted R2/S3 Backups</span>
                  </span>
                </div>
              </FadeIn>
            </div>

            {/* Hero Right: Boot terminal simulation */}
            <div className="lg:col-span-5">
              <FadeIn delay={0.3} direction="left">
                <TerminalCard path="aethera://boot" label="v0.4.0" className="w-full">
                  <div className="p-4 sm:p-5 space-y-4">
                    <div className="border-b border-border/80 pb-3">
                      <div className="flex items-center justify-between font-mono text-2xs text-muted-foreground">
                        <span>CONTROL PLANE · .NET 10</span>
                        <span className="text-lime flex items-center gap-1">
                          <StatusDot tone="brand" live /> ONLINE
                        </span>
                      </div>
                    </div>
                    <BootLines
                      lines={[
                        "connecting to control plane (:9443 mTLS)",
                        "enrolling local & remote Go agents",
                        "reconciling aethera0 WireGuard mesh (10.210.0.0/16)",
                        "verifying Traefik dynamic routes & Cloudflare DNS-01",
                        "ready",
                      ]}
                    />
                    <div className="pt-3 border-t border-border/60 flex items-center justify-between text-2xs font-mono text-muted-foreground">
                      <span>Fleet: 3 servers · Mesh UP</span>
                      <span className="text-lime">AEB1 · AES-256-GCM</span>
                    </div>
                  </div>
                </TerminalCard>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS / ATTRIBUTES BAR */}
      <section className="border-b border-border bg-card/30 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-center sm:text-left">
            <div className="border-l-2 border-lime pl-3">
              <div className="text-xs text-muted-foreground uppercase tracking-widest">Control &amp; Agent</div>
              <div className="text-sm sm:text-base font-semibold text-foreground mt-0.5">.NET 10 + Go 1.24 Binary</div>
            </div>
            <div className="border-l-2 border-lime pl-3">
              <div className="text-xs text-muted-foreground uppercase tracking-widest">Server Networking</div>
              <div className="text-sm sm:text-base font-semibold text-foreground mt-0.5">mTLS gRPC + WireGuard Mesh</div>
            </div>
            <div className="border-l-2 border-lime pl-3">
              <div className="text-xs text-muted-foreground uppercase tracking-widest">Ingress &amp; Previews</div>
              <div className="text-sm sm:text-base font-semibold text-foreground mt-0.5">Traefik + Cloudflare DNS-01</div>
            </div>
            <div className="border-l-2 border-lime pl-3">
              <div className="text-xs text-muted-foreground uppercase tracking-widest">Data &amp; Backups</div>
              <div className="text-sm sm:text-base font-semibold text-foreground mt-0.5">AEB1 Encrypted S3 / R2</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NUMBERED HIGHLIGHTS (v0.1 + v0.2 CAPABILITIES) */}
      <section className="py-20 sm:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>CORE CAPABILITIES · RELEASE 0.2</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-foreground">
              Everything required to run modern production workloads across one or many servers.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Built and battle-tested as a Coolify alternative for real production stacks—combining first-try
              deployments, multi-server placement, private mesh networking, and encrypted off-site backups.
            </p>
          </div>

          <NumberedCardGrid columns={4}>
            <NumberedCard
              index="01"
              title="First-Try Deployments"
              description="Deploy from Git, Dockerfiles, Docker Compose in Git (with build: and per-service domains), Nixpacks, or images. Automatic EXPOSE port detection and container failure logs."
            />
            <NumberedCard
              index="02"
              title="Multi-Server & Remote Builds"
              description="Assign Master, Worker, Build, and Storage roles. Auto-place workloads by unreserved memory, cap builds with BuildKit quotas, or build on one server and run on another via GHCR/Docker Hub."
            />
            <NumberedCard
              index="03"
              title="WireGuard Private Mesh"
              description="Agent-managed encrypted full mesh (aethera0, 10.210.0.0/16) or Tailscale integration. Bind database ports strictly to the private mesh so they are never exposed to the internet."
            />
            <NumberedCard
              index="04"
              title="Pull Request Previews"
              description="Every GitHub PR or GitLab MR gets an isolated preview deployment (pr-N-app) without production secrets or networks by default, with status comments on the PR, preview-only variables, fork protection, and automatic teardown on close."
            />
            <NumberedCard
              index="05"
              title="Automatic & Wildcard Domains"
              description="New apps work immediately via sslip.io or server wildcard domains. Supports Cloudflare DNS-01 wildcard certificates, orange-cloud proxy checks, www redirects, and basic auth."
            />
            <NumberedCard
              index="06"
              title="Encrypted S3 / R2 Backups"
              description="Client-side encrypted streaming backups (AEB1 AES-256-GCM) to Cloudflare R2 or any S3 bucket for PostgreSQL, MongoDB, MySQL/MariaDB, Redis, volumes, and Aethera's own database."
            />
            <NumberedCard
              index="07"
              title="Alerts & Scheduled Cron Tasks"
              description="Email (SMTP or Resend), Discord, Slack, Telegram and signed webhooks with deduplication and 6h reminders. Run scheduled cron tasks safely inside containers via typed container.exec RPCs."
            />
            <NumberedCard
              index="08"
              title="Self-Updating & Atomic Rollbacks"
              description="9-stage deployment pipeline with 1-click image rollbacks. Built-in updater (aethera update) pulls new releases and compose files, automatically restoring the DB backup if health checks fail."
            />
          </NumberedCardGrid>
        </div>
      </section>

      {/* SECTION 4: PRODUCT INTERFACE GALLERY */}
      <section className="py-20 sm:py-28 border-b border-border bg-card/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl space-y-2">
              <Eyebrow>INTERACTIVE TOUR</Eyebrow>
              <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-foreground">
                Crafted for engineers who appreciate clarity.
              </h2>
              <p className="text-sm text-muted-foreground">
                No bloated UI, no mysterious background jobs. High information density with instant response times in both dark and light themes.
              </p>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-lime hover:underline"
            >
              <span>Explore all feature specs</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>

          <ScreenshotGallery />
        </div>
      </section>

      {/* SECTION 5: HOW IT WORKS / PIPELINE SHOWCASE */}
      <section className="py-20 sm:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>DEPLOYMENT LIFECYCLE</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-foreground">
              From push to live production in 9 verifiable steps.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every build and deploy follows a transparent state machine. If a container or Compose service
              exits or fails health checks, Aethera surfaces the exact failing service and its last output lines while keeping your previous version live.
            </p>
          </div>

          <PipelineShowcase />
        </div>
      </section>

      {/* SECTION 6: SERVICE TEMPLATES */}
      <section className="py-20 sm:py-28 border-b border-border bg-card/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl space-y-2">
              <Eyebrow>ONE-CLICK SERVICES</Eyebrow>
              <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-foreground">
                9 verified YAML service templates with generated secrets.
              </h2>
              <p className="text-sm text-muted-foreground">
                Launch relational databases, document stores, caches, S3 storage, and observability stacks reachable by name on your environment network or across servers via the WireGuard mesh.
              </p>
            </div>
            <Link
              href="/docs/services"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-lime hover:underline"
            >
              <span>Browse service documentation</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TEMPLATE_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.name}
                  className="border border-border bg-card/60 p-4 transition-all duration-150 hover:border-lime/40 hover:bg-card"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="size-4 text-lime" />
                    <span className="font-mono text-2xs text-muted-foreground uppercase">{srv.category}</span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground mt-3">{srv.name}</h3>
                  <div className="mt-2 text-2xs font-mono text-muted-foreground flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-success inline-block shrink-0" />
                    <span>{srv.note}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: ARCHITECTURAL PRINCIPLES */}
      <section className="py-20 sm:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>SECURITY &amp; OPERATIONS</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-foreground">
              Designed for paranoid infrastructure owners.
            </h2>
            <p className="text-sm text-muted-foreground">
              No arbitrary root SSH scripts over the internet, no unencrypted off-site dumps, and no public database ports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-border bg-card/80 p-6 space-y-3">
              <Lock className="size-5 text-lime" />
              <h3 className="text-lg font-semibold text-foreground">Encrypted Backups &amp; TOTP 2FA</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Database dumps and volume archives are encrypted on the server before upload using the chunked
                AEB1 format (AES-256-GCM + HKDF-SHA256 derived from your master key). UI sign-ins support TOTP
                two-factor authentication with recovery codes, optional org-wide enforcement, and{" "}
                <code className="font-mono">sudo aethera reset-2fa</code> for recovery.
              </p>
              <div className="pt-2 font-mono text-2xs text-lime">── AEB1 · TOTP 2FA &amp; Org Policy</div>
            </div>

            <div className="border border-border bg-card/80 p-6 space-y-3">
              <Network className="size-5 text-lime" />
              <h3 className="text-lg font-semibold text-foreground">Outbound mTLS &amp; WireGuard Mesh</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Go agents dial outbound to port 9443 with pinned CA fingerprints and execute only typed Protobuf RPCs.
                Across servers, agents manage an encrypted WireGuard mesh (<code className="font-mono">aethera0</code>) where private keys never leave the host.
              </p>
              <div className="pt-2 font-mono text-2xs text-lime">── Port 9443 mTLS · UDP 51820 Mesh</div>
            </div>

            <div className="border border-border bg-card/80 p-6 space-y-3">
              <RotateCcw className="size-5 text-lime" />
              <h3 className="text-lg font-semibold text-foreground">Self-Ops &amp; Safe Updates</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                One-Server-Is-Enough auto-enrollment on install, weekly image &amp; build cache pruning (preserving rollback images),
                and 1-click updates that back up the DB and auto-restore if a new release fails readiness checks.
              </p>
              <div className="pt-2 font-mono text-2xs text-lime">── Built-in Updater &amp; Housekeeping</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-3">
            <Eyebrow>READY TO DEPLOY?</Eyebrow>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
              One command. Your server. Complete freedom.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
              Install Aethera Forge v0.4.0 (beta) on any Linux server—it sets up Docker, PostgreSQL, Redis, the control plane, and auto-connects the local agent.
            </p>
          </div>

          <TerminalCard path="install/linux" label="ROOT SHELL" className="max-w-3xl mx-auto text-left">
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-xs text-foreground bg-surface p-3 border border-border">
                <span className="text-lime select-none font-bold mr-2">$</span>
                <span className="overflow-x-auto whitespace-nowrap">{INSTALL_CMD_FULL}</span>
                <CopyButton text={INSTALL_CMD_FULL} className="ml-2 shrink-0" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-2xs font-mono text-muted-foreground pt-1">
                <span>Ubuntu, Debian, Fedora, RHEL, Alpine (amd64 / arm64)</span>
                <span className="text-lime">Docker Desktop trial: deploy/install.ps1</span>
              </div>
            </div>
          </TerminalCard>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider bg-primary hover:bg-primary-hover text-primary-foreground font-semibold transition-colors duration-150"
            >
              <span>Read Quickstart Guide</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="https://github.com/MihaiM21/Aethera-Forge"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider border border-border hover:border-lime/40 bg-card hover:bg-card/80 text-foreground transition-colors duration-150"
            >
              <Github className="size-4" />
              <span>View on GitHub (v0.4.0)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
