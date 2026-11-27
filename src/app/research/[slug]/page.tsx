import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  FlaskConical,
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

type ResearchDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return defaultContent.research.map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: ResearchDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const entry = content.research.find((item) => item.slug === slug);

  if (!entry) return { title: "Research note not found" };

  return {
    title: entry.title,
    description: entry.summary,
    openGraph: {
      title: entry.title,
      description: entry.summary,
    },
  };
}

const statusTone = {
  Exploring: "accent",
  Ongoing: "cyan",
  Published: "emerald",
  Archived: "muted",
} as const;

export default async function ResearchDetailPage({
  params,
}: ResearchDetailProps) {
  const { slug } = await params;
  const content = await getSiteContent();
  const entry = content.research.find((item) => item.slug === slug);

  if (!entry) notFound();

  const related = content.research
    .filter(
      (item) =>
        item.slug !== entry.slug &&
        (item.category === entry.category ||
          item.tags.some((tag) => entry.tags.includes(tag))),
    )
    .slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`Research / ${entry.category}`}
        title={entry.title}
        description={entry.summary}
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone={statusTone[entry.status]}>{entry.status}</Tag>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              <CalendarDays className="h-3 w-3" /> {formatDate(entry.updated)}
            </span>
            {entry.tags.map((tag) => (
              <Tag key={tag} tone="muted">
                {tag}
              </Tag>
            ))}
          </div>
        }
      />

      <div className="container-x pb-24 pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-surface/40 p-5">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-accent" />
                <p className="eyebrow">Note metadata</p>
              </div>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Status
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">{entry.status}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Category
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">{entry.category}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Updated
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-sm text-foreground">
                    <Clock3 className="h-3.5 w-3.5 text-accent" />
                    {formatDate(entry.updated)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Tags
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-line/70 pt-4">
                <Link
                  href="/research"
                  className="flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> All research
                </Link>
              </div>
            </div>

            {related.length > 0 ? (
              <div className="mt-3 rounded-2xl border border-line bg-surface/30 p-5">
                <p className="eyebrow mb-3">Related notes</p>
                <ul className="space-y-3">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/research/${item.slug}`}
                        className="group flex items-start justify-between gap-2 text-sm text-muted transition hover:text-foreground"
                      >
                        <span>{item.title}</span>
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
              <Prose>{entry.body}</Prose>
            </Reveal>

            <div className="mt-12 flex flex-col gap-4 border-t border-line/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/research"
                className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to research
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
              >
                Discuss this note <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}