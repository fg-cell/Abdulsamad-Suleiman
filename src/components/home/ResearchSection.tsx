"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { ResearchEntry } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

type ResearchSectionProps = {
  entries: ResearchEntry[];
};

const statusTone = {
  Exploring: "accent",
  Ongoing: "cyan",
  Published: "emerald",
  Archived: "muted",
} as const;

export function ResearchSection({ entries }: ResearchSectionProps) {
  const [activeSlug, setActiveSlug] = useState(entries[0]?.slug ?? "");
  const active = entries.find((entry) => entry.slug === activeSlug) ?? entries[0];

  if (!active) {
    return (
      <section id="research" className="section-anchor section-y">
        <div className="container-x">
          <SectionHeading
            index="05"
            eyebrow="Research lab"
            title="A lab for questions that refuse to stay small."
          />
        </div>
      </section>
    );
  }

  return (
    <section
      id="research"
      className="section-anchor section-y relative overflow-hidden"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-emerald/[0.035] blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          index="05"
          eyebrow="Research & technology exploration"
          title={
            <>
              A lab for questions
              <br />
              <span className="text-gradient">that refuse to stay small.</span>
            </>
          }
          description="Notes, experiments, and technical questions in progress. This is a record of exploration — not a claim of finished research."
        />

        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-line bg-surface/35">
              <div className="flex items-center justify-between border-b border-line/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <FlaskConical className="h-4 w-4 text-accent" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Lab index / {entries.length} notes
                  </span>
                </div>
                <Link
                  href="/research"
                  className="flex items-center gap-1.5 text-[10px] text-muted transition hover:text-foreground"
                >
                  Open lab <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="divide-y divide-line/60">
                {entries.map((entry, index) => {
                  const isActive = entry.slug === active.slug;
                  return (
                    <button
                      key={entry.slug}
                      type="button"
                      onClick={() => setActiveSlug(entry.slug)}
                      className={cn(
                        "group flex w-full items-start gap-3 px-4 py-3.5 text-left transition",
                        isActive
                          ? "bg-accent/[0.06]"
                          : "hover:bg-background/40",
                      )}
                      aria-pressed={isActive}
                    >
                      <span
                        className={cn(
                          "mt-1 font-mono text-[9px] tabular-nums",
                          isActive ? "text-accent" : "text-muted/50",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block truncate text-sm transition",
                            isActive
                              ? "text-foreground"
                              : "text-muted group-hover:text-foreground",
                          )}
                        >
                          {entry.title}
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                            {entry.category}
                          </span>
                          <span
                            className={cn(
                              "h-1 w-1 rounded-full",
                              entry.status === "Ongoing"
                                ? "bg-cyan"
                                : entry.status === "Exploring"
                                  ? "bg-accent"
                                  : "bg-emerald",
                            )}
                          />
                          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/50">
                            {entry.status}
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-surface/50">
              <div className="pointer-events-none absolute inset-0 dot-grid opacity-25" />
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/[0.08] blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full flex-col p-5 sm:p-7"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag tone={statusTone[active.status]}>{active.status}</Tag>
                    <Tag tone="muted">{active.category}</Tag>
                    <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.14em] text-muted/50">
                      Updated {active.updated}
                    </span>
                  </div>

                  <div className="mt-8 flex items-start gap-3">
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">
                      {active.title}
                    </h3>
                  </div>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
                    {active.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {active.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-4 border-t border-line/70 pt-5">
                    <p className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                      <Sparkles className="h-3 w-3 text-accent" />
                      Research note / {active.category}
                    </p>
                    <Link
                      href={`/research/${active.slug}`}
                      className="group flex shrink-0 items-center gap-2 text-xs text-foreground"
                    >
                      Read note
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition group-hover:border-accent/50 group-hover:bg-accent/10">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}