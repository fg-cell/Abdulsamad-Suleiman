"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project, ProjectStatus } from "@/content/site";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

const statusTone: Record<ProjectStatus, "accent" | "cyan" | "emerald" | "default"> = {
  Concept: "accent",
  Prototype: "cyan",
  "In development": "emerald",
  Research: "default",
  Completed: "emerald",
};

type ProjectUniverseProps = {
  projects: Project[];
  showIntro?: boolean;
};

function LargeProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative grid overflow-hidden rounded-3xl border border-line bg-surface/45 transition duration-500 hover:border-line hover:bg-surface/70 lg:grid-cols-[1.05fr_0.95fr]"
      aria-label={`View ${project.name} case study`}
    >
      <div className="relative p-2 lg:p-3">
        <ProjectCover
          cover={project.cover}
          accent={project.accent}
          className="h-full min-h-[260px] transition-transform duration-700 group-hover:scale-[1.015] lg:min-h-[360px]"
        />
        <div className="pointer-events-none absolute left-5 top-5 z-10 flex flex-wrap gap-2">
          <Tag tone={statusTone[project.status]}>{project.status}</Tag>
          <Tag tone="muted">{project.year}</Tag>
        </div>
      </div>

      <div className="flex flex-col justify-between p-5 sm:p-7 lg:p-9">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
              {project.category}
            </span>
            <span className="h-px w-6 bg-line" />
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60">
              Featured
            </span>
          </div>

          <h3 className="mt-4 font-display text-3xl tracking-[-0.04em] sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-[15px]">
            {project.tagline}
          </p>
          <p className="mt-5 line-clamp-4 text-sm leading-7 text-muted/80">
            {project.description}
          </p>
        </div>

        <div className="mt-7">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((technology) => (
              <Tag key={technology} tone="muted">
                {technology}
              </Tag>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-line/70 pt-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
              {project.architecture.length} architecture layers
            </span>
            <span className="flex items-center gap-2 text-xs text-foreground">
              Open case study
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition duration-300 group-hover:border-accent/50 group-hover:bg-accent/10">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/40 transition duration-500 hover:border-line hover:bg-surface/65"
      aria-label={`View ${project.name} case study`}
    >
      <div className="p-2">
        <ProjectCover
          cover={project.cover}
          accent={project.accent}
          className="transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
            {project.category}
          </span>
          <Tag tone={statusTone[project.status]} className="px-2 py-0.5 text-[8px]">
            {project.status}
          </Tag>
        </div>
        <h3 className="mt-3 font-display text-xl tracking-[-0.025em]">
          {project.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-6 text-muted">
          {project.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-line/60 pt-4">
          <div className="flex flex-wrap gap-1">
            {project.technologies.slice(0, 3).map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-line/70 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-muted"
              >
                {technology}
              </span>
            ))}
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition duration-300 group-hover:border-accent/50 group-hover:text-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ProjectUniverse({ projects, showIntro = false }: ProjectUniverseProps) {
  const [category, setCategory] = useState("all");
  const [technology, setTechnology] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category))),
    [projects],
  );

  const technologies = useMemo(
    () =>
      Array.from(new Set(projects.flatMap((project) => project.technologies))).sort(),
    [projects],
  );

  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        const categoryMatch = category === "all" || project.category === category;
        const technologyMatch =
          technology === "all" || project.technologies.includes(technology);
        return categoryMatch && technologyMatch;
      }),
    [projects, category, technology],
  );

  const isDefaultView = category === "all" && technology === "all";
  const firstProject = isDefaultView ? filtered[0] : undefined;
  const restProjects = isDefaultView ? filtered.slice(1) : filtered;

  return (
    <div>
      <Reveal>
        <div className="mb-7 flex flex-col gap-3 rounded-2xl border border-line bg-surface/35 p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="hidden shrink-0 items-center gap-1.5 pl-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:flex">
              <SlidersHorizontal className="h-3 w-3" /> Filter
            </span>
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={cn(
                "shrink-0 rounded-full border px-3 py-2 text-[10px] transition",
                category === "all"
                  ? "border-accent/40 bg-accent/10 text-foreground"
                  : "border-line text-muted hover:text-foreground",
              )}
            >
              All
            </button>
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(category === item ? "all" : item)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-2 text-[10px] transition",
                  category === item
                    ? "border-accent/40 bg-accent/10 text-foreground"
                    : "border-line text-muted hover:text-foreground",
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="relative shrink-0">
            <select
              value={technology}
              onChange={(event) => setTechnology(event.target.value)}
              className="w-full appearance-none rounded-full border border-line bg-background/60 py-2 pl-3.5 pr-9 text-[10px] text-muted outline-none transition focus:border-accent/60 sm:w-auto"
              aria-label="Filter projects by technology"
            >
              <option value="all">All technologies</option>
              {technologies.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
          </div>
        </div>
      </Reveal>

      {showIntro ? (
        <Reveal delay={0.05}>
          <p className="mb-6 max-w-2xl text-sm leading-7 text-muted">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"} shown.
            Concepts and prototypes are labelled honestly; nothing here is presented
            as a finished product unless it is.
          </p>
        </Reveal>
      ) : null}

      <AnimatePresence mode="popLayout">
        {firstProject ? (
          <motion.div
            key={`large-${firstProject.slug}`}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3"
          >
            <LargeProjectCard project={firstProject} />
          </motion.div>
        ) : null}

        {restProjects.length > 0 ? (
          <motion.div
            layout
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {restProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface/40 p-10 text-center">
          <p className="font-display text-xl">No projects match that combination.</p>
          <p className="mt-2 text-sm text-muted">
            Try clearing a filter or choosing another technology.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setTechnology("all");
            }}
            className="mt-5 rounded-full border border-line px-4 py-2 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
          >
            Clear filters
          </button>
        </div>
      ) : null}
    </div>
  );
}