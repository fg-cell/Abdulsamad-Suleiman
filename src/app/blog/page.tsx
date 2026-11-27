import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSiteContent } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Articles, field notes, and technical reflections on AI, blockchain, mobile, backend architecture, and the practice of building software.",
};

export default async function BlogPage() {
  const content = await getSiteContent();
  const [featured, ...rest] = content.posts;

  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title={
          <>
            Notes on building,
            <br />
            <span className="text-gradient">learning, and the space between.</span>
          </>
        }
        description="Technical articles, field notes, and reflections. Written to make the thinking visible, not to pretend the work is finished."
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{content.posts.length} entries</Tag>
            <Link
              href="/research"
              className="ml-1 flex items-center gap-1.5 text-xs text-muted transition hover:text-foreground"
            >
              Research notes <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <div className="container-x pb-24 pt-12 sm:pt-16">
        {featured ? (
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-line bg-surface/40 transition duration-500 hover:bg-surface/65 lg:grid-cols-[1.1fr_0.9fr]"
            >
              <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag tone="accent">{featured.category}</Tag>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    <CalendarDays className="h-3 w-3" /> {formatDate(featured.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    <Clock3 className="h-3 w-3" /> {featured.readingTime} read
                  </span>
                </div>
                <h2 className="mt-6 max-w-xl font-display text-3xl leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                  {featured.excerpt}
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-line/70 pt-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
                    Featured entry
                  </span>
                  <span className="flex items-center gap-2 text-xs text-foreground">
                    Read article
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition group-hover:border-accent/50 group-hover:bg-accent/10">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </div>

              <div className="relative hidden min-h-[280px] overflow-hidden border-l border-line/70 bg-gradient-to-br from-accent/[0.08] via-surface/20 to-cyan/[0.06] lg:block">
                <div className="absolute inset-0 dot-grid opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-line/70">
                    <div className="absolute inset-4 rounded-full border border-dashed border-line/50" />
                    <BookOpen className="h-8 w-8 text-accent" />
                  </div>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-muted/50">
                  <span>Journal / Featured</span>
                  <span>{featured.readingTime}</span>
                </div>
              </div>
            </Link>
          </Reveal>
        ) : null}

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={0.03 * (index % 2)} className="h-full">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-5 transition duration-500 hover:bg-surface/65 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <Tag tone={post.category === "AI" ? "accent" : "cyan"}>
                    {post.category}
                  </Tag>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    {formatDate(post.date)}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl leading-tight tracking-[-0.03em]">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">{post.excerpt}</p>

                <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4">
                  <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    <Clock3 className="h-3 w-3" /> {post.readingTime}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition group-hover:border-accent/50 group-hover:text-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface/40 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg tracking-[-0.02em]">
                Writing is a way of thinking.
              </p>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
                These entries are working notes. They are revised as the underlying
                understanding changes.
              </p>
            </div>
            <Link
              href="/#contact"
              className="flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
            >
              Suggest a topic <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to home
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}