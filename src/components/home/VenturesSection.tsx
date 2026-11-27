"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";
import type { Venture } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

type VenturesSectionProps = {
  ventures: Venture[];
};

const tones = [
  {
    wrap: "from-accent/[0.12] via-surface/40 to-cyan/[0.06]",
    line: "border-accent/25",
    text: "text-accent",
  },
  {
    wrap: "from-cyan/[0.1] via-surface/40 to-emerald/[0.05]",
    line: "border-cyan/25",
    text: "text-cyan",
  },
  {
    wrap: "from-emerald/[0.1] via-surface/40 to-accent/[0.05]",
    line: "border-emerald/25",
    text: "text-emerald",
  },
];

export function VenturesSection({ ventures }: VenturesSectionProps) {
  return (
    <section
      id="ventures"
      className="section-anchor section-y relative overflow-hidden border-y border-line/60 bg-surface/15"
    >
      <div className="pointer-events-none absolute left-1/3 top-0 h-[24rem] w-[24rem] rounded-full bg-accent/[0.04] blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          index="06"
          eyebrow="Entrepreneurship & innovation"
          title={
            <>
              Ideas with a
              <br />
              <span className="text-gradient">business-shaped edge.</span>
            </>
          }
          description="Venture concepts, product experiments, and innovation notes. These are starting points for research and validation — not claims of traction."
        />

        <div className="grid gap-3 lg:grid-cols-3">
          {ventures.map((venture, index) => {
            const tone = tones[index % tones.length];
            return (
              <Reveal key={venture.name} delay={0.05 * index} className="h-full">
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border bg-gradient-to-br p-5 sm:p-6",
                    tone.wrap,
                    tone.line,
                  )}
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/5" />
                  <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border border-white/5" />

                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      Venture / 0{index + 1}
                    </span>
                    <Tag tone={index === 0 ? "accent" : index === 1 ? "cyan" : "emerald"}>
                      {venture.status}
                    </Tag>
                  </div>

                  <div className="mt-8 flex items-center gap-2">
                    <Lightbulb className={cn("h-4 w-4", tone.text)} />
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                      Concept note
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl leading-tight tracking-[-0.03em]">
                    {venture.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {venture.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-6">
                    {venture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line/70 bg-background/20 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line/60 pt-4">
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/50">
                      Research required
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition group-hover:border-accent/50 group-hover:text-foreground">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-base tracking-[-0.01em]">
                  Entrepreneurship is a design constraint.
                </p>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
                  Who is it for, what does it cost, why now, and what has to be true
                  for it to work? Those questions come before the pitch deck.
                </p>
              </div>
            </div>
            <a
              href="#contact"
              className="flex w-fit shrink-0 items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
            >
              Discuss an idea <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}