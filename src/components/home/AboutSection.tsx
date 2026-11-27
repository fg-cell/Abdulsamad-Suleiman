"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { useState } from "react";
import type { About } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

type AboutSectionProps = {
  about: About;
};

export function AboutSection({ about }: AboutSectionProps) {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="section-anchor section-y relative overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[28rem] w-[28rem] rounded-full bg-accent/[0.04] blur-[120px]" />

      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              index="01"
              eyebrow="About"
              title={
                <>
                  A builder&apos;s mindset,
                  <br />
                  <span className="text-gradient">still in motion.</span>
                </>
              }
            />

            <Reveal delay={0.12}>
              <div className="editorial-quote relative mt-10 border-l border-accent/30 pl-6">
                <p className="font-display text-xl leading-9 tracking-[-0.02em] text-foreground sm:text-2xl">
                  {about.philosophy}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10">
                <p className="eyebrow mb-4">Areas of curiosity</p>
                <div className="flex flex-wrap gap-2">
                  {about.curiosity.map((item, index) => (
                    <Tag
                      key={item}
                      tone={index % 3 === 0 ? "accent" : index % 3 === 1 ? "cyan" : "emerald"}
                    >
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-9 rounded-2xl border border-line bg-surface/40 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Compass className="h-4 w-4 text-accent" />
                  <p className="eyebrow">Career ambitions</p>
                </div>
                <ul className="space-y-3">
                  {about.ambitions.map((ambition) => (
                    <li
                      key={ambition}
                      className="flex gap-3 text-sm leading-6 text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {ambition}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div>
            <div className="space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.05 + index * 0.05}>
                  <p className="text-[15px] leading-8 text-muted sm:text-base sm:leading-9">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12">
              <Reveal>
                <div className="mb-5 flex items-center justify-between">
                  <p className="eyebrow">Interactive biography</p>
                  <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60">
                    <Sparkles className="h-3 w-3 text-accent" /> Click to expand
                  </span>
                </div>
              </Reveal>

              <div className="relative border-l border-line pl-5 sm:pl-8">
                {about.timeline.map((entry, index) => {
                  const isActive = active === index;
                  return (
                    <Reveal key={`${entry.period}-${entry.title}`} delay={0.04 * index}>
                      <div className="relative pb-2">
                        <span
                          className={cn(
                            "absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background sm:-left-[42px]",
                            isActive ? "bg-accent" : "bg-line",
                          )}
                        />
                        <button
                          type="button"
                          onClick={() => setActive(isActive ? -1 : index)}
                          aria-expanded={isActive}
                          className={cn(
                            "group flex w-full items-start justify-between gap-4 rounded-xl border px-4 py-4 text-left transition duration-300 focus-ring",
                            isActive
                              ? "border-accent/30 bg-accent/[0.055]"
                              : "border-line/70 bg-surface/30 hover:border-line hover:bg-surface/60",
                          )}
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                                {entry.period}
                              </span>
                              <span className="h-px w-4 bg-line" />
                              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60">
                                {entry.tag}
                              </span>
                            </div>
                            <p className="mt-2 font-display text-base tracking-[-0.01em] text-foreground sm:text-lg">
                              {entry.title}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition",
                              isActive
                                ? "rotate-45 border-accent/40 text-accent"
                                : "border-line text-muted group-hover:text-foreground",
                            )}
                          >
                            <span className="text-sm leading-none">+</span>
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isActive ? (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="px-4 pb-4 pt-3 text-sm leading-7 text-muted">
                                {entry.description}
                              </p>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <Reveal delay={0.1}>
              <div className="mt-10 flex items-center justify-between rounded-2xl border border-line bg-surface/40 p-5">
                <div>
                  <p className="font-display text-lg tracking-[-0.02em]">
                    The map is still being drawn.
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Projects, research, and learning are documented as they evolve.
                  </p>
                </div>
                <a
                  href="#expertise"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-foreground"
                  aria-label="Continue to expertise"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}