import * as React from "react";
import { CheckSquare } from "lucide-react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Migrating from Coolify · Zero Downtime Guide",
  description: "Step-by-step playbook for migrating your Coolify infrastructure to Aethera Forge v0.4.0 side-by-side without downtime.",
};

export default function MigrationDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>MIGRATION PLAYBOOK · TURN ONE STACK</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Migrating from Coolify to Aethera
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Move your Coolify installation to Aethera without unplanned downtime. This side-by-side playbook
          was written and verified for the Turn One production cut-over (PostgreSQL, MongoDB, Redis, InfluxDB,
          Grafana, Prometheus, and Dockerfile/Compose web apps).
        </p>
      </div>

      {/* Conceptual Comparison Table */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Concepts &amp; Key Differences</h2>
        <div className="border border-border overflow-x-auto bg-card/40">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-border bg-card text-muted-foreground text-2xs uppercase">
                <th className="p-3">Coolify Concept</th>
                <th className="p-3">Aethera Equivalent</th>
                <th className="p-3">Differences That Matter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-card/60">
                <td className="p-3 text-foreground font-semibold">Server (SSH)</td>
                <td className="p-3 text-lime">Server Agent (mTLS)</td>
                <td className="p-3 text-muted-foreground">
                  Outbound-only mTLS Go agent on port 9443 (with SSH fallback). Supports WireGuard private mesh (<code className="font-mono">aethera0</code>) across servers.
                </td>
              </tr>
              <tr className="hover:bg-card/60">
                <td className="p-3 text-foreground font-semibold">Application &amp; Compose</td>
                <td className="p-3 text-lime">Application</td>
                <td className="p-3 text-muted-foreground">
                  Reads <code className="font-mono">docker-compose.yml</code> from Git (with <code className="font-mono">build:</code> and per-service domains), auto-detects <code className="font-mono">EXPOSE</code> ports, and deploys PR previews.
                </td>
              </tr>
              <tr className="hover:bg-card/60">
                <td className="p-3 text-foreground font-semibold">One-Click Database</td>
                <td className="p-3 text-lime">Service from Template</td>
                <td className="p-3 text-muted-foreground">
                  PostgreSQL, MongoDB, Redis, MySQL, MariaDB, InfluxDB, Grafana, Prometheus, MinIO. Editable YAML with generated secrets.
                </td>
              </tr>
              <tr className="hover:bg-card/60">
                <td className="p-3 text-foreground font-semibold">S3 Backups &amp; Cron</td>
                <td className="p-3 text-lime">AEB1 Backups &amp; Tasks</td>
                <td className="p-3 text-muted-foreground">
                  Client-side encrypted S3/R2 backups (<code className="font-mono">AEB1</code>) with 1-click restore into a new service, plus typed <code className="font-mono">container.exec</code> scheduled tasks.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Import the Applications (0.4)</h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Under <strong>Settings &gt; Import</strong>, give Aethera your Coolify address and an API token with{" "}
          <code className="font-mono">read</code> and <code className="font-mono">read:sensitive</code>. You first see what would be
          created and what cannot be carried over, then choose the applications and the server. Nothing is deployed and automatic
          deploys stay off, so Coolify keeps serving. Services, databases, volumes, basic auth and custom options are not
          imported: set them up by hand, and delete the token afterwards.
        </p>
      </section>

      {/* Migration Steps */}
      <section className="space-y-8 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">5-Step Side-by-Side Playbook</h2>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="border border-border bg-card/60 p-6 space-y-3">
            <span className="font-mono text-xs font-bold text-lime">STEP 1 · INSTALL ON NEW SERVER &amp; ADD CLOUDFLARE DNS-01</span>
            <h3 className="text-lg font-bold text-foreground">Bring Up Aethera Next to Coolify</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Install Aethera on a new VPS while Coolify keeps serving production traffic. Back up <code className="font-mono">/opt/aethera/.env</code>.
              Add a Cloudflare DNS provider token (<code className="font-mono">Zone &gt; DNS &gt; Edit</code>) in Aethera so Traefik can issue Let&apos;s Encrypt
              certificates via DNS-01 <em>before</em> you switch DNS records (and ensure Cloudflare SSL/TLS mode is <strong>Full (strict)</strong>).
            </p>
          </div>

          {/* Step 2 */}
          <div className="border border-border bg-card/60 p-6 space-y-3">
            <span className="font-mono text-xs font-bold text-lime">STEP 2 · RECREATE SERVICES &amp; APPLICATIONS</span>
            <h3 className="text-lg font-bold text-foreground">Verify on Automatic `sslip.io` or Wildcard Domains</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Create your services (PostgreSQL, MongoDB, Redis, InfluxDB, Grafana, Prometheus), import your applications, and point
              their variables at the new service names. Every app gets an automatic <code className="font-mono">&lt;slug&gt;-&lt;id&gt;.&lt;ip&gt;.sslip.io</code> domain so you can test the entire stack
              before touching production DNS. Set up your Cloudflare R2 backup policies and test restoring one backup into a new service.
            </p>
          </div>

          {/* Step 3 */}
          <div className="border border-border bg-card/60 p-6 space-y-3">
            <span className="font-mono text-xs font-bold text-lime">STEP 3 · REHEARSE &amp; RUN FINAL DATA COPY</span>
            <h3 className="text-lg font-bold text-foreground">Copy PostgreSQL, MongoDB, Redis &amp; Volumes</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              During the brief cut-over window, stop writes on Coolify and copy your stateful data:
            </p>
            <CodeBlock
              language="bash"
              code={`# PostgreSQL (custom format dump & restore)
docker exec -t <coolify-postgres> pg_dump -U <user> -d <db> --format=custom --no-owner > turnone.dump
docker exec -i <aethera-postgres> pg_restore -U <user> -d <db> --no-owner --clean --if-exists < turnone.dump

# MongoDB (compressed archive dump & restore)
docker exec <coolify-mongo> mongodump --username <user> --password '<pw>' --authenticationDatabase admin --archive --gzip > turnone.archive.gz
docker exec -i <aethera-mongo> mongorestore --username admin --password '<pw>' --authenticationDatabase admin --archive --gzip --drop < turnone.archive.gz`}
            />
          </div>

          {/* Step 4 */}
          <div className="border border-border bg-card/60 p-6 space-y-3">
            <span className="font-mono text-xs font-bold text-lime">STEP 4 · SWITCH DNS</span>
            <h3 className="text-lg font-bold text-foreground">Point Production Records at Aethera</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Point your DNS A/CNAME records to the Aethera server IP (with Cloudflare DNS-01 configured, HTTPS certificates are already active on the very first request).
              Verify login, writes, and background jobs in the Dashboard and Logs.
            </p>
          </div>

          {/* Step 5 */}
          <div className="border border-border bg-card/60 p-6 space-y-3">
            <span className="font-mono text-xs font-bold text-lime">STEP 5 · 7-DAY ROLLBACK WINDOW → WIPE &amp; JOIN AS SERVER #2</span>
            <h3 className="text-lg font-bold text-foreground">Repurpose the Old Coolify VPS</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Leave the old Coolify server untouched for 7 days as an instant DNS rollback. Once confident, wipe the old server, run{" "}
              <code className="font-mono">install-agent.sh</code> from <strong>Servers &gt; Add server</strong> to join it to Aethera as server #2,
              and enable the WireGuard mesh in <strong>Settings &gt; Network</strong>!
            </p>
          </div>
        </div>
      </section>

      {/* Migration Checklist */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Migration Verification Checklist</h2>
        <div className="border border-border bg-card/40 p-6 space-y-2.5 font-mono text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckSquare className="size-4 text-lime shrink-0" />
            <span>Inventory complete: repos, build methods, .env secrets, volumes, and DB sizes recorded</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckSquare className="size-4 text-lime shrink-0" />
            <span>Aethera installed on new server; /opt/aethera/.env (AETHERA_MASTER_KEY) backed up offline</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckSquare className="size-4 text-lime shrink-0" />
            <span>Cloudflare DNS-01 token added, SSL mode Full (strict), certificates issued pre-cutover</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckSquare className="size-4 text-lime shrink-0" />
            <span>S3/R2 backup destination and schedules configured; one backup restored into a new service</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckSquare className="size-4 text-lime shrink-0" />
            <span>Data copied, DNS switched, Coolify kept untouched for 7 days before joining as Server #2</span>
          </div>
        </div>
      </section>
    </div>
  );
}
