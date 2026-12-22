import * as React from "react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "5-Minute Quickstart · Aethera Forge Docs",
  description: "Fast-track guide to running Aethera Forge v0.2.5 and deploying your first application.",
};

export default function QuickstartDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>FAST TRACK · v0.2.5</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          5-Minute Quickstart
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Go from a clean Linux VPS to an active HTTPS deployment with automatic <code className="font-mono">sslip.io</code>{" "}
          or custom domain routing.
        </p>
      </div>

      <div className="space-y-8 border-t border-border pt-8">
        <div className="border border-border bg-card/60 p-6 space-y-3">
          <span className="font-mono text-xs font-bold text-lime">STEP 1 · INSTALL STACK</span>
          <h2 className="text-lg font-bold text-foreground">Run the Linux Release Installer</h2>
          <CodeBlock
            code={`curl -fsSL https://github.com/MihaiM21/aethera-forge/releases/latest/download/install.sh | sudo bash -s -- \\
  --admin-email you@example.com \\
  --host aethera.example.com \\
  --acme-email you@example.com`}
          />
          <p className="text-2xs font-mono text-muted-foreground">
            Save a copy of <code className="font-mono text-foreground">/opt/aethera/.env</code> (<code className="font-mono text-foreground">AETHERA_MASTER_KEY</code>) in your password manager.
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <span className="font-mono text-xs font-bold text-lime">STEP 2 · SIGN IN &amp; DASHBOARD HTTPS</span>
          <h2 className="text-lg font-bold text-foreground">Open the UI &amp; Apply a Dashboard Domain</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Open <code className="font-mono text-lime">http://&lt;your-server-ip&gt;:8080</code> and sign in with the generated owner password.
            The machine&apos;s own agent auto-connects as <code className="font-mono text-foreground">local</code> (roles: <code className="font-mono">master</code> + <code className="font-mono">build</code>).
            In <strong>Settings &gt; System &gt; Domain &amp; HTTPS</strong>, enter your domain (or click <em>sslip.io</em>) and click <strong>Save and apply</strong>.
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <span className="font-mono text-xs font-bold text-lime">STEP 3 · DEPLOY YOUR FIRST WORKLOAD</span>
          <h2 className="text-lg font-bold text-foreground">Create a Project &amp; Application</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Go to <strong>Applications &gt; New</strong>, select a Git repository, Docker Compose in Git, or Docker image
            (e.g. <code className="font-mono text-lime">nginx:alpine</code>), and leave the server as <strong>Automatic</strong> and the port empty
            (Aethera inspects the image&apos;s <code className="font-mono">EXPOSE</code> port automatically).
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <span className="font-mono text-xs font-bold text-lime">STEP 4 · INSTANT DOMAIN &amp; PR PREVIEWS</span>
          <h2 className="text-lg font-bold text-foreground">Reachable Immediately on First Try</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            If you leave the domain empty, Aethera assigns <code className="font-mono text-lime">&lt;slug&gt;-&lt;id&gt;.&lt;ip&gt;.sslip.io</code>{" "}
            (or your server&apos;s wildcard domain) with automatic Let&apos;s Encrypt HTTPS. Add your production domain in the
            <strong> Domains</strong> tab, and enable <strong>Pull Request Previews</strong> in the <strong>Previews</strong> tab.
          </p>
        </div>
      </div>
    </div>
  );
}
