import * as React from "react";
import { GitBranch, RefreshCw, FileCode, Boxes, GitPullRequest } from "lucide-react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Applications, Compose & PR Previews · Aethera Forge Docs",
  description:
    "Deploying applications from Git repositories, Dockerfiles, Docker Compose in Git, Nixpacks, static sites, and GitHub/GitLab Pull Request Previews.",
};

export default function ApplicationsDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>APPLICATION WORKLOADS · v0.2.5</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Applications, Compose &amp; PR Previews
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Deploy from Git (public, token, or SSH deploy key), pre-built images, or Docker Compose files—with
          automatic <code className="font-mono">EXPOSE</code> port discovery and isolated Pull Request preview environments.
        </p>
      </div>

      <section className="space-y-6 border-t border-border pt-8">
        <div className="border border-border bg-card/60 p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-lime">
            <FileCode className="size-4" />
            <span>Dockerfile + BuildKit &amp; EXPOSE Detection</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">First-Try Container Builds</h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Point to any Dockerfile in your repository (submodules are fetched automatically when <code className="font-mono">.gitmodules</code>{" "}
            exists). Leave the port empty and Aethera inspects the built image&apos;s <code className="font-mono">EXPOSE</code> instruction
            automatically. Builds can run locally or on a dedicated Build Server with CPU/RAM BuildKit quotas.
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-lime">
            <Boxes className="size-4" />
            <span>Docker Compose from Git Repository or Inline</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">Multi-Service Compose Stacks</h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Read <code className="font-mono">docker-compose.yml</code> directly from your Git repository (configurable path) or paste it inline.
            Aethera supports <code className="font-mono">build:</code> services with build args, allows each Compose service to have its own
            domains, preserves relative bind mounts (like <code className="font-mono">./data</code>) across fresh Git checkouts, and in v0.2.1
            streams live <code className="font-mono">docker compose build/up</code> output and reports the exact failing service and exit logs.
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-lime">
            <GitPullRequest className="size-4" />
            <span>GitHub &amp; GitLab Pull Request Previews</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">Isolated Preview Environments</h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Enable <strong>Deploy a preview for every pull request</strong> on the <strong>Previews</strong> tab. Opening or pushing to a PR/MR
            targeting your app&apos;s branch deploys an isolated copy at <code className="font-mono">pr-&lt;number&gt;-&lt;app&gt;.&lt;base&gt;</code>
            with its own containers and named volumes (<code className="font-mono">&lt;slug&gt;-pr-&lt;n&gt;</code>), posts and edits a live status
            comment on the PR (when using a Git token credential), applies <strong>Preview-only</strong> environment variables, ignores forks by
            default for secret safety, and tears down automatically when closed or merged.
          </p>
        </div>

        <div className="border border-border bg-card/60 p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-lime">
            <RefreshCw className="size-4" />
            <span>Nixpacks, Static Sites &amp; Pre-built Images</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">Flexible Runtime Engines</h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Deploy static websites (default port 80), Nixpacks-detected repositories (default port 3000), or pre-built images from GHCR,
            Docker Hub, or private registries (always pulling fresh tags on redeploy). Since v0.2.2, applications also support a custom
            logo and description, and since v0.2.5 saving settings that only take effect on the next deployment (ports, env vars, volumes,
            domains, resource limits, priority, strategy, restart policy, health check, image tag/pull policy, or custom labels) prompts you
            with <em>Later</em> or <em>Redeploy now</em>.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Git Webhooks (Auto Deploy &amp; Previews)</h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          In <strong>Application &gt; Settings &gt; Webhook</strong>, copy the generated webhook URL and secret into GitHub or GitLab
          (enable both <em>Pushes</em> and <em>Pull requests / Merge request events</em>):
        </p>
        <CodeBlock
          language="bash"
          code="POST https://<your-aethera-domain>/webhooks/git/<webhook-id>"
        />
        <p className="text-2xs font-mono text-muted-foreground">
          Verified via GitHub HMAC-SHA256 signature or GitLab secret token, idempotent by delivery ID.
        </p>
      </section>
    </div>
  );
}
