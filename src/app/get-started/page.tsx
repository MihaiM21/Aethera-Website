import * as React from "react";
import Link from "next/link";
import {
  Terminal,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Get Started · Up and Running in 5 Minutes",
  description: "Step-by-step setup guide for installing Aethera Forge v0.4.0 on your Linux VPS or dedicated server.",
};

const STEPS = [
  {
    num: "01",
    title: "Verify System Requirements & Ports",
    desc: "Aethera runs on any Linux distribution (Ubuntu, Debian, Fedora, RHEL-like, or Alpine) on amd64 or arm64. One server is enough: the installer sets up the control plane and auto-enrolls a local agent for the same machine.",
    details: [
      "Hardware: Minimum 1 vCPU and 2 GB RAM (2 vCPU / 4 GB RAM recommended when building images on the server)",
      "Access: Root or sudo privileges and curl (Docker & Compose plugin are installed automatically if missing)",
      "Port 8080: Web UI and REST API (also served over HTTPS via your domain in Step 03)",
      "Port 9443: Outbound mTLS Agent Gateway for remote servers (must be reachable directly without a TLS-terminating proxy)",
      "Ports 80 & 443: Public HTTP/HTTPS traffic handled by Aethera's managed Traefik instance",
      "Port 51820/udp (Multi-server only): Open between your servers when enabling the optional WireGuard private mesh",
    ],
  },
  {
    num: "02",
    title: "Run the One-Line Linux Installer",
    desc: "SSH into your Linux server as root and run the official release installer. Pass --acme-email so Let's Encrypt HTTPS certificates work out of the box:",
    code: `curl -fsSL https://github.com/MihaiM21/aethera-forge/releases/latest/download/install.sh | sudo bash -s -- \\
  --admin-email you@example.com \\
  --host aethera.example.com \\
  --acme-email you@example.com`,
    notes:
      "Creates /opt/aethera with docker-compose.yml and .env (mode 0600), generates the PostgreSQL password, AETHERA_MASTER_KEY and a setup token (asked for when you register without --admin-email), starts PostgreSQL 17, Redis 7, the control plane, the local host-networked agent, and installs /usr/local/bin/aethera.",
  },
  {
    num: "03",
    title: "Sign In & Configure Dashboard HTTPS",
    desc: "Open http://<server-ip>:8080 in your browser (or use the generated owner password printed by the installer). The local server connects automatically as 'local' (roles: master + build) within a minute.",
    url: "http://<your-server-ip>:8080",
    details: [
      "Back up /opt/aethera/.env immediately (AETHERA_MASTER_KEY encrypts all secrets, internal CA, and S3/R2 backups)",
      "Go to Settings > System > Domain & HTTPS and enter your dashboard domain (or click sslip.io for zero-DNS setup) + Let's Encrypt email",
      "Click Save and apply — Traefik routes your dashboard domain over HTTPS immediately while port 8080 keeps listening (installed with --domain, only on 127.0.0.1)",
    ],
  },
  {
    num: "04",
    title: "Add Remote Servers & Enable the Private Mesh (Optional)",
    desc: "To expand beyond a single server, navigate to Servers > Add server, select roles (Worker, Build, Storage), and run the printed command on the new host:",
    code: `curl -fsSL https://aethera.example.com/install-agent.sh | sudo bash -s -- \\
  --token <one-time-join-token> \\
  --endpoint aethera.example.com:9443 \\
  --ca-sha256 <pinned-ca-fingerprint>`,
    notes:
      "The agent needs only outbound access to port 9443. With multiple servers, open Settings > Network to turn on the encrypted WireGuard mesh (aethera0, 10.210.0.0/16) so databases can bind strictly to private mesh IPs.",
  },
  {
    num: "05",
    title: "Deploy Applications, Compose Stacks & Services",
    desc: "Create a Project, then launch database Services (PostgreSQL, Redis, MongoDB, etc.) or Applications from Git, Dockerfiles, Compose files in Git, or images.",
    details: [
      "Leave Server set to 'Automatic' to let Aethera pick the best node by role and unreserved RAM",
      "Leave Port empty to auto-detect from the image's EXPOSE instruction",
      "Leave Domain empty to get an instant <slug>-<id>.<ip>.sslip.io or wildcard domain",
      "Enable Pull Request Previews on the Previews tab to get automatic pr-<number> deployments and PR comments",
    ],
  },
  {
    num: "06",
    title: "Enable Encrypted S3/R2 Backups & Email Alerts",
    desc: "Protect production state before cutting over live traffic:",
    details: [
      "Settings > Backups > Add destination: connect Cloudflare R2, AWS S3, Backblaze B2, or MinIO and click Test connection",
      "Enable scheduled backups on your databases, volumes, and Aethera's own database (encrypted client-side with AEB1 AES-256-GCM)",
      "Settings > Notifications: configure SMTP or Resend email alerts and signed webhooks for deployments, backups, disk/RAM, and cert expiry",
    ],
  },
];

export default function GetStartedPage() {
  return (
    <div className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <Eyebrow>QUICKSTART GUIDE · v0.4.0 BETA</Eyebrow>
        <h1 className="text-4xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Deploy Aethera Forge in 5 minutes.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
          Everything is self-contained. Run one command on a fresh Linux VPS to get the control plane,
          PostgreSQL, Redis, Traefik ingress, and an auto-enrolled local server agent.
        </p>
      </div>

      {/* Beta & Master Key Notice */}
      <div className="border border-warning/40 bg-warning/5 p-5 flex items-start gap-3">
        <AlertTriangle className="size-5 text-warning shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <h3 className="font-bold text-foreground font-mono uppercase">
            Beta Status (v0.4.0) &amp; Master Key Backup
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Aethera 0.2 is feature-complete beta software tested on real production workloads. Always copy{" "}
            <code className="font-mono text-foreground">AETHERA_MASTER_KEY</code> from{" "}
            <code className="font-mono text-foreground">/opt/aethera/.env</code> into your password manager right
            after installation, and back up (<code className="font-mono text-foreground">aethera backup</code>) before updates.
          </p>
        </div>
      </div>

      {/* Steps List */}
      <div className="space-y-12">
        {STEPS.map((step) => (
          <div
            key={step.num}
            className="border border-border bg-card/60 p-6 sm:p-8 backdrop-blur-xs relative group"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border pb-4 mb-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-lime px-2 py-0.5 border border-lime/30 bg-lime/10">
                  STEP {step.num}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">{step.title}</h2>
              </div>
            </div>

            <p className="text-sm text-foreground/80 leading-relaxed mb-4">{step.desc}</p>

            {step.code && (
              <div className="my-4">
                <CodeBlock code={step.code} language="bash" />
              </div>
            )}

            {step.url && (
              <div className="my-4 p-3 border border-border bg-surface font-mono text-xs flex items-center justify-between">
                <span className="text-lime">{step.url}</span>
                <span className="text-2xs text-muted-foreground">Initial Web Console (Plain HTTP until Step 03)</span>
              </div>
            )}

            {step.details && (
              <ul className="space-y-2 mt-4 text-xs sm:text-sm text-muted-foreground font-mono">
                {step.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-lime">✔</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            )}

            {step.notes && (
              <div className="mt-4 pt-3 border-t border-border/60 text-2xs font-mono text-muted-foreground">
                <span className="text-foreground font-semibold">Note: </span>
                {step.notes}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Trying locally on Windows / macOS */}
      <div className="border border-border bg-card/40 p-6 sm:p-8 space-y-4">
        <div className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
          ── Trying Aethera Locally on Windows or macOS (Docker Desktop)
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Want to explore the UI locally with Docker Desktop before installing on a Linux VPS? Run the PowerShell
          bootstrap script, then open <code className="font-mono text-foreground">http://localhost:8080</code>:
        </p>
        <CodeBlock
          language="bash"
          code="irm https://raw.githubusercontent.com/MihaiM21/Aethera-Forge/master/deploy/install.ps1 | iex"
        />
        <p className="text-2xs font-mono text-muted-foreground">
          Note: Docker Desktop has no Linux host network namespace, so the local agent runs in desktop mode (cannot
          probe isolated environment networks). Always run real production workloads on a Linux server.
        </p>
      </div>

      {/* Helpful Links Callout */}
      <div className="border border-lime/30 bg-lime/5 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-lime font-mono text-xs font-semibold uppercase tracking-wider">
          <Terminal className="size-4" />
          <span>Already running Coolify?</span>
        </div>
        <h3 className="text-xl font-bold text-foreground">Migrate side-by-side with zero downtime</h3>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Read our step-by-step Coolify migration guide tested on the Turn One production stack—including Cloudflare
          DNS-01 pre-cutover certificates, PostgreSQL/MongoDB/Redis dumps, and a 7-day instant rollback window.
        </p>
        <div className="pt-2">
          <Link
            href="/docs/migration"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-lime hover:underline"
          >
            <span>Read Coolify migration guide</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
