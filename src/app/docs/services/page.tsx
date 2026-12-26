import * as React from "react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Services & Encrypted S3/R2 Backups · Aethera Forge Docs",
  description:
    "9 YAML service templates (PostgreSQL, Redis, MongoDB, MySQL, MariaDB, InfluxDB, Grafana, Prometheus, MinIO) and AEB1 client-side encrypted S3/R2 backups.",
};

const TEMPLATES = [
  { name: "PostgreSQL 17", backup: "pg_dump -Fc → pg_restore --clean --if-exists --no-owner (online)" },
  { name: "MongoDB", backup: "mongodump --archive --gzip → mongorestore --archive --gzip --drop (online)" },
  { name: "MySQL / MariaDB", backup: "mysqldump / mariadb-dump --single-transaction --all-databases (online)" },
  { name: "Redis 7", backup: "AOF enabled by default; optional redis-cli --rdb tar.gz snapshot" },
  { name: "InfluxDB 2", backup: "Named volume archive (tar.gz via read-only helper container)" },
  { name: "Grafana & Prometheus", backup: "Named volume archive; Grafana gets an automatic HTTP domain" },
  { name: "MinIO Object Storage (PGSTY Silo)", backup: "pgsty/silo RELEASE.2026-11-12T00-00-00Z · S3-compatible object storage with /data volume" },
];

export default function ServicesDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>DATA SERVICES &amp; BACKUPS · v0.4.0</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Service Templates &amp; Encrypted S3/R2 Backups
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Launch 9 built-in database and observability templates with generated secret credentials, private WireGuard
          mesh port binding, and client-side encrypted streaming backups to Cloudflare R2 or S3.
        </p>
      </div>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Built-in Templates &amp; Backup Engines</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TEMPLATES.map((t) => (
            <div key={t.name} className="border border-border bg-card/60 p-4 space-y-1.5">
              <h3 className="font-semibold text-foreground">{t.name}</h3>
              <p className="text-xs text-muted-foreground font-mono">{t.backup}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          Applications in the same environment reach a service by its name on the shared Docker network (e.g.{" "}
          <code className="font-mono text-foreground">postgres:5432</code>, <code className="font-mono text-foreground">redis:6379</code>).
          Across multiple servers, publish the port with scope <strong>Private network</strong> so apps on other servers connect via{" "}
          <code className="font-mono text-lime">&lt;server-mesh-ip&gt;:&lt;port&gt;</code> without exposing the database to the internet.
          As of v0.2.3, the MinIO template uses <code className="font-mono text-foreground">pgsty/silo</code> (PGSTY Silo, the maintained
          community build with web console) pinned to <code className="font-mono text-foreground">RELEASE.2026-11-12T00-00-00Z</code>;
          existing MinIO services can switch the image and redeploy while keeping <code className="font-mono">/data</code>.
        </p>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Client-Side Encrypted Backups (AEB1 Format)</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            Configure any S3-compatible bucket (Cloudflare R2 recommended, AWS S3, Backblaze B2, or MinIO) in{" "}
            <strong>Settings &gt; Backups</strong> and click <strong>Test connection</strong>. The Go agent streams dumps directly
            from the server to S3 using multipart upload after encrypting with <code className="font-mono">AEB1</code>
            (HKDF-SHA256 derived from <code className="font-mono">AETHERA_MASTER_KEY</code> + 64 KiB AES-256-GCM chunks with a final-chunk truncation flag).
          </p>
          <p>
            <strong className="text-foreground">Schedules, Retention &amp; Restore:</strong> Set cron schedules (default 03:00 daily) and
            retention (default 7 daily, 4 weekly, 6 monthly). Administrators can restore a backup <strong>into the same service</strong>
            (which automatically takes a pre-restore safety backup first) or <strong>into a new service</strong> to verify backup integrity without touching production.
          </p>
        </div>
        <CodeBlock
          filename="backup-master-key-check.sh"
          language="bash"
          code={`# Always keep a copy of AETHERA_MASTER_KEY offline (required to decrypt .aeb backups):
sudo grep '^AETHERA_MASTER_KEY=' /opt/aethera/.env`}
        />
      </section>
    </div>
  );
}
