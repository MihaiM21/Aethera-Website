import * as React from "react";
import { Eyebrow } from "@/components/aethera/eyebrow";

export const metadata = {
  title: "Privacy Policy · Zero Telemetry Commitment",
  description: "Aethera Forge privacy policy: zero telemetry, zero surveillance, absolute data ownership.",
};

export default function PrivacyPage() {
  return (
    <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <Eyebrow>DATA PRIVACY</Eyebrow>
        <h1 className="text-4xl font-sans font-bold tracking-tight text-foreground">Privacy Policy</h1>
        <p className="text-xs font-mono text-muted-foreground">Last updated: October 2026 · Built on principles of digital sovereignty</p>
      </div>

      <div className="border border-border bg-card/60 p-6 sm:p-8 space-y-8 text-xs sm:text-sm text-foreground/80 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">1. Absolute Zero Telemetry Commitment</h2>
          <p>
            The software distributed under the name <strong className="text-foreground">Aethera Forge</strong> does NOT contain
            any phone-home telemetry, usage analytics, heartbeat tracking, crash reporting services, or advertising identifiers.
          </p>
          <p>
            When you run Aethera Forge, the software communicates exclusively with the server endpoints you configure
            (such as your git providers, container registries, and server agents). No metadata, logs, or system
            telemetry is ever transmitted to the project authors, Turn One, or any third-party analytics vendor.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">2. Where Your Data Lives</h2>
          <p>
            All application credentials, environment secrets, user databases, deploy history, and system audit logs
            remain stored strictly on the server nodes you provision. Your data stays in your physical control, subject
            entirely to your local jurisdiction and hosting provider policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">3. Presentation Website Analytics</h2>
          <p>
            This presentation website (<code className="font-mono text-lime">aethera.dev</code> or static host) does NOT use
            invasive tracking cookies, browser fingerprinting, or cross-site advertising trackers. If static access logs
            are maintained by the web server (such as Cloudflare or GitHub Pages), they are processed strictly for DDoS
            mitigation and basic network connectivity verification.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">4. Cryptographic Storage of Environment Secrets</h2>
          <p>
            All secrets entered into the Aethera Forge interface (API keys, git tokens, database passwords) are
            immediately encrypted with AES-256-GCM. The encryption keys remain solely on your host machine in your
            local `.env` file or designated secret storage volume.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">5. GDPR & CCPA Compliance</h2>
          <p>
            Because Aethera Forge is self-hosted and does not operate as a hosted multi-tenant cloud service, you act
            as both the Data Controller and Data Processor for any information processed on your instances. You retain
            full ability to export, modify, or permanently purge any records from your PostgreSQL databases.
          </p>
        </section>
      </div>
    </div>
  );
}
