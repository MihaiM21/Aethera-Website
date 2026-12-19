import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Home, BookOpen } from "lucide-react";
import { TerminalCard } from "@/components/aethera/terminal-card";
import { Eyebrow } from "@/components/aethera/eyebrow";

export default function NotFound() {
  return (
    <div className="py-20 max-w-xl mx-auto px-4 text-center space-y-8">
      <Eyebrow>ERROR 404</Eyebrow>
      <h1 className="text-4xl font-sans font-bold tracking-tight text-foreground">
        Resource Not Found
      </h1>
      <p className="text-sm text-muted-foreground leading-relaxed">
        The requested routing target does not exist or has been shifted in the cluster topology.
      </p>

      <TerminalCard path="network/404" label="NOT_FOUND" className="text-left max-w-md mx-auto">
        <div className="p-4 font-mono text-xs space-y-2 text-muted-foreground">
          <p><span className="text-danger">&gt; HTTP/2 404 Not Found</span></p>
          <p><span className="text-lime">&gt;</span> proxy router: host not recognized</p>
          <p><span className="text-lime">&gt;</span> suggested route: aethera://dashboard</p>
        </div>
      </TerminalCard>

      <div className="flex items-center justify-center gap-4 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-wider bg-primary hover:bg-primary-hover text-primary-foreground font-semibold transition-colors"
        >
          <Home className="size-3.5" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-wider border border-border hover:border-lime/40 bg-card hover:bg-card/80 text-foreground transition-colors"
        >
          <BookOpen className="size-3.5" />
          <span>Browse Docs</span>
        </Link>
      </div>
    </div>
  );
}
