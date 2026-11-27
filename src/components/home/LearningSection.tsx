"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Compass,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { LearningGroup } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

const groupMeta: Record<
  string,
  { status: string; tone: "accent" | "cyan" | "emerald" | "default"; icon: LucideIcon }
> = {
  "Currently learning": { status: "Active", tone: "accent", icon: Sparkles },
  "Recently explored": { status: "Explored", tone: "cyan", icon: Check },
  "Technologies to master": { status: "Next", tone: "emerald", icon: Compass },
  "Learning milestones": { status: "Foundation", tone: "default", icon: Check },
};

type LearningSectionProps = {
  learning: {
    intro: string;
    groups: LearningGroup[];
  };
};

export function LearningSection({ learning }: LearningSectionProps) {
  return (
    <section
      id="learning"
      className="section-anchor section-y relative overflow-hidden border-y border-line/60 bg-surface/15"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-20" />

      <div className="container-x relative">
        <SectionHeading
          index="08"
          eyebrow="Learning journey"
          title={
            <>
              A dashboard,
              <br />
              <span className="text-gradient">not a finish line.</span>
            </>
          }
          description={learning.intro}
        />

        <div className="relative">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block" />

          <div className="grid gap-3 lg:grid-cols-4">
            {learning.groups.map((group, index) => {
              const meta = groupMeta[group.title] ?? {
                status: "Learning",
                tone: "default" as const,
                icon: Sparkles,
              };
              const Icon = meta.icon;
              return (
                <Reveal key={group.title} delay={0.04 * index} className="h-full">
                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    className={cn(
                      "relative flex h-full flex-col rounded-2xl border bg-surface/45 p-5 backdrop-blur-sm",
                      index === 0 ? "border-accent/30" : "border-line",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "relative z-10 flex h-8 w-8 items-center justify-center rounded-full border bg-surface",
                          index === 0
                            ? "border-accent/40 text-accent"
                            : "border-line text-muted",
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {index === 0 ? (
                          <span className="absolute inset-0 animate-ping rounded-full border border-accent/20" />
                        ) : null}
                      </span>
                      <Tag tone={meta.tone}>{meta.status}</Tag>
                    </div>

                    <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                      0{index + 1} / Learning
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-tight tracking-[-0.025em]">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-6 text-muted">
                      {group.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-line/70 pt-4">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-[12px] leading-5 text-muted"
                        >
                          <span
                            className={cn(
                              "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                              index === 0
                                ? "bg-accent"
                                : index === 1
                                  ? "bg-cyan"
                                  : index === 2
                                    ? "bg-emerald"
                                    : "bg-muted/50",
                            )}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <Compass className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-base tracking-[-0.01em]">
                  No invented percentages.
                </p>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
                  Progress is described qualitatively: active, explored, next, and
                  foundation. The map changes as the work changes.
                </p>
              </div>
            </div>
            <Link
              href="/research"
              className="flex w-fit shrink-0 items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
            >
              See research notes <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}