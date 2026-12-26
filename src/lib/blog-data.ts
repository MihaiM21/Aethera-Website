export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "aethera-0-4-github-app-terminal-coolify-import",
    title: "Aethera Forge 0.3 & 0.4: GitHub App, Web Terminal, Coolify Import and Safer Defaults",
    date: "December 26, 2026",
    author: "Mihai M. (Turn One)",
    readTime: "5 min read",
    category: "Releases",
    excerpt:
      "0.3.0 added disaster recovery and agent resilience. 0.4.0 adds an import from Coolify, a GitHub App, a web terminal, shared variables and deploy commands, and closes several security gaps.",
    content: [
      "Aethera Forge 0.3.0 (December 22, 2026) focused on getting back on your feet. It added an encrypted Recovery Kit with aethera recover, a restore verification drill, a dead-man's switch, agent failover across several control plane addresses, a local copy of the WireGuard mesh configuration, a disk guardrail on the agent, selective Compose redeploys, release channels and aethera doctor.",
      "0.4.0 (December 26, 2026) closes the main gaps to Coolify. Settings > Import reads your Coolify installation, shows what it would create without changing anything, and then creates the applications you choose with their projects, settings and variables. Nothing is deployed and automatic deploys stay off. Services, databases and volumes are not imported.",
      "A GitHub App now clones private repositories with a token limited to one repository and deploys on push without a webhook per repository. Administrators get a web terminal in running containers. Projects and environments have shared variables, applications can run commands before and after a deployment, watch paths limit which pushes deploy, and notifications reach Discord, Slack and Telegram.",
      "The release also tightens security. Git and registry credentials are only sent to their own host, routing labels belong to Aethera, pull request previews no longer get production secrets or networks by default, and a new installation is closed by default with a setup token.",
      "Before you update: update the control plane and the agents together, give generic Git credentials a host, and check that every image is on the host of its registry. Previews that need a database need a preview variable pointing at one. The full list is in the changelog on GitHub.",
      "Aethera is still beta. The GitHub App, the web terminal and the Coolify import are new: try them on something that is not production first.",
    ],
  },
  {
    slug: "aethera-0-2-5-two-factor-ci-deploys",
    title: "Aethera Forge 0.2.2–0.2.5: Two-Factor Auth, Pinned CI Deploys & Redeploy Prompts",
    date: "December 18, 2026",
    author: "Mihai M. (Turn One)",
    readTime: "5 min read",
    category: "Releases",
    excerpt:
      "Four updates since v0.2.1 bring TOTP two-factor authentication with org-wide enforcement, pinned image-tag CI deploys, redeploy prompts for settings changes, PGSTY Silo for MinIO, and ASP.NET Core 10.0.16 security fixes.",
    content: [
      "Between November 7 and December 18, 2026, Aethera Forge shipped four releases (v0.2.2 through v0.2.5) focused on account security, CI/CD reliability, clearer day-to-day UI feedback, and upstream dependency hardening.",
      "v0.2.2 (November 7, 2026) added application logos and descriptions so teams can identify and document workloads at a glance across projects and dashboards.",
      "v0.2.3 (November 21, 2026) updated the MinIO service template after minio/minio stopped being published on Docker Hub and quay.io. The template now uses PGSTY Silo (pgsty/silo), the maintained community build of the MinIO server with web console, pinned to RELEASE.2026-11-12T00-00-00Z. The start command, MINIO_* environment variables, ports, /data volume, and health check are unchanged—existing services can switch the image and redeploy while keeping /data. This release also fixed deleting a server failing with 409 during an agent heartbeat and enforced a deadlock-free lock order (returning 409 server.busy if busy).",
      "v0.2.4 (November 27, 2026) introduced TOTP two-factor authentication (2FA) for UI sign-ins using any authenticator app (1Password, Bitwarden, Google Authenticator, etc.). Users enable it in Settings > Account with QR code setup and 10 one-time recovery codes; secrets are encrypted under the master key, wrong codes count toward account lockout, and codes are rate-limited and single-use. Owners can require 2FA organization-wide in Settings > Members (members without 2FA land on the setup screen, the members list shows 2fa / no 2fa, and API tokens stay unaffected so CI keeps deploying). For locked-out users, the host command sudo aethera reset-2fa <email> clears 2FA and lockout while signing out sessions and keeping the password. On the API side, POST /auth/login returns 401 auth.two_factor_required with a challenge completed via POST /auth/login/two-factor, and GET /auth/me adds twoFactorEnabled and twoFactorEnrolmentRequired. All 2FA enrolment, toggle, recovery code, org policy, and host reset events are recorded in the audit log.",
      "v0.2.4 also added pinned image-tag CI deploys: POST /api/v1/applications/{id}/deployments accepts imageTag (a tag, sha256: digest, or full reference of the app's own image) for Docker image source apps. Each deployment records that exact image so rollbacks re-run it while leaving the configured tag unchanged. Invalid sources return 422 image_tag.not_image_source, and an optional reason field is recorded in the audit log.",
      "v0.2.5 (December 18, 2026) added a 'Redeploy to apply' prompt after saving settings that only take effect on the next deployment—ports, env vars, volumes, domains, service version, resource limits, priority, strategy, restart policy, health check, Docker image tag/pull policy, and custom labels—offering Later or Redeploy now (and noting for services that open connections drop while volume data is kept). It also fixed the copy button to work inside dialogs (such as Reveal env var) and over plain HTTP, reporting 'Copied' only when text was actually selected. Finally, ASP.NET Core and EF Core were bumped from 10.0.15 to 10.0.16 (fixing GHSA-47j5-f64q-w7xc and GHSA-fq9x-gv3c-8fxr), alongside updates to Scalar.AspNetCore 3.4.3, Docker CLI 29 in the updater, gopsutil 4.26.11 in the agent, Npgsql EF Core 10.0.4, StackExchange.Redis 3.5.0, AWS SDK S3 4.1.4, and lucide-react 1.86.",
    ],
  },
  {
    slug: "aethera-0-2-multi-server-mesh-previews",
    title: "Aethera Forge 0.2: Multi-Server Placement, WireGuard Mesh & PR Previews",
    date: "October 31, 2026",
    author: "Mihai M. (Turn One)",
    readTime: "6 min read",
    category: "Releases",
    excerpt:
      "Release 0.2 (and 0.2.1) turns Aethera Forge into a full multi-server platform: role-based placement, remote BuildKit build servers, an agent-managed WireGuard mesh, and pull request preview deployments.",
    content: [
      "With Release 0.1 running the Turn One stack in production, the old Coolify VPS was ready to be wiped and joined as server #2. Release 0.2 (followed by 0.2.1) delivers everything required to operate a multi-server fleet cleanly without Kubernetes complexity.",
      "First, Multi-Server Roles and Automatic Placement: servers can now carry Master, Worker, Build, and Storage roles (while a single-server install with no roles continues to accept everything). Creating an application or service with the server set to 'Automatic' ranks eligible servers by unreserved memory (/placement/suggest), and a new fleet Capacity view highlights reservations, live usage, and over-commit warnings. Workloads also gain High, Normal, and Low priorities mapped to CPU shares and OOM killer scores (oom_score_adj), and can be moved to another server live.",
      "Second, Build on One Server, Run on Another: applications can designate a dedicated build server. Builds run inside a quota-limited BuildKit container (aethera-buildkit) with CPU and RAM caps, push the image to your configured GHCR, Docker Hub, or private registry namespace, and pull it onto the target worker server. Rollbacks pull the exact immutable registry reference on any node.",
      "Third, Encrypted Private Network Mesh: Settings > Network enables a full-mesh WireGuard network (aethera0, 10.210.0.0/16 over UDP 51820) managed directly by the Go agents—where private keys never leave each server—or integrates with existing Tailscale (tailscale0) addresses. Published ports on databases and services can now bind strictly to the server's private mesh IP or loopback, keeping databases completely off the public internet while remaining reachable from apps on other servers.",
      "Fourth, Pull Request Previews & 0.2.1 Diagnostics: opening or updating a GitHub Pull Request or GitLab Merge Request automatically deploys an isolated preview environment at pr-<number>-<app>.<base>, posts and updates a live status comment on the PR, injects preview-only variables, blocks untrusted forks by default, and tears everything down when merged or closed. Patch 0.2.1 also brings live streaming output for docker compose build/up and detailed per-service exit diagnostics when a Compose project fails to start.",
    ],
  },
  {
    slug: "introducing-aethera-forge",
    title: "Introducing Aethera Forge 0.1 (Beta): Self-Hosted Infrastructure, Reimagined",
    date: "October 28, 2026",
    author: "Mihai M. (Turn One)",
    readTime: "5 min read",
    category: "Announcements",
    excerpt:
      "Why we built Aethera Forge for Turn One's production cut-over from Coolify: .NET 10 control plane, outbound mTLS Go agents, AEB1 encrypted S3/R2 backups, and first-try deployments.",
    content: [
      "For years, developers have faced a false dichotomy: either surrender your architecture and pay recurring per-seat fees to cloud PaaS providers, or spend weekends fighting fragile shell scripts, manual reverse proxies, and broken SSH connections.",
      "Aethera Forge was born out of our real requirements at Turn One. We needed an orchestration platform that felt as fast and deliberate as modern developer clouds, but ran entirely on our own Linux servers.",
      "In Release 0.1 (beta), Aethera ships everything needed for the production cut-over from Coolify: one-line installation with automatic local agent enrollment, first-try deployments from Git, Dockerfiles, and repository Docker Compose files, automatic sslip.io and wildcard domains, and Cloudflare DNS-01 wildcard certificates.",
      "Day-2 operations are first-class: streaming client-side encrypted backups (AEB1 AES-256-GCM) to Cloudflare R2 or S3 for PostgreSQL, MongoDB, MySQL/MariaDB, Redis, volumes, and Aethera's own database; SMTP and Resend email notifications plus signed webhooks with 6-hour open-alert reminders; and Coolify-style scheduled cron tasks executed safely inside containers via typed container.exec RPCs.",
    ],
  },
  {
    slug: "why-we-replaced-ssh-with-mtls",
    title: "Why We Replaced Root SSH with Outbound-Only mTLS Go Agents",
    date: "October 2026",
    author: "Mihai M. (Turn One)",
    readTime: "7 min read",
    category: "Architecture",
    excerpt:
      "Most self-hosted deployment platforms execute arbitrary root bash commands over inbound SSH ports. Here is why Aethera uses outbound-only Go agents with internal mutual TLS and a strict command allowlist.",
    content: [
      "When designing an infrastructure orchestrator, the most common temptation is to rely on SSH. It requires no agent installation—just prompt the user for an SSH private key and run bash commands remotely.",
      "However, in production, SSH-based control planes introduce severe liabilities: you must expose port 22 on every worker node, manage root key rotation, deal with network timeouts during large image builds, and grant the control plane arbitrary host shell execution.",
      "In Aethera Forge, worker nodes run a static Go 1.24 binary as a hardened systemd service (with SSH kept only as an optional fallback transport). Upon enrollment with a single-use join token and pinned CA SHA-256 fingerprint, the agent initiates an outbound gRPC stream over mutual TLS (mTLS) on port 9443.",
      "Because the connection is outbound-only, worker servers only need outbound access to the control plane. Furthermore, the agent only executes strictly typed, allowlisted Protocol Buffer commands—and enforces its own local policy (/etc/aethera/agent.yaml) such as confining host bind mounts to /var/lib/aethera.",
    ],
  },
  {
    slug: "migrating-from-coolify-to-aethera",
    title: "Zero-Downtime Migration from Coolify to Aethera Forge",
    date: "October 2026",
    author: "Mihai M. (Turn One)",
    readTime: "6 min read",
    category: "Engineering",
    excerpt:
      "A practical side-by-side methodology for moving production workloads from Coolify to Aethera Forge with Cloudflare DNS-01 pre-cutover certificates and a 7-day rollback window.",
    content: [
      "Migrating production workloads between deployment platforms should never be a leap of faith. The safest approach is bringing Aethera up side-by-side on a second VPS rather than attempting an in-place cut-over.",
      "We designed and verified this migration playbook against Turn One's production stack: frontend web apps, T1API (production and dev), documentation and status sites, PostgreSQL, MongoDB, Redis, InfluxDB, Grafana, and Prometheus.",
      "By configuring a Cloudflare DNS-01 API token in Aethera, Traefik can issue Let's Encrypt production and wildcard certificates before DNS is switched—while traffic still points to Coolify. Every application is verified first on automatic sslip.io or temporary wildcard domains, scheduled R2 backups are tested with a restore into a new service, and DNS is switched last after a final database dump.",
      "Keep the old Coolify server untouched for a week as an instant DNS rollback, then wipe it and join it to Aethera as your second server over the WireGuard private mesh.",
    ],
  },
];
