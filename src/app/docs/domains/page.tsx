import * as React from "react";
import { Eyebrow } from "@/components/aethera/eyebrow";

export const metadata = {
  title: "Domains, Cloudflare DNS-01 & Reverse Proxy · Aethera Forge Docs",
  description:
    "Automatic sslip.io and wildcard domains, Cloudflare DNS-01 certificates, orange-cloud checks, redirects, path stripping, and basic auth.",
};

export default function DomainsDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>NETWORKING &amp; INGRESS · v0.2.1</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Domains, Cloudflare DNS-01 &amp; Proxy
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Aethera runs a managed Traefik proxy on every server with live dynamic file-provider reloading,
          automatic <code className="font-mono">sslip.io</code> / wildcard domains, and Cloudflare DNS-01 certificate issuance.
        </p>
      </div>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Automatic Domains (`sslip.io` &amp; Server Wildcards)</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            Every new application (and HTTP service like Grafana) gets an automatic primary domain on creation:{" "}
            <code className="font-mono text-lime">&lt;slug&gt;-&lt;6-hex&gt;.&lt;base&gt;</code>, where{" "}
            <code className="font-mono">&lt;base&gt;</code> is the server&apos;s configured <strong>Wildcard domain</strong>{" "}
            (e.g. <code className="font-mono">apps.example.com</code>) or <code className="font-mono">&lt;server-ip&gt;.sslip.io</code>.
            When an ACME email is configured in <strong>Settings &gt; System</strong>, HTTPS certificates are provisioned automatically.
          </p>
          <p>
            The Aethera UI&apos;s own domain and Let&apos;s Encrypt email can also be edited live in{" "}
            <strong>Settings &gt; System &gt; Domain &amp; HTTPS</strong> (applied immediately via Traefik&apos;s watched{" "}
            <code className="font-mono">/etc/traefik/dynamic</code> file provider while port 8080 stays open as a safety net).
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Cloudflare DNS-01 &amp; Orange-Cloud Proxy Check</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            Add a Cloudflare API token with <code className="font-mono text-foreground">Zone &gt; DNS &gt; Edit</code> permission as a DNS provider.
            Aethera then issues Let&apos;s Encrypt certificates (including wildcards like <code className="font-mono">*.example.com</code>) via
            <strong> DNS-01</strong> TXT challenges—allowing you to obtain valid production certificates <em>before</em> switching DNS during a migration.
          </p>
          <p>
            Aethera&apos;s DNS check also understands Cloudflare&apos;s proxy (orange cloud): with a Cloudflare provider configured, it verifies the
            origin IP via the Cloudflare API; without one, Cloudflare IP ranges are reported clearly as proxied rather than a mismatch.
            Use Cloudflare SSL/TLS mode <strong>Full (strict)</strong>.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Redirects, Path Stripping, Basic Auth &amp; Custom Labels</h2>
        <div className="border border-border bg-surface p-4 font-mono text-xs space-y-2 text-foreground">
          <div className="flex items-center gap-2">
            <span className="text-lime">●</span>
            <span><strong>www ↔ apex redirects:</strong> Permanent redirect middleware preserving path and query string</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lime">●</span>
            <span><strong>Strip path prefix:</strong> Traefik stripprefix middleware per domain route</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lime">●</span>
            <span><strong>Basic auth:</strong> Bcrypt htpasswd credentials stored as an encrypted managed secret</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lime">●</span>
            <span><strong>Custom Traefik labels:</strong> Administrator-only custom labels (protected <code className="font-mono">aethera.*</code> labels cannot be overridden)</span>
          </div>
        </div>
      </section>
    </div>
  );
}
