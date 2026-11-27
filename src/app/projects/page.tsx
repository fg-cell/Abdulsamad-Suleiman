import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import Link from "next/link";
import { getSiteContent } from "@/lib/content";
import { ProjectUniverse } from "@/components/projects/ProjectUniverse";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

export const revalidate = 60;

export const metadata = {
  title: "Projects",
  description:
    "The project universe: AI, blockchain, mobile, marketplaces, and developer tool concepts with honest status labels.",
};

export default async function ProjectsPage() {
  const content = await getSiteContent();
  const categories = Array.from(
    new Set(content.projects.map((project) => project.category)),
  );
  const technologies = Array.from(
    new Set(content.projects.flatMap((project) => project.technologies)),
  );

  return (
    <>
      <PageHeader
        eyebrow="Project universe"
        title={
          <>
            A catalogue of
            <br />
            <span className="text-gradient">work in motion.</span>
          </>
        }
        description="Concepts, prototypes, and experiments across AI, blockchain, mobile, marketplaces, and developer tools. Status is always visible."
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{content.projects.length} projects</Tag>
            <Tag tone="cyan">{categories.length} categories</Tag>
            <Tag tone="emerald">{technologies.length} technologies</Tag>
            <Link
              href="/#contact"
              className="ml-1 flex items-center gap-1.5 text-xs text-muted transition hover:text-foreground"
            >
              Discuss a project <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <div className="container-x pb-24 pt-12 sm:pt-16">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4 border-y border-line/70 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-7 text-muted">
              Each entry is documented with a problem statement, proposed solution,
              architecture, process, lessons, and roadmap. Concepts are labelled as
              concepts.
            </p>
            <div className="flex items-center gap-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3 w-3" /> Current
              </span>
              <span className="flex items-center gap-1.5">
                <Clock3 className="h-3 w-3" /> In progress
              </span>
            </div>
          </div>
        </Reveal>

        <ProjectUniverse projects={content.projects} showIntro />

        <Reveal>
          <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-line bg-surface/40 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg tracking-[-0.02em]">
                Want the full context?
              </p>
              <p className="mt-1 text-sm text-muted">
                The research lab holds the notes behind several of these concepts.
              </p>
            </div>
            <Link
              href="/research"
              className="flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
            >
              Open research lab <ArrowUpRight className="h-3.5 w-3.5" />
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