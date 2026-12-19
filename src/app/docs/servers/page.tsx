import * as React from "react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Multi-Server, Mesh & Go Agents · Aethera Forge Docs",
  description:
    "Server roles, memory-aware placement, remote BuildKit builds, WireGuard private mesh (aethera0), and outbound mTLS Go agents.",
};

export default function ServersDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>FLEET &amp; MESH INFRASTRUCTURE · v0.2.1</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Multi-Server Placement, WireGuard Mesh &amp; Agents
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Learn how Aethera manages single-node and multi-server fleets using outbound mTLS Go 1.24 agents,
          role-based placement, remote BuildKit build servers, and an encrypted WireGuard private network.
        </p>
      </div>

      {/* Roles and Placement */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Server Roles &amp; Automatic Placement</h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          A server with <strong>no roles accepts everything</strong>, so single-server installs never need to think about roles.
          In multi-server setups, roles guide automatic placement (<code className="font-mono">GET /api/v1/placement/suggest</code>)
          and rank eligible servers by <strong>unreserved memory</strong>, free disk, and workload count:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="border border-border bg-card/80 p-5 space-y-2">
            <span className="font-mono text-xs uppercase font-bold text-lime">Worker</span>
            <p className="text-xs text-muted-foreground">Runs stateless applications and services without persistent data volumes.</p>
          </div>
          <div className="border border-border bg-card/80 p-5 space-y-2">
            <span className="font-mono text-xs uppercase font-bold text-lime">Storage</span>
            <p className="text-xs text-muted-foreground">Runs databases and stateful services with persistent data volumes (all built-in templates).</p>
          </div>
          <div className="border border-border bg-card/80 p-5 space-y-2">
            <span className="font-mono text-xs uppercase font-bold text-lime">Build</span>
            <p className="text-xs text-muted-foreground">Compiles container images for applications that designate this machine as their build server.</p>
          </div>
          <div className="border border-border bg-card/80 p-5 space-y-2">
            <span className="font-mono text-xs uppercase font-bold text-lime">Master</span>
            <p className="text-xs text-muted-foreground">The control plane machine (<code className="font-mono">local</code> gets <code className="font-mono">master</code> + <code className="font-mono">build</code>). Eligible as a fallback after dedicated role nodes.</p>
          </div>
        </div>
      </section>

      {/* Remote Builds, Quotas, Priority & Move */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Remote Builds, BuildKit Quotas &amp; Priorities</h2>
        <div className="border border-border bg-card/60 p-6 space-y-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-foreground">Build on one server, run on another:</strong> Assign a <em>Build registry</em>
            (GHCR <code className="font-mono">ghcr.io</code>, Docker Hub <code className="font-mono">index.docker.io</code>, or private registry with a namespace)
            on the build server, then pick that build server on your application&apos;s <strong>Build</strong> tab. The build server pushes{" "}
            <code className="font-mono">&lt;registry&gt;/&lt;namespace&gt;/&lt;app&gt;:&lt;deployment-id&gt;</code> and the run server pulls it.
            Rollbacks pull the same immutable tag on any server.
          </p>
          <p>
            <strong className="text-foreground">BuildKit Quotas:</strong> Set CPU and memory limits on a server&apos;s <strong>Builds</strong> settings
            to run builds inside an isolated <code className="font-mono">aethera-buildkit</code> (<code className="font-mono">moby/buildkit</code>) container
            on top of <code className="font-mono">MaxConcurrentBuilds</code>.
          </p>
          <p>
            <strong className="text-foreground">Limits, Reservations &amp; Priority:</strong> Configure CPU/RAM reservations and limits in the
            <strong> Resources</strong> tab along with priority (<code className="font-mono">High</code> = 2x CPU shares &amp;{" "}
            <code className="font-mono">oom_score_adj -500</code>, <code className="font-mono">Normal</code>, <code className="font-mono">Low</code> = 0.5x CPU shares &amp;{" "}
            <code className="font-mono">oom_score_adj 500</code>). Use <strong>Servers &gt; Capacity</strong> to monitor fleet reservations and over-commitment,
            or <strong>Move to another server</strong> to migrate workloads with zero downtime while old containers keep serving until the new node is healthy.
          </p>
        </div>
      </section>

      {/* Private Network Mesh */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">The Private Network Mesh (WireGuard &amp; Tailscale)</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            In <strong>Settings &gt; Network</strong>, enable <strong>WireGuard</strong> (default CIDR <code className="font-mono">10.210.0.0/16</code>,
            UDP port <code className="font-mono">51820</code>) or <strong>Tailscale</strong> (<code className="font-mono">tailscale0</code>).
            With WireGuard, each agent creates <code className="font-mono">aethera0</code> and generates its key pair in{" "}
            <code className="font-mono">/var/lib/aethera/mesh.key</code> (mode 0600)—the private key never leaves the server.
          </p>
          <p>
            Published ports on databases and applications can listen on:
          </p>
          <ul className="list-disc pl-5 space-y-1 font-mono text-xs">
            <li><strong className="text-foreground">Public:</strong> Every interface (<code className="font-mono">0.0.0.0</code>)</li>
            <li><strong className="text-lime">Private network:</strong> The server&apos;s mesh IP only (reachable from your other servers, never from the internet)</li>
            <li><strong className="text-foreground">This server only:</strong> Loopback (<code className="font-mono">127.0.0.1</code>)</li>
          </ul>
        </div>
        <CodeBlock
          filename="firewall-wireguard-mesh.sh"
          language="bash"
          code={`# Open UDP 51820 between your servers (example with ufw)
sudo ufw allow from <other-server-public-ip> to any port 51820 proto udp`}
        />
      </section>
    </div>
  );
}
