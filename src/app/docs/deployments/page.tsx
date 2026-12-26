import * as React from "react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { PipelineShowcase } from "@/components/home/pipeline-showcase";

export const metadata = {
  title: "Deployments & The 9-Stage Pipeline · Aethera Forge Docs",
  description: "Detailed breakdown of Aethera's 9-step deployment pipeline, first-try health checks, and zero-downtime rollback mechanics.",
};

export default function DeploymentsDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>DEPLOYMENT ENGINE · v0.4.0</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          The 9-Stage Pipeline &amp; Rollbacks
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Deployments in Aethera follow a deterministic 9-step pipeline (Source → Build → Image → Target Server →
          Container → Network → Domain → Health Check → Running). Traffic only switches once health checks pass.
        </p>
      </div>

      <section className="space-y-6 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Interactive Pipeline Architecture</h2>
        <PipelineShowcase />
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">First-Try Liveness, Recreate Safety &amp; Rollbacks</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-foreground">Smart Health Checks:</strong> With a configured HTTP or TCP check (default 30s start period,
            10 probes 5s apart, sending your primary domain as <code className="font-mono">Host</code>), Aethera probes the new container before
            switching routes. Without a custom check, the container must stay up for 3 consecutive probes and pass its image&apos;s{" "}
            <code className="font-mono">HEALTHCHECK</code> if present. If it fails, the last 100 lines of container output (or per-service Compose
            exit diagnostics in v0.2.1) are copied directly into the deployment log.
          </p>
          <p>
            <strong className="text-foreground">Low-Downtime &amp; Safe Recreate:</strong> Workloads default to low-downtime blue/green replacement.
            When a workload requires the <code className="font-mono">recreate</code> strategy (e.g., bound host ports or writable volumes), Aethera
            stops the old container without removing it—if the new container fails its health check, the new one is removed and the previous
            container is started right back up automatically.
          </p>
          <p>
            <strong className="text-foreground">Instant Image Rollbacks:</strong> Every successful deployment records its immutable image digest or
            build registry tag (<code className="font-mono">&lt;registry&gt;/&lt;namespace&gt;/&lt;slug&gt;:&lt;deployment-id&gt;</code>) and
            configuration snapshot. Weekly server pruning preserves rollback images, and remote-build rollbacks can pull the stored tag onto any server.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Deploy Commands &amp; Watch Paths (0.4)</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            On the <strong>Build</strong> tab, a command can run <strong>before deployment</strong> (in the version running now, for
            example a backup) and <strong>after deployment</strong> (in the new version once healthy, for example migrations). A
            failure fails the deployment and the previous version keeps serving; compose applications have no automatic way back.
          </p>
          <p>
            <strong className="text-foreground">Watch paths</strong> such as <code className="font-mono">apps/web/**</code> or{" "}
            <code className="font-mono">!docs/**</code> limit which pushes deploy. Compose redeploys only restart the services
            that changed.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Pinned Image-Tag CI Deploys (v0.2.4+)</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            For Docker image source applications, <code className="font-mono text-foreground">POST /api/v1/applications/&#123;id&#125;/deployments</code>{" "}
            accepts an optional <code className="font-mono text-foreground">imageTag</code> (a tag, <code className="font-mono">sha256:</code> digest,
            or full reference of the app&apos;s own image). The deployment records that exact image so rollbacks re-run it while leaving the
            configured tag unchanged. Non-image sources return <code className="font-mono">422 image_tag.not_image_source</code>. Pass an optional{" "}
            <code className="font-mono text-foreground">reason</code> string to record why the deploy was triggered in the audit log.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">&ldquo;Redeploy to Apply&rdquo; Prompt (v0.2.5+)</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            After saving settings that only take effect on the next deployment—ports, environment variables, volumes, domains, service version,
            resource limits, priority, strategy, restart policy, health check, Docker image tag/pull policy, or custom labels—the UI asks
            whether to redeploy <em>Later</em> or <em>Redeploy now</em>. For services, the prompt notes that open connections drop during
            redeploy while volume data is kept.
          </p>
        </div>
      </section>
    </div>
  );
}
