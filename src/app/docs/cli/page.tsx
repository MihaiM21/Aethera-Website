import * as React from "react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Host CLI Command (`aethera`) · Aethera Forge Docs",
  description: "Reference manual for the `/usr/local/bin/aethera` command installed on the control plane host.",
};

const CLI_COMMANDS = [
  {
    cmd: "aethera status",
    desc: "Prints the installed Aethera version and the status of all control-plane Docker Compose containers (aethera, postgres, redis, agent, updater).",
  },
  {
    cmd: "aethera version",
    desc: "Prints the currently installed Aethera release version from /opt/aethera/.env.",
  },
  {
    cmd: "aethera logs [service]",
    desc: "Follows the last 100 lines and live stream of logs for all services or a specific service (`aethera`, `postgres`, `redis`, `agent`, `updater`).",
  },
  {
    cmd: "aethera update [--version <v>]",
    desc: "Backs up PostgreSQL to /opt/aethera/backups, downloads the new release's docker-compose.yml and aethera-ctl.sh, pulls images, and restarts. If /ready does not answer within the timeout, it automatically restores the old compose file, version, and database backup.",
  },
  {
    cmd: "aethera backup",
    desc: "Writes a custom-format PostgreSQL dump (`pg_dump -Fc --no-owner`) of the control plane database to `/opt/aethera/backups/aethera-manual-<UTC>.dump`.",
  },
  {
    cmd: "aethera restore <file>",
    desc: "Stops the `aethera` control-plane container, restores the given dump into PostgreSQL (`pg_restore --clean --if-exists --no-owner`), and starts the control plane again.",
  },
  {
    cmd: "sudo aethera reset-password <email> [--stdin]",
    desc: "Generates and prints a new random password for the user (or reads one from standard input with `--stdin`), clears any login lockout, and revokes active sessions and API tokens.",
  },
  {
    cmd: "sudo aethera reset-2fa <email>",
    desc: "Resets two-factor authentication (TOTP) for a locked-out user, clears any login lockout, signs out active sessions, and keeps their password unchanged.",
  },
  {
    cmd: "aethera doctor",
    desc: "Diagnoses Docker, the stack, .env permissions, the master key, disk, backups and the gRPC port, and warns when first-run setup is open or the plain HTTP port is exposed.",
  },
  {
    cmd: "aethera backup-verify <file>",
    desc: "Checks that an AEB1 backup decrypts and authenticates with this installation's master key.",
  },
  {
    cmd: "sudo aethera recover --kit <file> (--backup <file> | --from-s3)",
    desc: "Restores the control plane from an encrypted Recovery Kit and a backup, local or from S3/R2.",
  },
  {
    cmd: "aethera backup-decrypt <in.aeb> <out.dump>",
    desc: "Decrypts an AEB1-encrypted control-plane database backup downloaded from an S3/R2 backup destination using the installation's master key in `/opt/aethera/.env`. The output file can then be passed to `aethera restore`.",
  },
];

export default function CliDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>HOST CLI UTILITY · /usr/local/bin/aethera</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          The `aethera` Host Command
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          The Linux installer places <code className="font-mono">/usr/local/bin/aethera</code> on the control plane host
          (the same POSIX script also runs in daemon mode inside the <code className="font-mono">updater</code> container
          when you click <em>Update</em> in Settings &gt; System).
        </p>
      </div>

      <section className="space-y-6 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Command Reference</h2>

        <div className="space-y-4">
          {CLI_COMMANDS.map((item) => (
            <div key={item.cmd} className="border border-border bg-card/60 p-5 space-y-2">
              <div className="flex items-center justify-between">
                <code className="font-mono text-sm font-bold text-lime bg-surface px-2 py-1 border border-border">
                  $ {item.cmd}
                </code>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Common Operational Workflows</h2>
        <CodeBlock
          language="bash"
          code={`# Check stack status and follow control plane logs
aethera status
aethera logs aethera

# Take a manual database backup before maintenance
aethera backup

# Update to the newest GitHub release (with automatic DB rollback on failure)
sudo aethera update

# Reset a locked-out or forgotten owner password
sudo aethera reset-password you@example.com
printf '%s\\n' 'new-passphrase-12-plus-chars' | sudo aethera reset-password you@example.com --stdin

# Reset 2FA for a locked-out user (keeps password)
sudo aethera reset-2fa you@example.com

# Decrypt an S3/R2 control-plane backup (.aeb) and restore it
aethera backup-decrypt backup.pgdump.aeb backup.dump
sudo aethera restore backup.dump`}
        />
      </section>
    </div>
  );
}
