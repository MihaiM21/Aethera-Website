import * as React from "react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { CodeBlock } from "@/components/aethera/code-block";

export const metadata = {
  title: "Secrets, Notifications & Scheduled Tasks · Aethera Forge Docs",
  description:
    "AES-256-GCM encrypted secrets, shared and preview-only variables, email, chat and webhook notifications, and container.exec scheduled tasks.",
};

export default function SecretsDocPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <Eyebrow>SECRETS, ALERTS &amp; CRON · v0.4.0</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Secrets, Notifications &amp; Scheduled Tasks
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Protect production credentials with AES-256-GCM envelope encryption, isolate PR preview variables,
          automate container cron jobs, and monitor your fleet with deduplicated email, chat and webhook alerts.
        </p>
      </div>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Two-Factor Authentication (TOTP)</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            Enable TOTP 2FA for UI sign-ins under <strong>Settings &gt; Account</strong> using any authenticator app (1Password, Bitwarden,
            Google Authenticator, etc.). Setup provides a QR code and 10 one-time recovery codes; secrets are encrypted under{" "}
            <code className="font-mono">AETHERA_MASTER_KEY</code>, wrong codes count toward account lockout, and codes are rate-limited and single-use.
          </p>
          <p>
            Owners can require 2FA organization-wide in <strong>Settings &gt; Members</strong> (members without 2FA land on the setup screen;
            the members list shows <code className="font-mono">2fa</code> / <code className="font-mono">no 2fa</code>). API tokens are unaffected
            so CI keeps deploying. To recover a locked-out user from the host, run{" "}
            <code className="font-mono text-foreground">sudo aethera reset-2fa &lt;email&gt;</code> (clears lockout, signs out sessions, keeps password).
          </p>
          <p>
            On the API, <code className="font-mono">POST /auth/login</code> responds with <code className="font-mono">401 auth.two_factor_required</code>{" "}
            and a <code className="font-mono">challenge</code> completed via <code className="font-mono">POST /auth/login/two-factor</code>;{" "}
            <code className="font-mono">GET /auth/me</code> adds <code className="font-mono">twoFactorEnabled</code> and{" "}
            <code className="font-mono">twoFactorEnrolmentRequired</code>. Enrolment, on/off toggles, recovery code use, new recovery codes,
            org policy changes, and host resets are all recorded in the audit log.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Encrypted Secrets &amp; Preview-Only Variables</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            Environment variables marked as <strong>Secret</strong> (along with registry passwords, Git tokens, S3 credentials,
            and SMTP/Resend keys) are encrypted at rest with <strong>AES-256-GCM</strong> under <code className="font-mono">AETHERA_MASTER_KEY</code>.
            Values are masked in the UI and deployment logs, and revealing a secret requires the Administrator/Owner role (recorded in the audit log).
          </p>
          <p>
            <strong>Shared variables</strong> of a project or an environment are used by referring to them with{" "}
            <code className="font-mono">{"{{project.NAME}}"}</code> or <code className="font-mono">{"{{environment.NAME}}"}</code>.{" "}
            <strong>Import .env</strong> stores the names you tick as secrets. Pull request previews do not get production secrets
            unless an administrator turns that on.
          </p>
          <p>
            Variables can also be marked <strong>Preview only</strong>: they override regular variables of the same name inside Pull Request
            preview deployments (for example, pointing previews at a staging database or sandbox API key) while production deployments never see them.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Email, Chat &amp; Signed Webhook Notifications</h2>
        <div className="border border-border bg-card/60 p-6 space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <p>
            In <strong>Settings &gt; Notifications</strong>, configure <strong>SMTP</strong>, <strong>Resend</strong>, or a signed{" "}
            <strong>Webhook</strong> channel (<code className="font-mono">X-Aethera-Signature: sha256=&lt;hmac&gt;</code>), or <strong>Discord</strong>,{" "}
            <strong>Slack</strong> and <strong>Telegram</strong>, with per-event toggles for:
          </p>
          <ul className="list-disc pl-5 space-y-1 font-mono text-xs">
            <li>Deployment, backup, and scheduled task failures (and optional successes)</li>
            <li>Server agent unreachable for 2+ minutes (and recovery when it reconnects)</li>
            <li>Server disk usage &gt; 85% or memory usage &gt; 90% for 5+ minutes</li>
            <li>Managed container died, OOM-killed, or restarting in a loop</li>
            <li>TLS certificates expiring within 14 days or failing validation, plus new Aethera releases</li>
          </ul>
          <p>
            Alerts are deduplicated in the <strong>Monitoring</strong> section, send a reminder every 6 hours while open, and send a
            recovery notification as soon as the condition clears.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-bold text-foreground">Scheduled Tasks (`container.exec`)</h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          On any application or service, open the <strong>Scheduled tasks</strong> tab to run commands on a five-field cron schedule
          (or click <em>Run now</em>). Commands execute inside the running workload container via the typed{" "}
          <code className="font-mono">container.exec</code> agent RPC—never on the host shell—with full run history, live output logs,
          and failure notifications.
        </p>
        <CodeBlock
          filename="scheduled-task-example.sh"
          language="bash"
          code={`# Example cron: every day at 02:30 UTC inside the app container
30 2 * * *   php artisan schedule:run --no-interaction`}
        />
      </section>
    </div>
  );
}
