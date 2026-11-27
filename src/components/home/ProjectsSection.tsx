"use client";

import Link from "next/link";
import type { Project } from "@/content/site";
import { ProjectUniverse } from "@/components/projects/ProjectUniverse";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "lucide-react";

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="section-anchor section-y relative overflow-hidden"
    >
      <div className="pointer-events-none absolute left-0 top-1/3 h-[32rem] w-[32rem] rounded-full bg-cyan/[0.04] blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          index="03"
          eyebrow="Project universe"
          title={
            <>
              Ideas made tangible,
              <br />
              <span className="text-gradient">with the seams showing.</span>
            </>
          }
          description="A collection of concepts, prototypes, and experiments across AI, blockchain, mobile, marketplaces, and developer tools. Status is always visible."
        />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Reveal>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60">
              Filter by category + technology · click to open
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <Link
              href="/projects"
              className="group flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
            >
              Full project index
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line transition group-hover:border-accent/50">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </Reveal>
        </div>

        <ProjectUniverse projects={projects} />
      </div>
    </section>
  );
}