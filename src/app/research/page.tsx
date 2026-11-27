import { ArrowLeft, ArrowUpRight, FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSiteContent } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Research",
  description:
    "A research lab for local AI, agentic systems, blockchain applications, backend architecture, databases, and networking infrastructure.",
};

const statusTone = {
  Exploring: "accent",
  Ongoing: "cyan",
  Published: "emerald",
  Archived: "muted",
} as const;

export default async function ResearchPage() {
  const content = await getSiteContent();

  return (
    <>
      <PageHeader
        eyebrow="Research lab"
        title={
          <>
            Notes from
            <br />
            <span className="text-gradient">the edge of the map.</span>
          </>
        }
        description="Experiments, technical notes, and questions in progress. This is a record of exploration, not a claim of finished research."
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{content.research.length} notes</Tag>
            <Tag tone="cyan">Ongoing</Tag>
            <Link
              href="/blog"
              className="ml-1 flex items-center gap-1.5 text-xs text-muted transition hover:text-foreground"
            >
              Read the journal <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <div className="container-x pb-24 pt-12 sm:pt-16">
        <Reveal>
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-line bg-surface/35 p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
              <FlaskConical className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium">A lab, not a publication archive.</p>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
                Each note starts with a question. Some become prototypes; some stay
                as open threads. The status is always shown.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-3 md:grid-cols-2">
          {content.research.map((entry, index) => (
            <Reveal key={entry.slug} delay={0.03 * (index % 2)} className="h-full">
              <Link
                href={`/research/${entry.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-5 transition duration-500 hover:border-line hover:bg-surface/65 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60">
                    Note / {String(index + 1).padStart(2, "0")}
                  </span>
                  <Tag tone={statusTone[entry.status]}>{entry.status}</Tag>
                </div>

                <p className="mt-6 font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                  {entry.category}
                </p>
                <h2 className="mt-2 font-display text-2xl leading-tight tracking-[-0.03em]">
                  {entry.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {entry.summary}
                </p>

                <div className="mt-auto flex items-end justify-between gap-4 border-t border-line/70 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {entry.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line/70 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition group-hover:border-accent/50 group-hover:text-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface/40 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg tracking-[-0.02em]">
                Research questions are better shared.
              </p>
              <p className="mt-1 text-sm text-muted">
                Have a counterpoint, a reference, or a better question?
              </p>
            </div>
            <Link
              href="/#contact"
              className="flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
            >
              Start a research exchange <ArrowUpRight className="h-3.5 w-3.5" />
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