import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GitBranch,
  Boxes,
  FileCode,
  Layers,
  Server,
  Shield,
  Key,
  Globe,
  RefreshCw,
  Terminal,
  Activity,
  Archive,
  ArrowRight,
  GitPullRequest,
  Network,
  Bell,
  Clock,
  Cpu,
} from "lucide-react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Features · Complete Infrastructure Toolkit",
  description:
    "Comprehensive breakdown of Aethera Forge v0.4.0 capabilities: sources, pinned CI deploys, PR previews, multi-server placement, WireGuard mesh, S3/R2 backups, TOTP 2FA, alerts, a GitHub App, a web terminal, shared variables, deploy commands and Coolify import.",
};

const SOURCES = [
  {
    title: "Git Repositories & Submodules",
    desc: "Connect GitHub, GitLab, Gitea, or generic Git servers via personal tokens or SSH deploy keys, with automatic submodule fetching and HMAC/token webhooks.",
    icon: GitBranch,
  },
  {
    title: "Dockerfiles + BuildKit Quotas",
    desc: "Build any Dockerfile with layer caching, build-time variables, and optional per-server BuildKit CPU/memory quotas (aethera-buildkit).",
    icon: FileCode,
  },
  {
    title: "Docker Compose from Git",
    desc: "Read docker-compose.yml directly from your repository (or inline), build 'build:' services, preserve relative bind mounts across deploys, and assign domains per service.",
    icon: Layers,
  },
  {
    title: "Pull Request Previews",
    desc: "Every GitHub PR or GitLab MR deploys an isolated preview (pr-N-app), without production secrets or networks by default, with PR status comments, preview-only variables, fork protection, and automatic teardown on close.",
    icon: GitPullRequest,
  },
  {
    title: "Pre-built Docker Images",
    desc: "Deploy images from Docker Hub, GHCR (ghcr.io), or private v2 registries with one-click connection testing and automatic pulls on redeploy.",
    icon: Boxes,
  },
  {
    title: "Nixpacks & Static Sites",
    desc: "Zero-Dockerfile runtime detection or static site builds served via lightweight web containers with automatic EXPOSE port detection.",
    icon: RefreshCw,
  },
];

const RECENT = [
  {
    title: "Import from Coolify",
    desc: "Preview what will be created, then import applications with their projects, environments, settings and variables. Nothing is deployed. Services, databases and volumes are not imported.",
  },
  {
    title: "GitHub App",
    desc: "Private repositories, deploys on push and pull request previews without a webhook per repository, with tokens limited to one repository. github.com only.",
  },
  {
    title: "Web Terminal",
    desc: "A shell inside a running container for administrators, audited but not recorded. A server can refuse it with disable_terminal. There is no shell on the server itself.",
  },
  {
    title: "Shared Variables & Deploy Commands",
    desc: "Project and environment variables referenced as {{project.NAME}}, commands before and after a deployment (for example migrations), and watch paths for monorepos.",
  },
  {
    title: "Chat Notifications",
    desc: "Discord, Slack and Telegram channels next to email and signed webhooks. Webhook URLs and bot tokens are stored as secrets.",
  },
  {
    title: "Resilience & Recovery",
    desc: "An encrypted Recovery Kit with aethera recover, a restore verification drill, a dead-man's switch, agent failover across control plane addresses and aethera doctor.",
  },
];

const ROLES = [
  { role: "Owner", desc: "Full control over organization settings, system updates, backups, members, and audit logs." },
  { role: "Admin", desc: "Manage servers, backup destinations, notifications, DNS providers, custom Traefik labels, bind mounts, and secret reveal (audited)." },
  { role: "Developer", desc: "Create and deploy applications and services, configure backup policies, run scheduled tasks, and view live build/deploy logs." },
  { role: "Viewer", desc: "Read-only access to dashboards, server metrics, deployment pipelines, and status history." },
];

export default function FeaturesPage() {
  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
      {/* Page Header */}
      <div className="max-w-3xl space-y-4">
        <Eyebrow>FEATURE SPECIFICATION · v0.4.0 BETA</Eyebrow>
        <h1 className="text-4xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Engineered for complete infrastructure autonomy.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Aethera Forge pairs a .NET 10 control plane (PostgreSQL 17 + Redis 7) with static Go server
          agents to deliver multi-server orchestration, encrypted private mesh networking, PR previews, and
          client-side encrypted S3/R2 backups.
        </p>
      </div>

      {/* Feature Section 1: Deployment Sources & PR Previews */}
      <section className="space-y-8 border-t border-border pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <Eyebrow>01 · SOURCES, BUILDS &amp; PR PREVIEWS</Eyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              First-try deployments from code to container
            </h2>
          </div>
          <span className="font-mono text-2xs text-muted-foreground">
            EXPOSE port detection · Live Compose diagnostics · GitHub &amp; GitLab Previews
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOURCES.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="border border-border bg-card/60 p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="size-8 border border-lime/40 bg-card flex items-center justify-center text-lime">
                    <Icon className="size-4" />
                  </div>
                  <h3 className="font-semibold text-foreground text-base">{s.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-border bg-card/80 p-5 space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-lime">
              Pinned Image-Tag CI Deploys
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <code className="font-mono text-foreground">POST /api/v1/applications/&#123;id&#125;/deployments</code>{" "}
              accepts <code className="font-mono text-foreground">imageTag</code> (tag, <code className="font-mono">sha256:</code>{" "}
              digest, or full image reference) for Docker image apps without modifying the configured tag, plus an
              optional <code className="font-mono text-foreground">reason</code> recorded in the audit log.
            </p>
          </div>
          <div className="border border-border bg-card/80 p-5 space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-lime">
              &ldquo;Redeploy to Apply&rdquo; Prompt
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              After saving settings that only take effect on the next deploy (ports, env vars, volumes, domains,
              resource limits, priority, strategy, health check, image tag, labels), the UI prompts <em>Later</em>{" "}
              or <em>Redeploy now</em>.
            </p>
          </div>
          <div className="border border-border bg-card/80 p-5 space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-lime">
              App Logos &amp; Descriptions
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Give applications a custom logo and description so teams can recognize workloads immediately across
              projects and dashboards (added in v0.2.2).
            </p>
          </div>
        </div>
      </section>

      {/* New in 0.3 and 0.4 */}
      <section className="space-y-8 border-t border-border pt-12">
        <div className="space-y-2">
          <Eyebrow>NEW IN 0.3 &amp; 0.4</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Closer to Coolify, with safer defaults
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RECENT.map((item) => (
            <div key={item.title} className="border border-border bg-card/80 p-5 space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-wider text-lime">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Section 2: Multi-Server Architecture, Placement & Remote Builds */}
      <section className="space-y-8 border-t border-border pt-12">
        <div className="space-y-2">
          <Eyebrow>02 · MULTI-SERVER FLEET &amp; PLACEMENT</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Server roles, automatic placement, and remote build servers
          </h2>
          <p className="text-sm text-muted-foreground max-w-3xl">
            Start on a single VPS—where the local agent enrolls automatically—and scale to a multi-server fleet.
            Assign roles, set CPU/RAM limits and OOM priorities, build on a dedicated build server, and move
            workloads across servers without downtime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="border border-border bg-card/80 p-5 space-y-2.5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-lime">
                Roles &amp; Memory-Aware Automatic Placement
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Assign <code className="font-mono text-foreground">Master</code>,{" "}
                <code className="font-mono text-foreground">Worker</code>,{" "}
                <code className="font-mono text-foreground">Storage</code>, and{" "}
                <code className="font-mono text-foreground">Build</code> roles (servers with no roles accept
                everything). Leave the server set to <em>Automatic</em> and Aethera ranks eligible nodes by
                unreserved RAM, free disk, and workload count via <code className="font-mono">/placement/suggest</code>.
              </p>
            </div>

            <div className="border border-border bg-card/80 p-5 space-y-2.5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-lime">
                Build on One Server, Run on Another
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Keep heavy compilations off production workers. A build server compiles inside a quota-limited{" "}
                <code className="font-mono text-foreground">aethera-buildkit</code> container and pushes{" "}
                <code className="font-mono text-foreground">&lt;registry&gt;/&lt;namespace&gt;/&lt;slug&gt;:&lt;deployment-id&gt;</code>{" "}
                to GHCR, Docker Hub, or your private registry; the target worker pulls and runs it.
              </p>
            </div>

            <div className="border border-border bg-card/80 p-5 space-y-2.5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-lime">
                Capacity View, Priorities &amp; Workload Migration
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Set CPU/memory reservations, hard limits, and priority (<code className="font-mono text-foreground">High</code>,{" "}
                <code className="font-mono text-foreground">Normal</code>, <code className="font-mono text-foreground">Low</code>{" "}
                mapped to CPU shares and <code className="font-mono text-foreground">oom_score_adj</code>). Inspect
                fleet-wide capacity with over-commit warnings, or move workloads to another server live.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative border border-border overflow-hidden bg-card/90">
              <Image
                src="/screenshots/servers-dark.png"
                alt="Aethera Forge Multi Server View"
                width={800}
                height={500}
                className="w-full object-cover"
              />
              <div className="p-3 border-t border-border font-mono text-2xs text-muted-foreground flex justify-between bg-surface">
                <span>Fleet: local (master/build), worker-fra-1, storage-nbg-1</span>
                <span className="text-lime">mTLS Port 9443 · Mesh UP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 3: WireGuard Private Mesh & Domains */}
      <section className="space-y-8 border-t border-border pt-12">
        <div className="space-y-2">
          <Eyebrow>03 · WIREGUARD PRIVATE MESH &amp; INGRESS</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Encrypted inter-server mesh &amp; zero-config HTTPS domains
          </h2>
          <p className="text-sm text-muted-foreground max-w-3xl">
            Connect servers over an agent-managed WireGuard mesh so databases never need a public port, and expose
            web workloads with automatic <code className="font-mono">sslip.io</code> domains, wildcard hosts, and
            Cloudflare DNS-01 certificates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-border bg-card/60 p-6 space-y-3">
            <div className="flex items-center gap-2 text-lime font-mono text-xs">
              <Network className="size-4" />
              <span>Agent-Managed WireGuard Mesh (aethera0) &amp; Tailscale</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Private Ports Across Servers</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Enable WireGuard in <strong>Settings &gt; Network</strong> (default <code className="font-mono">10.210.0.0/16</code>,
              UDP 51820) or use existing <code className="font-mono">tailscale0</code> addresses. Private keys are
              generated on each server and never leave it. Bind published ports to <strong>Public</strong>,{" "}
              <strong>Private network</strong> (mesh IP only), or <strong>This server only</strong> (<code className="font-mono">127.0.0.1</code>).
            </p>
          </div>

          <div className="border border-border bg-card/60 p-6 space-y-3">
            <div className="flex items-center gap-2 text-lime font-mono text-xs">
              <Globe className="size-4" />
              <span>Automatic Domains, Cloudflare DNS-01 &amp; Traefik</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Instant Routing &amp; Pre-Cutover TLS</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              New apps get <code className="font-mono">&lt;slug&gt;-&lt;id&gt;.&lt;ip&gt;.sslip.io</code> or your
              server&apos;s wildcard domain automatically. Add a Cloudflare API token (<code className="font-mono">Zone:DNS:Edit</code>)
              for DNS-01 wildcard certificates and pre-migration TLS issuance, with orange-cloud proxy verification,
              www redirects, path stripping, and basic auth.
            </p>
          </div>
        </div>

        <CodeBlock
          filename="traefik-dynamic-and-labels.yml"
          language="yaml"
          code={`# Automatic Traefik labels & DNS-01 / HTTP-01 routing managed by Aethera
traefik.enable=true
traefik.http.routers.core-app.rule=Host(\`api.turnone.io\`)
traefik.http.routers.core-app.entrypoints=websecure
traefik.http.routers.core-app.tls.certresolver=cloudflare # or letsencrypt (HTTP-01)
traefik.http.services.core-app.loadbalancer.server.port=5033 # Auto-detected from image EXPOSE`}
        />
      </section>

      {/* Feature Section 4: Encrypted Backups, Notifications & Scheduled Tasks */}
      <section className="space-y-8 border-t border-border pt-12">
        <div className="space-y-2">
          <Eyebrow>04 · BACKUPS, ALERTS &amp; SCHEDULED TASKS</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Day-2 production operations built in
          </h2>
          <p className="text-sm text-muted-foreground max-w-3xl">
            Back up databases and volumes with client-side encryption, receive deduplicated alerts over email, chat or
            webhooks, and run scheduled cron tasks inside workload containers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-border bg-card/80 p-6 space-y-3">
            <div className="flex items-center gap-2 text-lime font-mono text-xs">
              <Archive className="size-4" />
              <span>AEB1 Client-Side Encryption</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">S3 &amp; Cloudflare R2 Backups</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Stream backups directly from the agent to Cloudflare R2, AWS S3, Backblaze B2, or MinIO for PostgreSQL
              (<code className="font-mono">pg_dump -Fc</code>), MongoDB (<code className="font-mono">mongodump --archive --gzip</code>),
              MySQL/MariaDB, Redis, named volumes, and Aethera&apos;s own DB. Encrypted with 64 KiB AES-256-GCM chunks
              before leaving the server, with 7d/4w/6m retention and restore into the same or a new service.
            </p>
          </div>

          <div className="border border-border bg-card/80 p-6 space-y-3">
            <div className="flex items-center gap-2 text-lime font-mono text-xs">
              <Bell className="size-4" />
              <span>Email, Discord, Slack, Telegram &amp; Webhooks</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Notifications &amp; Alert Store</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Per-event notifications for deployments, backups, scheduled tasks, agent unreachable (2m), disk &gt; 85%,
              memory &gt; 90%, container crashes/OOM loops, TLS expiry (14d), and platform updates. Open alerts
              deduplicate, send 6-hour reminders, and notify on recovery.
            </p>
          </div>

          <div className="border border-border bg-card/80 p-6 space-y-3">
            <div className="flex items-center gap-2 text-lime font-mono text-xs">
              <Clock className="size-4" />
              <span>Typed container.exec</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">Scheduled Container Tasks</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Configure Coolify-style cron schedules (or click <em>Run now</em>) to run commands inside a running
              application or service container—never on the host shell. Full run history, streaming output logs,
              and automatic email alerts on non-zero exit codes.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Section 5: Security & RBAC */}
      <section className="space-y-8 border-t border-border pt-12">
        <div className="space-y-2">
          <Eyebrow>05 · SECURITY, RBAC &amp; SELF-OPS</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Cryptographic guarantees and zero-lockout operations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="border border-border bg-card/60 p-6 space-y-3">
              <div className="flex items-center gap-2 text-lime font-mono text-xs">
                <Key className="size-4" />
                <span>AES-256-GCM Master Key &amp; Keyring</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground">Zero Plaintext At Rest</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Environment secrets, registry tokens, Git credentials, and internal CA keys are encrypted with
                AES-256-GCM under <code className="font-mono">AETHERA_MASTER_KEY</code>. Secret values are masked in
                deployment logs and only revealable by administrators (recorded in the audit log).
              </p>
            </div>

            <div className="border border-border bg-card/60 p-6 space-y-3">
              <div className="flex items-center gap-2 text-lime font-mono text-xs">
                <Shield className="size-4" />
                <span>TOTP Two-Factor Authentication &amp; Org Policy</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground">Authenticator 2FA &amp; Host Recovery</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Protect UI sign-ins with TOTP 2FA (1Password, Bitwarden, Google Authenticator, etc.), QR setup, and 10
                one-time recovery codes encrypted under the master key. Owners can require 2FA org-wide in{" "}
                <strong>Settings &gt; Members</strong> (API tokens stay unaffected so CI keeps deploying). Recover
                locked-out users with <code className="font-mono">sudo aethera reset-2fa &lt;email&gt;</code>; all
                2FA events are audited.
              </p>
            </div>

            <div className="border border-border bg-card/60 p-6 space-y-3">
              <div className="flex items-center gap-2 text-lime font-mono text-xs">
                <Shield className="size-4" />
                <span>Strict Agent Policy &amp; Self-Updating Stack</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground">Host Confinement &amp; Rollback Updates</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Host bind mounts are confined to <code className="font-mono">/var/lib/aethera</code> unless widened in
                the server&apos;s local <code className="font-mono">/etc/aethera/agent.yaml</code>. One-click system updates
                (<code className="font-mono">aethera update</code>) back up PostgreSQL, update the compose stack, and
                automatically roll back both code and database if <code className="font-mono">/ready</code> does not pass.
              </p>
            </div>
          </div>

          <div className="border border-border bg-card/80 p-6 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-lime">
              Role-Based Access Control (RBAC) &amp; Scoped API Tokens
            </h3>
            <div className="space-y-3">
              {ROLES.map((r) => (
                <div
                  key={r.role}
                  className="border border-border/80 bg-surface/60 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="font-mono text-xs font-semibold text-foreground w-24 shrink-0">{r.role}</span>
                  <span className="text-xs text-muted-foreground">{r.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="border-t border-border pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Ready to take control of your servers?</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Follow the quickstart guide to install Aethera Forge v0.4.0 on a Linux VPS in minutes.
          </p>
        </div>
        <Link
          href="/get-started"
          className="inline-flex items-center gap-2 px-6 py-2.5 font-mono text-xs uppercase tracking-wider bg-primary hover:bg-primary-hover text-primary-foreground font-semibold"
        >
          <span>Get Started Now</span>
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
