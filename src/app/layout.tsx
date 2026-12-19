import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aethera Forge — Self-hosted Infrastructure. Simple Deployments. Full Control.",
    template: "%s · Aethera Forge",
  },
  description:
    "Self-hosted infrastructure and modern deployment platform for running applications, services, and containers on your own servers with zero vendor lock-in.",
  keywords: [
    "self-hosted",
    "deployment platform",
    "coolify alternative",
    "paas",
    "docker",
    "traefik",
    "mtls",
    "devops",
    "infrastructure",
    "open-source",
  ],
  authors: [{ name: "Mihai M. (Turn One)" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-lime/20 selection:text-lime">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 ae-grid-bg">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
