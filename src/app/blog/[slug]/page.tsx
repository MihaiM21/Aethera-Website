import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, Tag } from "lucide-react";
import { Github } from "@/components/icons/github";
import { Eyebrow } from "@/components/aethera/eyebrow";
import { BLOG_POSTS } from "@/lib/blog-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Back button */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-lime transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Articles</span>
        </Link>
      </div>

      {/* Article Header */}
      <div className="space-y-4 border-b border-border pb-8">
        <Eyebrow>{post.category}</Eyebrow>
        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-foreground leading-[1.15]">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground pt-2">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            <span>{post.date}</span>
          </span>
          <span>·</span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            <span>{post.readTime}</span>
          </span>
          <span>·</span>
          <span className="flex items-center gap-1.5">
            <User className="size-3.5" />
            <span>{post.author}</span>
          </span>
        </div>
      </div>

      {/* Article Content */}
      <div className="border border-border bg-card/60 p-6 sm:p-10 space-y-6 text-sm sm:text-base text-foreground/85 leading-relaxed font-sans">
        <p className="text-base sm:text-lg font-medium text-foreground leading-relaxed border-l-2 border-lime pl-4 italic">
          {post.excerpt}
        </p>

        {post.content.map((paragraph, idx) => (
          <p key={idx} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Footer Callout */}
      <div className="border border-border bg-card/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <span className="text-muted-foreground">Interested in discussing this post?</span>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/MihaiM21/Aethera-Forge/discussions"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border hover:border-lime text-foreground"
          >
            <Github className="size-3.5" />
            <span>Join GitHub Discussion</span>
          </a>
        </div>
      </div>
    </article>
  );
}
