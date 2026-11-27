import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  BookOpen,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { defaultContent } from "@/content/site";
import { getSiteContent } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

export const revalidate = 60;

type BlogDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return defaultContent.posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const post = content.posts.find((entry) => entry.slug === slug);

  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const content = await getSiteContent();
  const post = content.posts.find((entry) => entry.slug === slug);

  if (!post) notFound();

  const related = content.posts
    .filter((entry) => entry.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`Journal / ${post.category}`}
        title={post.title}
        description={post.excerpt}
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{post.category}</Tag>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              <CalendarDays className="h-3 w-3" /> {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              <Clock3 className="h-3 w-3" /> {post.readingTime} read
            </span>
          </div>
        }
      />

      <div className="container-x pb-24 pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-surface/40 p-5">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-accent" />
                <p className="eyebrow">Article metadata</p>
              </div>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Category
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">{post.category}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Published
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-sm text-foreground">
                    <CalendarDays className="h-3.5 w-3.5 text-accent" />
                    {formatDate(post.date)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Reading time
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-sm text-foreground">
                    <Clock3 className="h-3.5 w-3.5 text-accent" />
                    {post.readingTime}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-line/70 pt-4">
                <Link
                  href="/blog"
                  className="flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> All articles
                </Link>
              </div>
            </div>

            {related.length > 0 ? (
              <div className="mt-3 rounded-2xl border border-line bg-surface/30 p-5">
                <p className="eyebrow mb-3">More notes</p>
                <ul className="space-y-3">
                  {related.map((entry) => (
                    <li key={entry.slug}>
                      <Link
                        href={`/blog/${entry.slug}`}
                        className="group flex items-start justify-between gap-2 text-sm text-muted transition hover:text-foreground"
                      >
                        <span>{entry.title}</span>
                        <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 opacity-40 transition group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>

          <article className="min-w-0">
            <Reveal>
              <Prose>{post.body}</Prose>
            </Reveal>

            <div className="mt-12 flex flex-col gap-4 border-t border-line/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to journal
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
              >
                Discuss this article <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}