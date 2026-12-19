import * as React from "react";
import Link from "next/link";
import { Check, ArrowRight, MessageSquare, HelpCircle } from "lucide-react";
import { Github } from "@/components/icons/github";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { NumberedCard, NumberedCardGrid } from "@/components/aethera/numbered-card";

export const metadata = {
  title: "Pricing · 100% Free and Open Source",
  description: "Aethera Forge is free open-source software under the Apache 2.0 license. No user limits, no feature paywalls.",
};

const FEATURES = [
  "Unlimited servers, roles (Master, Worker, Build, Storage) & automatic placement",
  "Unlimited applications, Compose projects in Git, & Docker containers",
  "Pull Request preview deployments (GitHub & GitLab) with PR comments",
  "Agent-managed WireGuard private mesh (aethera0) & Tailscale support",
  "Build on one server (with BuildKit CPU/RAM quotas), run on another",
  "Full 9-step deployment engine with atomic image rollbacks",
  "Encrypted secrets (AES-256-GCM), RBAC roles & scoped API tokens",
  "Automatic sslip.io / wildcard domains, Traefik & Cloudflare DNS-01 TLS",
  "Client-side encrypted S3 / Cloudflare R2 backups (AEB1) & 1-click restore",
  "Email (SMTP / Resend) & signed webhook notifications with alert store",
  "Scheduled container cron tasks (typed container.exec) with logs",
  "All 9 service templates (PostgreSQL, MongoDB, Redis, MySQL, MariaDB, MinIO, Grafana, Prometheus, InfluxDB)",
  "Zero telemetry or tracking · Apache 2.0 commercial & private rights",
];

const FAQS = [
  {
    q: "Is Aethera Forge really 100% free?",
    a: "Yes. Aethera Forge is released as open-source software under the Apache License 2.0. There are no artificial limits, paywalls, or closed-source enterprise modules.",
  },
  {
    q: "Can I use Aethera Forge for commercial projects?",
    a: "Absolutely. The Apache 2.0 license allows you to use, modify, and deploy Aethera Forge for commercial operations, private companies, and agency client servers without royalty fees.",
  },
  {
    q: "Who pays for the server compute and bandwidth?",
    a: "You provide your own servers (Hetzner, OVH, DigitalOcean, AWS, bare-metal hardware, or a spare machine in your basement). Aethera Forge is purely the software you install to orchestrate your workloads.",
  },
  {
    q: "How do I get updates and new releases?",
    a: "Aethera features an integrated self-update mechanism with automatic rollback. You can trigger updates with a single click in Settings or run the CLI command `aethera update` directly on the host.",
  },
  {
    q: "Where do I report bugs or request features?",
    a: "All development is coordinated publicly on GitHub. You can open issues, submit pull requests, or join our community Discord channel.",
  },
];

export default function PricingPage() {
  return (
    <div className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <Eyebrow>PRICING & LICENSING</Eyebrow>
        <h1 className="text-4xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Free. Open Source. Forever.
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          No credit card required. No tiered subscriptions. You own the code, you own the servers, you
          own your data.
        </p>
      </div>

      {/* Pricing Card */}
      <div className="border border-border bg-card/80 p-8 sm:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 border-b border-l border-lime/40 bg-lime/10 px-4 py-1 font-mono text-2xs text-lime font-bold uppercase tracking-wider">
          APACHE 2.0 LICENSE
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-lime">COMMUNITY EDITION</span>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl sm:text-6xl font-bold font-mono text-foreground">$0</span>
              <span className="text-muted-foreground font-mono text-sm">/ forever</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Complete platform with all orchestration, multi-server agents, and reverse proxy features included.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/get-started"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider bg-primary hover:bg-primary-hover text-primary-foreground font-semibold transition-colors"
              >
                <span>Install Now</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <a
                href="https://github.com/MihaiM21/Aethera-Forge"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 font-mono text-xs uppercase tracking-wider border border-border hover:border-lime/40 bg-card hover:bg-card/80 text-foreground transition-colors"
              >
                <Github className="size-3.5" />
                <span>GitHub Repo</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-foreground mb-4">Included in every installation:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURES.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs font-mono text-foreground/90">
                  <Check className="size-4 text-lime shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="space-y-8 border-t border-border pt-12">
        <div className="space-y-2">
          <Eyebrow>FREQUENTLY ASKED QUESTIONS</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Common questions about Aethera Forge</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border border-border bg-card/40 p-6 space-y-2">
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                <span className="text-lime font-mono text-xs">Q:</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
