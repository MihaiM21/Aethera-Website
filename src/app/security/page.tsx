import * as React from "react";
import Link from "next/link";
import { Shield, Key, Lock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Github } from "@/components/icons/github";
import { Eyebrow } from "@/components/aethera/eyebrow";

export const metadata = {
  title: "Security · Architecture & Vulnerability Reporting",
  description: "Cryptographic specifications, agent isolation model, and security disclosure policy for Aethera Forge.",
};

export default function SecurityPage() {
  return (
    <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <Eyebrow>SECURITY ARCHITECTURE</Eyebrow>
        <h1 className="text-4xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Built for zero-trust infrastructure environments.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Self-hosted platforms manage your most sensitive production assets. Aethera Forge is designed
          around defense-in-depth principles with strict cryptographic boundaries.
        </p>
      </div>

      {/* Security Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-border bg-card/60 p-6 space-y-3">
          <div className="flex items-center gap-2 text-lime font-mono text-xs font-semibold">
            <Lock className="size-4" />
            <span>ENVELOPE &amp; BACKUP ENCRYPTION</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">AES-256-GCM &amp; AEB1 Format</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            All secrets, registry tokens, and database credentials are encrypted at rest with AES-256-GCM under{" "}
            <code className="font-mono">AETHERA_MASTER_KEY</code>. Off-site S3/R2 backups are encrypted client-side on
            the server using the chunked <code className="font-mono">AEB1</code> format (HKDF-SHA256 + 64 KiB
            AES-256-GCM chunks with truncation protection) before any byte leaves the host.
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <div className="flex items-center gap-2 text-lime font-mono text-xs font-semibold">
            <Shield className="size-4" />
            <span>MUTUAL TLS &amp; WIREGUARD MESH</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">Pinned CA &amp; Host-Local Mesh Keys</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Agents enroll with a single-use token and pinned CA SHA-256 fingerprint over port 9443 mTLS. For the
            inter-server WireGuard mesh (<code className="font-mono">aethera0</code>), private keys are generated on
            each server (<code className="font-mono">/var/lib/aethera/mesh.key</code>, mode 0600) and never leave the machine.
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <div className="flex items-center gap-2 text-lime font-mono text-xs font-semibold">
            <Key className="size-4" />
            <span>NO ARBITRARY HOST SHELL</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">Typed Protobuf RPCs &amp; Bind Policy</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            The Go agent only executes typed, allowlisted gRPC commands. Scheduled tasks, deploy commands and the
            administrator-only web terminal run inside a workload&apos;s container, never a host shell; a server can refuse the
            terminal. Host bind mounts are restricted to <code className="font-mono">/var/lib/aethera</code> unless widened in local{" "}
            <code className="font-mono">/etc/aethera/agent.yaml</code>.
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <div className="flex items-center gap-2 text-lime font-mono text-xs font-semibold">
            <CheckCircle2 className="size-4" />
            <span>RBAC, SCOPES &amp; FORK ISOLATION</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">Least Privilege &amp; Safe PR Previews</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Granular API tokens (<code className="font-mono">read</code>, <code className="font-mono">write</code>,{" "}
            <code className="font-mono">deploy</code>, <code className="font-mono">secrets:write</code>) and RBAC roles
            protect sensitive operations. Git and registry credentials are only sent to their own host. Pull request previews
            ignore forks by default and get no production secrets or networks unless an administrator allows it for the
            repository&apos;s own branches.
          </p>
        </div>
      </div>

      {/* Vulnerability Reporting Section */}
      <div className="border border-border bg-card/80 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-warning font-mono text-xs font-semibold uppercase tracking-wider">
          <AlertTriangle className="size-4" />
          <span>Vulnerability Reporting & Responsible Disclosure</span>
        </div>
        <h2 className="text-2xl font-bold text-foreground">Report a Security Vulnerability</h2>
        <div className="space-y-4 text-xs sm:text-sm text-foreground/80 leading-relaxed">
          <p>
            We take security vulnerabilities seriously. If you discover a potential vulnerability in Aethera
            Forge (control plane, Go agent, or web console), please report it responsibly so that we can patch
            it before public disclosure.
          </p>
          <div className="p-4 border border-border bg-surface font-mono text-xs space-y-2">
            <p className="font-semibold text-foreground">Preferred Reporting Method:</p>
            <p className="text-muted-foreground">
              Please use GitHub&apos;s private vulnerability reporting feature on our repository:
            </p>
            <div className="pt-2">
              <a
                href="https://github.com/MihaiM21/Aethera-Forge/security/advisories/new"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-lime/40 bg-card text-lime font-mono text-xs hover:bg-card/80 transition-colors"
              >
                <Github className="size-3.5" />
                <span>Submit Security Advisory on GitHub</span>
              </a>
            </div>
          </div>
          <p className="text-2xs text-muted-foreground">
            We will review and acknowledge security reports within 48 hours, work with you to verify the issue,
            and publish a coordinated patch and release advisory.
          </p>
        </div>
      </div>
    </div>
  );
}
