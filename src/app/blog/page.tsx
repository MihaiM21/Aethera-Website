import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User, Tag } from "lucide-react";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { BLOG_POSTS } from "@/lib/blog-data";

export const metadata = {
  title: "Blog & Engineering Notes",
  description: "Articles, release notes, and architecture deep dives from the creators of Aethera Forge.",
};

export default function BlogIndexPage() {
  return (
    <div className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <Eyebrow>ENGINEERING & RELEASES</Eyebrow>
        <h1 className="text-4xl sm:text-5xl font-sans font-bold tracking-tight text-foreground">
          Articles & Updates
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
          Deep dives into self-hosted architecture, agent protocols, zero-downtime migrations, and release notes.
        </p>
      </div>

      {/* Post List */}
      <div className="space-y-8">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="border border-border bg-card/60 p-6 sm:p-8 space-y-4 transition-all duration-150 hover:border-lime/40 hover:bg-card"
          >
            <div className="flex flex-wrap items-center gap-4 text-2xs font-mono text-muted-foreground">
              <span className="px-2 py-0.5 border border-lime/30 bg-lime/10 text-lime uppercase tracking-wider font-semibold">
                {post.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="size-3" />
                <span>{post.date}</span>
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3" />
                <span>{post.readTime}</span>
              </span>
              <span className="flex items-center gap-1">
                <User className="size-3" />
                <span>{post.author}</span>
              </span>
            </div>

            <h2 className="text-2xl font-bold text-foreground">
              <Link href={`/blog/${post.slug}`} className="hover:text-lime transition-colors">
                {post.title}
              </Link>
            </h2>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>

            <div className="pt-2">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-lime hover:underline"
              >
                <span>Read article</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
