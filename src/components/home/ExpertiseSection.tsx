"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Blocks,
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Network,
  Server,
  Sparkles,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Skill, SkillCategory } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, LucideIcon> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  ai: BrainCircuit,
  blockchain: Blocks,
  networking: Network,
  tools: Terminal,
};

const positions = [
  { left: "50%", top: "6%" },
  { left: "78%", top: "19%" },
  { left: "89%", top: "50%" },
  { left: "78%", top: "81%" },
  { left: "50%", top: "94%" },
  { left: "22%", top: "81%" },
  { left: "11%", top: "50%" },
  { left: "22%", top: "19%" },
];

const accentClasses = {
  accent: {
    text: "text-accent",
    border: "border-accent/30",
    bg: "bg-accent/10",
    dot: "bg-accent",
    glow: "shadow-[0_0_50px_-15px_rgb(46_124_246/0.6)]",
  },
  cyan: {
    text: "text-cyan",
    border: "border-cyan/30",
    bg: "bg-cyan/10",
    dot: "bg-cyan",
    glow: "shadow-[0_0_50px_-15px_rgb(34_211_238/0.6)]",
  },
  emerald: {
    text: "text-emerald",
    border: "border-emerald/30",
    bg: "bg-emerald/10",
    dot: "bg-emerald",
    glow: "shadow-[0_0_50px_-15px_rgb(52_211_153/0.6)]",
  },
};

type ExpertiseProps = {
  categories: SkillCategory[];
};

type SelectedSkill = {
  category: SkillCategory;
  skill: Skill;
};

export function ExpertiseSection({ categories }: ExpertiseProps) {
  const [filter, setFilter] = useState<string>("all");
  const [selected, setSelected] = useState<SelectedSkill | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visibleCategories =
    filter === "all" ? categories : categories.filter((c) => c.id === filter);

  const visibleSkills = visibleCategories.flatMap((category) =>
    category.skills.map((skill) => ({ category, skill })),
  );

  useEffect(() => {
    if (!selected) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const openSkill = (category: SkillCategory, skill: Skill) => {
    setSelected({ category, skill });
  };

  return (
    <section
      id="expertise"
      className="section-anchor section-y relative overflow-hidden border-y border-line/60 bg-surface/15"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
      <div className="container-x relative">
        <SectionHeading
          index="02"
          eyebrow="Technical expertise"
          title={
            <>
              A living map of
              <br />
              <span className="text-gradient">what I can build.</span>
            </>
          }
          description="A qualitative technical map — not invented percentages. Each technology includes its practical role, related work, and current learning status."
        />

        <Reveal>
          <div className="relative mx-auto hidden h-[420px] w-full max-w-3xl md:block">
            <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/60" />
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/40" />
            <div className="absolute left-1/2 top-1/2 h-[470px] w-[470px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line/30" />

            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              {categories.map((category, index) => {
                const position = positions[index % positions.length];
                return (
                  <line
                    key={category.id}
                    x1="50"
                    y1="50"
                    x2={parseFloat(position.left)}
                    y2={parseFloat(position.top)}
                    stroke="currentColor"
                    strokeWidth="0.18"
                    className="text-line"
                    strokeDasharray="1.5 2.5"
                  />
                );
              })}
            </svg>

            <motion.div
              className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/30 bg-surface/70 backdrop-blur-xl"
              animate={{ boxShadow: [
                "0 0 60px -20px rgb(46 124 246 / 0.3)",
                "0 0 90px -15px rgb(34 211 238 / 0.5)",
                "0 0 60px -20px rgb(46 124 246 / 0.3)",
              ] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="text-center">
                <Sparkles className="mx-auto h-4 w-4 text-accent" />
                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                  Core
                </p>
              </div>
            </motion.div>

            {categories.map((category, index) => {
              const Icon = categoryIcons[category.id] ?? Code2;
              const position = positions[index % positions.length];
              const isActive = filter === category.id;
              const tone = accentClasses[category.accent];
              return (
                <motion.button
                  key={category.id}
                  type="button"
                  onClick={() => setFilter(isActive ? "all" : category.id)}
                  className={cn(
                    "group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border bg-surface/75 px-3 py-2 text-left backdrop-blur-xl transition-colors",
                    isActive
                      ? cn("border-transparent", tone.bg)
                      : "border-line/80 hover:border-line",
                  )}
                  style={{ left: position.left, top: position.top }}
                  whileHover={{ scale: 1.04 }}
                  aria-pressed={isActive}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-full border",
                      isActive ? tone.border : "border-line",
                      isActive ? tone.text : "text-muted",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="whitespace-nowrap text-[10px] font-medium text-foreground">
                    {category.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={cn(
                "rounded-full border px-3 py-2 text-[11px] transition",
                filter === "all"
                  ? "border-accent/40 bg-accent/10 text-foreground"
                  : "border-line text-muted",
              )}
            >
              All
            </button>
            {categories.map((category) => {
              const Icon = categoryIcons[category.id] ?? Code2;
              const isActive = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setFilter(isActive ? "all" : category.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] transition",
                    isActive
                      ? "border-accent/40 bg-accent/10 text-foreground"
                      : "border-line text-muted",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" /> {category.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 hidden flex-wrap items-center justify-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={cn(
                "rounded-full border px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] transition",
                filter === "all"
                  ? "border-accent/40 bg-accent/10 text-foreground"
                  : "border-line text-muted hover:text-foreground",
              )}
            >
              All systems
            </button>
            {categories.map((category) => {
              const isActive = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setFilter(isActive ? "all" : category.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] transition",
                    isActive
                      ? "border-accent/40 bg-accent/10 text-foreground"
                      : "border-line text-muted hover:text-foreground",
                  )}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map(({ category, skill }, index) => {
            const tone = accentClasses[category.accent];
            const Icon = categoryIcons[category.id] ?? Code2;
            return (
              <Reveal key={`${category.id}-${skill.name}`} delay={0.02 * (index % 3)}>
                <motion.button
                  type="button"
                  onClick={() => openSkill(category, skill)}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="card-sheen group relative h-full w-full overflow-hidden rounded-2xl border border-line bg-surface/45 p-5 text-left transition-colors hover:border-line hover:bg-surface/70 focus-ring"
                  aria-haspopup="dialog"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl border",
                          tone.border,
                          tone.bg,
                          tone.text,
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">
                          {category.name}
                        </p>
                      </div>
                    </div>
                    <span className={cn("mt-1 h-1.5 w-1.5 rounded-full", tone.dot)} />
                  </div>

                  <p className="mt-4 text-[13px] leading-6 text-muted">
                    {skill.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-3">
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">
                      {skill.level}
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/50 transition group-hover:text-foreground">
                      Inspect
                    </span>
                  </div>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-[130] flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-dialog-title"
          >
            <button
              type="button"
              className="absolute inset-0 cursor-default bg-background/75 backdrop-blur-md"
              onClick={() => setSelected(null)}
              aria-label="Close skill details"
            />
            <motion.div
              className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface/95 p-6 shadow-card backdrop-blur-2xl sm:p-8"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow mb-2">{selected.category.name}</p>
                  <h3
                    id="skill-dialog-title"
                    className="font-display text-2xl tracking-[-0.03em]"
                  >
                    {selected.skill.name}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition hover:text-foreground focus-ring"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-7 text-muted">
                {selected.skill.summary}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-background/50 p-4">
                  <p className="eyebrow mb-2">Practical application</p>
                  <p className="text-[13px] leading-6 text-muted">
                    {selected.skill.application}
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-background/50 p-4">
                  <p className="eyebrow mb-2">Experience level</p>
                  <p className="text-sm text-foreground">{selected.skill.level}</p>
                  <p className="mt-2 text-[13px] leading-6 text-muted">
                    {selected.skill.status}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="eyebrow mb-3">Related projects</p>
                <div className="flex flex-wrap gap-2">
                  {selected.skill.projects.map((project) => (
                    <Tag key={project} tone="accent">
                      {project}
                    </Tag>
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-line pt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                Qualitative assessment · not a proficiency percentage
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}