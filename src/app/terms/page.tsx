import * as React from "react";
import Link from "next/link";
import { Eyebrow } from "@/components/aethera/eyebrow";

export const metadata = {
  title: "Terms of Service · Open Source License",
  description: "Terms governing the use of Aethera Forge open-source software and documentation.",
};

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <Eyebrow>LEGAL & LICENSING</Eyebrow>
        <h1 className="text-4xl font-sans font-bold tracking-tight text-foreground">Terms of Service</h1>
        <p className="text-xs font-mono text-muted-foreground">Effective Date: October 2026 · Apache License 2.0</p>
      </div>

      <div className="border border-border bg-card/60 p-6 sm:p-8 space-y-8 text-xs sm:text-sm text-foreground/80 leading-relaxed font-sans">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">1. Open Source Software License</h2>
          <p>
            Aethera Forge is free, open-source software distributed under the terms of the{" "}
            <a
              href="https://www.apache.org/licenses/LICENSE-2.0"
              target="_blank"
              rel="noreferrer"
              className="text-lime hover:underline font-mono"
            >
              Apache License, Version 2.0
            </a>{" "}
            (the &quot;License&quot;). You may obtain a copy of the License at the Apache Software Foundation.
          </p>
          <p>
            By downloading, installing, compiling, or using Aethera Forge, you agree to comply with and be bound
            by the terms and conditions set forth in the License.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">2. Permitted Uses</h2>
          <p>
            Under the Apache 2.0 License, you are granted the perpetual, worldwide, non-exclusive, no-charge,
            royalty-free copyright license to reproduce, prepare derivative works of, publicly display, publicly perform,
            sublicense, and distribute the software and such derivative works in source or object form, for both
            personal and commercial purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">3. Self-Hosted Infrastructure Responsibility</h2>
          <p>
            Aethera Forge is self-hosted software deployed onto your own server hardware or third-party cloud
            infrastructure. You are solely responsible for:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground font-mono text-2xs sm:text-xs">
            <li>Securing your server operating system, root access, and firewall settings</li>
            <li>Configuring backups of persistent application databases and volumes</li>
            <li>Compliance with all applicable laws and regulations regarding the data you host or process</li>
            <li>Proper key management for your AES-256-GCM master encryption keys</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">4. Disclaimer of Warranty (&quot;AS IS&quot;)</h2>
          <div className="p-4 border border-border bg-surface font-mono text-2xs text-muted-foreground leading-relaxed">
            UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING, LICENSOR PROVIDES THE WORK (AND EACH
            CONTRIBUTOR PROVIDES ITS CONTRIBUTIONS) ON AN &quot;AS IS&quot; BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
            KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, WITHOUT LIMITATION, ANY WARRANTIES OR CONDITIONS OF TITLE,
            NON-INFRINGEMENT, MERCHANTABILITY, OR FITNESS FOR A PARTICULAR PURPOSE. YOU ARE SOLELY RESPONSIBLE FOR
            DETERMINING THE APPROPRIATENESS OF USING OR REDISTRIBUTING THE WORK.
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">5. Limitation of Liability</h2>
          <p>
            In no event and under no legal theory, whether in tort (including negligence), contract, or otherwise,
            shall any contributor or maintainer be liable to you for damages, including any direct, indirect, special,
            incidental, or consequential damages of any character arising as a result of this License or out of the
            use or inability to use the Work (including but not limited to damages for loss of goodwill, work stoppage,
            computer failure or malfunction, loss of data, or any and all other commercial damages or losses).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">6. Trademark & Brand Notice</h2>
          <p>
            The names &quot;Aethera&quot;, &quot;Aethera Forge&quot;, and &quot;Turn One&quot; are names associated with the original project
            maintainers. This License does not grant permission to use the trade names, trademarks, service marks,
            or product names of the Licensor, except as required for reasonable and customary use in describing the
            origin of the software.
          </p>
        </section>
      </div>
    </div>
  );
}
