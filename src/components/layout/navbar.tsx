"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X, ArrowUpRight, MessageSquare } from "lucide-react";
import { Github } from "@/components/icons/github";
import { AetheraLogo } from "@/components/aethera/logo";
import { useTheme } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Features", href: "/features" },
  { name: "Get Started", href: "/get-started" },
  { name: "Docs", href: "/docs" },
  { name: "About", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolved, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200 border-b",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-border"
          : "bg-background/50 backdrop-blur-xs border-border/50"
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" aria-label="Aethera Forge Home">
          <AetheraLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors duration-150 rounded-xs",
                  isActive
                    ? "text-lime bg-card border border-border"
                    : "text-muted-foreground hover:text-foreground hover:bg-card/40"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Discord community link */}
          <a
            href="https://discord.gg"
            target="_blank"
            rel="noreferrer"
            aria-label="Discord Community"
            className="hidden sm:inline-flex items-center justify-center size-8 text-muted-foreground hover:text-foreground border border-border hover:border-border-strong bg-card/40 hover:bg-card transition-colors duration-150"
          >
            <MessageSquare className="size-4" />
          </a>

          {/* GitHub Star Link */}
          <a
            href="https://github.com/MihaiM21/Aethera-Forge"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border border-border hover:border-lime/50 bg-card/60 hover:bg-card transition-colors duration-150 text-foreground"
          >
            <Github className="size-3.5" />
            <span>GitHub</span>
            <span className="text-lime border-l border-border pl-1.5 ml-0.5">v0.4.0 · beta</span>
          </a>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle theme"
            className="inline-flex items-center justify-center size-8 text-muted-foreground hover:text-foreground border border-border hover:border-border-strong bg-card/40 hover:bg-card transition-colors duration-150 cursor-pointer"
          >
            {resolved === "dark" ? <Sun className="size-4 text-warning" /> : <Moon className="size-4 text-info" />}
          </button>

          {/* Deploy / Quick CTA */}
          <Link
            href="/get-started"
            className="hidden lg:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono font-medium uppercase tracking-wider bg-primary hover:bg-primary-hover text-primary-foreground transition-colors duration-150 border border-transparent shadow-xs"
          >
            <span>Deploy</span>
            <ArrowUpRight className="size-3.5" />
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center size-8 text-muted-foreground hover:text-foreground border border-border bg-card/40 cursor-pointer"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-border bg-background/95 backdrop-blur-md px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-xs font-mono uppercase tracking-wider border border-border bg-card/60",
                  pathname === link.href ? "text-lime border-lime" : "text-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <a
              href="https://github.com/MihaiM21/Aethera-Forge"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground"
            >
              <Github className="size-4" />
              <span>MihaiM21/Aethera-Forge</span>
            </a>
            <Link
              href="/get-started"
              className="inline-flex items-center gap-1 px-3 py-1 text-xs font-mono bg-primary text-primary-foreground font-semibold"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
