import * as React from "react";
import { AlertTriangle } from "lucide-react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Installation Guide · Aethera Forge Docs",
  description: "Comprehensive installation instructions, system requirements, port configuration, and installer options for Aethera Forge v0.4.0.",
};

const OPTIONS = [
  { flag: "--dir <path>", env: "AETHERA_DIR", defaultVal: "/opt/aethera", desc: "Installation directory on the host" },
  { flag: "--version <v>", env: "AETHERA_VERSION", defaultVal: "latest", desc: "Release to install (e.g. 0.4.0, v0.4.0, 0.1.0-rc.1)" },
  { flag: "--host <name-or-ip>", env: "AETHERA_PUBLIC_HOST", defaultVal: "detected public IP", desc: "Address remote servers dial on port 9443 (names the mTLS gateway cert)" },
  { flag: "--domain <name>", env: "AETHERA_DOMAIN", defaultVal: "none", desc: "Serve the web UI on https://<name> through Aethera's proxy" },
  { flag: "--acme-email <email>", env: "AETHERA_ACME_EMAIL", defaultVal: "none", desc: "Let's Encrypt account email (required for HTTPS certificate issuance)" },
  { flag: "--admin-email <email>", env: "AETHERA_ADMIN_EMAIL", defaultVal: "none", desc: "First owner email (password generated and printed once if --admin-password omitted)" },
  { flag: "--expose-http", env: "AETHERA_EXPOSE_HTTP=1", defaultVal: "off", desc: "With --domain, keep the plain HTTP port 8080 open to the network" },
  { flag: "--from-source [ref]", env: "—", defaultVal: "off", desc: "Build images directly from the Git repository instead of pulling GHCR release images" },
  { flag: "--no-agent", env: "AETHERA_AUTO_LOCAL_SERVER=false", defaultVal: "false", desc: "Do not start or auto-enroll the local agent for this machine" },
  { flag: "--http-port <p>", env: "AETHERA_HTTP_PORT", defaultVal: "8080", desc: "Host port for UI and REST API" },
  { flag: "--grpc-port <p>", env: "AETHERA_GRPC_PORT", defaultVal: "9443", desc: "Host port for agent gateway (mTLS gRPC)" },
];

export default function InstallationDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>INSTALLATION GUIDE · v0.4.0</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Installing Aethera Forge
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Aethera is a control plane (.NET 10 API and static Next.js UI, PostgreSQL 17, Redis 7, updater) plus one
          Go agent per managed server. The installer sets up the control plane and automatically enrolls an
          agent for the same machine (<code className="font-mono">local</code>, roles <code className="font-mono">master</code> +{" "}
          <code className="font-mono">build</code>).
        </p>
      </div>

      {/* Prerequisites */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">System Requirements</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 font-mono text-xs text-muted-foreground">
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-lime">✔</span>
              <span>
                <strong>Operating System:</strong> Ubuntu, Debian, Fedora, RHEL-like, or Alpine Linux (amd64 or arm64).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lime">✔</span>
              <span>
                <strong>Hardware:</strong> 1 vCPU and 2 GB RAM minimum (2 vCPU / 4 GB RAM recommended when building images).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lime">✔</span>
              <span>
                <strong>Permissions:</strong> Root access and <code className="font-mono">curl</code>. Docker and the Compose plugin are installed automatically if missing.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Network Ports */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Network Ports Breakdown</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="border border-border bg-card/80 p-4 font-mono">
            <span className="text-xs text-lime font-bold">PORT 8080</span>
            <h3 className="text-sm font-semibold text-foreground mt-1">Web UI &amp; REST API</h3>
            <p className="text-2xs text-muted-foreground mt-1">Plain HTTP. A new installation with a domain, an owner and the local agent listens on 127.0.0.1 only.</p>
          </div>
          <div className="border border-border bg-card/80 p-4 font-mono">
            <span className="text-xs text-lime font-bold">PORT 9443</span>
            <h3 className="text-sm font-semibold text-foreground mt-1">mTLS Agent Gateway</h3>
            <p className="text-2xs text-muted-foreground mt-1">Dialed outbound by remote server agents (mutual TLS, no proxy in front).</p>
          </div>
          <div className="border border-border bg-card/80 p-4 font-mono">
            <span className="text-xs text-lime font-bold">PORTS 80 &amp; 443</span>
            <h3 className="text-sm font-semibold text-foreground mt-1">Traefik Ingress</h3>
            <p className="text-2xs text-muted-foreground mt-1">Started automatically by the agent for deployed applications and UI HTTPS.</p>
          </div>
          <div className="border border-border bg-card/80 p-4 font-mono">
            <span className="text-xs text-lime font-bold">UDP 51820</span>
            <h3 className="text-sm font-semibold text-foreground mt-1">WireGuard Mesh</h3>
            <p className="text-2xs text-muted-foreground mt-1">Open between your servers when the optional private network is enabled.</p>
          </div>
        </div>
      </section>

      {/* Command */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Standard Linux Installation</h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Run as root on your primary Linux server (<code className="font-mono">--acme-email</code> is required for Let&apos;s Encrypt HTTPS certificates):
        </p>

        <CodeBlock
          code={`curl -fsSL https://github.com/MihaiM21/aethera-forge/releases/latest/download/install.sh | sudo bash -s -- \\
  --admin-email you@example.com \\
  --host aethera.example.com \\
  --acme-email you@example.com`}
        />

        <div className="border border-warning/40 bg-warning/5 p-4 flex items-start gap-3">
          <AlertTriangle className="size-5 text-warning shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <h3 className="font-bold text-foreground">CRITICAL: Back up `/opt/aethera/.env`</h3>
            <p className="text-muted-foreground leading-relaxed">
              The generated <code className="font-mono">AETHERA_MASTER_KEY</code> in <code className="font-mono">/opt/aethera/.env</code> encrypts every stored secret,
              the internal mTLS CA, and all client-side encrypted S3/R2 backups (<code className="font-mono">AEB1</code>). Without it, a restored database or S3 backup cannot be read.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Closed by Default (0.4)</h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Until the first owner exists, a new installation asks for the <strong>setup token</strong> the installer prints
          (<code className="font-mono">AETHERA_SETUP_TOKEN</code>). With <code className="font-mono">--domain</code>,{" "}
          <code className="font-mono">--admin-email</code> and the local agent, port 8080 listens on{" "}
          <code className="font-mono">127.0.0.1</code> only and the UI is served on your domain. Existing installations are not
          changed; <code className="font-mono">aethera doctor</code> says when the port is still open.
        </p>
      </section>

      {/* Upgrading */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Upgrading</h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Release 0.2 updates the Compose stack itself (adding <code className="font-mono">NET_ADMIN</code> for the WireGuard mesh and proxy network aliases).
          When upgrading from 0.1, run the installer once with <code className="font-mono">--version 0.4.0</code> (it preserves <code className="font-mono">.env</code> and all data).
          From 0.2.0 onwards, <code className="font-mono">aethera update</code> and the UI update button automatically fetch the new release&apos;s compose file:
        </p>
        <CodeBlock
          code="curl -fsSL https://github.com/MihaiM21/aethera-forge/releases/download/v0.4.0/install.sh | sudo bash -s -- --version 0.4.0"
        />
      </section>

      <section className="space-y-4">
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Before updating to 0.4:</strong> update the control plane and the agents together.
          A generic Git credential needs a host before it works again, an image must be on the host of its registry, and pull
          request previews no longer get the application&apos;s secrets and networks.
        </p>
      </section>

      {/* Options Table */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Installer Options &amp; Environment Variables</h2>
        <div className="border border-border overflow-x-auto bg-card/40">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-border bg-card text-muted-foreground text-2xs uppercase">
                <th className="p-3">CLI Flag</th>
                <th className="p-3">Environment Variable</th>
                <th className="p-3">Default</th>
                <th className="p-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {OPTIONS.map((opt) => (
                <tr key={opt.flag} className="hover:bg-card/60">
                  <td className="p-3 text-lime font-bold whitespace-nowrap">{opt.flag}</td>
                  <td className="p-3 text-muted-foreground">{opt.env}</td>
                  <td className="p-3 text-muted-foreground">{opt.defaultVal}</td>
                  <td className="p-3 text-foreground">{opt.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Adding more servers */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Adding Remote Servers</h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          From the Aethera UI, navigate to <strong>Servers &gt; Add server</strong> and run the printed command on the new Linux machine:
        </p>

        <CodeBlock
          code={`curl -fsSL https://aethera.example.com/install-agent.sh | sudo bash -s -- \\
  --token <single-use-token> \\
  --endpoint aethera.example.com:9443 \\
  --ca-sha256 <ca-sha256-fingerprint>`}
        />
        <p className="text-2xs font-mono text-muted-foreground">
          The join token is single-use (1-hour expiry) and <code className="font-mono">--ca-sha256</code> pins the control plane&apos;s certificate authority.
          Host bind mounts on servers default to <code className="font-mono">/var/lib/aethera</code> (configurable in <code className="font-mono">/etc/aethera/agent.yaml</code>).
        </p>
      </section>
    </div>
  );
}
