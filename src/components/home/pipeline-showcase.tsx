"use client";

import * as React from "react";
import { Terminal, ShieldCheck, ArrowRight, Play, RefreshCw, Undo2 } from "lucide-react";
import { PipelineSteps, type PipelineStep } from "@/components/aethera/pipeline-steps";
import { TerminalCard } from "@/components/aethera/terminal-card";
import { cn } from "@/lib/utils";

const PIPELINE_DEMO_STEPS: (PipelineStep & { details: string; logs: string[] })[] = [
  {
    title: "Source",
    meta: "github.com/turn-one/core @ 7f9c2d1 (main)",
    state: "success",
    details: "Clones repo via Git token or deploy key. Automatically reads git commit metadata, branch info, and changesets.",
    logs: [
      "git clone --depth 1 --branch main https://github.com/turn-one/core.git /tmp/src",
      "checked out commit 7f9c2d1847e928ab2c3d5e6f1a",
      "detected: Dockerfile with BuildKit cache hints",
    ],
  },
  {
    title: "Build",
    meta: "Dockerfile · BuildKit cache hit (38s)",
    state: "success",
    details: "Builds production container image using Docker BuildKit or auto-detected Nixpacks language environment.",
    logs: [
      "#1 [internal] load build definition from Dockerfile",
      "#2 [stage-0 1/5] FROM mcr.microsoft.com/dotnet/aspnet:10.0",
      "#3 [stage-0 2/5] COPY --from=build /app/publish .",
      "#4 exporting to image: sha256:4a8b71d4",
    ],
  },
  {
    title: "Image",
    meta: "registry.internal/turn-one/core:7f9c2d1",
    state: "success",
    details: "Tags and pushes built image to specified registry or local Docker daemon storage.",
    logs: [
      "pushing image to registry.internal/turn-one/core:7f9c2d1",
      "digest: sha256:4a8b71d4ec928f6172ba9102ca",
      "manifest verified",
    ],
  },
  {
    title: "Target server",
    meta: "edge-fra-1 (Ubuntu 24.04 amd64)",
    state: "success",
    details: "Selects target server from agent fleet. Verifies agent mTLS connection, CPU/RAM capacity, and disk headroom.",
    logs: [
      "selecting target server: edge-fra-1 (agent v0.3.1)",
      "agent mTLS handshake OK (latency: 18ms)",
      "capacity: RAM 62% free, Disk 84% free",
    ],
  },
  {
    title: "Container",
    meta: "recreate · graceful stop timeout: 30s",
    state: "success",
    details: "Creates and launches target container with injected environment variables and mounted persistent volumes.",
    logs: [
      "docker run -d --name app-core-new -p 5033:80 --env-file /var/run/secrets.env",
      "container id: e38f9011a4c9",
      "waiting for bootstrap signals",
    ],
  },
  {
    title: "Network",
    meta: "traefik-public-net · dynamic routing",
    state: "success",
    details: "Attaches container to Traefik reverse proxy network and applies routing rules via Docker labels.",
    logs: [
      "joining network: aethera-edge-proxy",
      "traefik router rule configured: Host(`core.turnone.io`)",
      "tls resolver: letsencrypt-http01",
    ],
  },
  {
    title: "Domain",
    meta: "core.turnone.io · Let's Encrypt TLS",
    state: "success",
    details: "Verifies public DNS records resolve to target server IP, then requests or renews TLS certificates.",
    logs: [
      "checking dns: core.turnone.io -> 203.0.113.10 [MATCH]",
      "acme challenge HTTP-01 verified",
      "certificate issued: valid for 90 days",
    ],
  },
  {
    title: "Health check",
    meta: "GET /healthz · 200 OK (12ms)",
    state: "running",
    details: "Probes HTTP/TCP endpoint. Only switches live customer traffic once health criteria pass 3 consecutive checks.",
    logs: [
      "probing: http://10.0.0.14:5033/healthz",
      "probe 1/3: 200 OK (14ms)",
      "probe 2/3: 200 OK (11ms)",
      "probe 3/3: 200 OK (12ms) - HEALTHY",
    ],
  },
  {
    title: "Running",
    meta: "traffic switched · zero downtime",
    state: "pending",
    details: "Proxy activates new container route, drains traffic from old container, and shuts down old instance smoothly.",
    logs: [
      "switching Traefik service weight to 100% new container",
      "old container drained 0 active connections",
      "stopping previous container sha256:1099e2",
      "DEPLOYMENT COMPLETE",
    ],
  },
];

export function PipelineShowcase() {
  const [activeStepIndex, setActiveStepIndex] = React.useState(7); // Health check

  const currentStep = PIPELINE_DEMO_STEPS[activeStepIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left side: The 9-step Stepper */}
      <div className="lg:col-span-5 border border-border bg-card/60 p-5 sm:p-6 backdrop-blur-xs">
        <div className="flex items-center justify-between border-b border-border pb-3 mb-5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-2xs uppercase tracking-wider text-lime">── Deployment #104</span>
          </div>
          <span className="font-mono text-2xs text-muted-foreground">Click step to inspect</span>
        </div>
        <PipelineSteps
          steps={PIPELINE_DEMO_STEPS}
          activeStepIndex={activeStepIndex}
          onStepClick={(i) => setActiveStepIndex(i)}
        />
      </div>

      {/* Right side: Step Deep Dive & Log Console */}
      <div className="lg:col-span-7 space-y-4">
        {/* Step details card */}
        <div className="border border-border bg-card/90 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-lime">
                STEP {String(activeStepIndex + 1).padStart(2, "0")}
              </span>
              <span className="font-sans font-semibold text-foreground text-base">
                {currentStep.title}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-2xs uppercase tracking-wider px-2 py-0.5 border border-lime/30 bg-lime/10 text-lime">
                {currentStep.state}
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed mb-4">
            {currentStep.details}
          </p>

          <div className="font-mono text-2xs text-muted-foreground bg-surface/80 p-2.5 border border-border/80">
            <span className="text-lime">Metadata: </span>
            <span>{currentStep.meta}</span>
          </div>
        </div>

        {/* Live Step Logs */}
        <TerminalCard
          path={`deployments/104/step-${activeStepIndex + 1}`}
          label="LIVE"
          className="w-full"
        >
          <div className="font-mono text-xs leading-relaxed space-y-1.5 p-3 text-muted-foreground">
            {currentStep.logs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-lime select-none">&gt;</span>
                <span className={cn(idx === currentStep.logs.length - 1 && "text-foreground font-medium")}>
                  {log}
                </span>
              </div>
            ))}
          </div>
        </TerminalCard>

        {/* Rollback assurance note */}
        <div className="border border-border/80 bg-card/40 p-4 flex items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2.5">
            <Undo2 className="size-4 text-lime shrink-0" />
            <span className="text-muted-foreground">
              Deterministic state: One-click rollback restores previous healthy image & configuration in &lt; 2s.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
