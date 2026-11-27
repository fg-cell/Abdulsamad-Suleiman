import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Layers3,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { defaultContent } from "@/content/site";
import { getSiteContent } from "@/lib/content";
import { DetailSection } from "@/components/pages/DetailSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

export const revalidate = 60;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return defaultContent.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const project = content.projects.find((entry) => entry.slug === slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} — ${project.tagline}`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const content = await getSiteContent();
  const projectIndex = content.projects.findIndex(
    (project) => project.slug === slug,
  );

  if (projectIndex < 0) notFound();

  const project = content.projects[projectIndex];
  const previous = content.projects[projectIndex - 1];
  const next = content.projects[projectIndex + 1];

  return (
    <>
      <PageHeader
        eyebrow={`Project / ${project.category}`}
        title={project.name}
        description={project.tagline}
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{project.status}</Tag>
            <Tag tone="cyan">{project.year}</Tag>
            {project.technologies.map((technology) => (
              <Tag key={technology} tone="muted">
                {technology}
              </Tag>
            ))}
          </div>
        }
      />

      <div className="container-x pb-24 pt-10 sm:pt-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/40 p-2">
            <ProjectCover
              cover={project.cover}
              accent={project.accent}
              aspect="aspect-[16/10] sm:aspect-[16/7]"
              className="min-h-[260px]"
            />
            <div className="pointer-events-none absolute left-5 top-5 z-10 flex flex-wrap gap-2">
              <Tag tone="accent">{project.category}</Tag>
              <Tag tone="muted">{project.status}</Tag>
            </div>
            <div className="pointer-events-none absolute inset-x-5 bottom-5 z-10 flex items-end justify-between">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/60">
                Case study / {String(projectIndex + 1).padStart(2, "0")}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-white/60">
                <CalendarDays className="h-3 w-3" /> {project.year}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-surface/40 p-5">
              <p className="eyebrow mb-4">Project facts</p>
              <dl className="space-y-4">
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Status
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">{project.status}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Category
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">{project.category}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Year
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">{project.year}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Technologies
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-line px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-muted"
                      >
                        {technology}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                    Architecture
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-sm text-foreground">
                    <Layers3 className="h-3.5 w-3.5 text-accent" />
                    {project.architecture.length} layers
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-line/70 pt-4">
                <Link
                  href="/projects"
                  className="flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> All projects
                </Link>
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-line bg-surface/30 p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <p className="eyebrow">Status note</p>
              </div>
              <p className="mt-3 text-xs leading-6 text-muted">
                This project is presented at its current stage. Concepts and
                prototypes are not represented as finished products.
              </p>
            </div>
          </aside>

          <div className="space-y-12">
            <DetailSection index="01" title="The problem">
              <p className="text-[15px] leading-8 text-muted sm:text-base sm:leading-9">
                {project.problem}
              </p>
            </DetailSection>

            <DetailSection index="02" title="The proposed solution">
              <p className="text-[15px] leading-8 text-muted sm:text-base sm:leading-9">
                {project.solution}
              </p>
            </DetailSection>

            <DetailSection index="03" title="Architecture">
              <ol className="grid gap-2 sm:grid-cols-2">
                {project.architecture.map((layer, index) => (
                  <li
                    key={layer}
                    className="flex items-start gap-3 rounded-xl border border-line bg-surface/35 p-4"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-mono text-[8px] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-6 text-muted">{layer}</span>
                  </li>
                ))}
              </ol>
            </DetailSection>

            <DetailSection index="04" title="Development process">
              <ol className="relative space-y-4 border-l border-line pl-5">
                {project.process.map((step, index) => (
                  <li key={step} className="relative">
                    <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent" />
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/50">
                      Step 0{index + 1}
                    </p>
                    <p className="mt-1 text-sm leading-7 text-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </DetailSection>

            <DetailSection index="05" title="Visuals">
              {project.screenshots.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.screenshots.map((screenshot, index) => (
                    <div
                      key={`${screenshot}-${index}`}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface/40"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={screenshot}
                        alt={`${project.name} screenshot ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-3">
                  {[0, 1, 2].map((item) => (
                    <div
                      key={item}
                      className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface/20 p-4 text-center"
                    >
                      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/50">
                        Visual 0{item + 1}
                      </span>
                      <span className="mt-2 text-xs text-muted/60">
                        Screenshot to be added
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </DetailSection>

            <DetailSection index="06" title="Lessons learned">
              <ul className="space-y-3">
                {project.lessons.map((lesson) => (
                  <li
                    key={lesson}
                    className="flex gap-3 rounded-xl border border-line bg-surface/30 p-4 text-sm leading-7 text-muted"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                    {lesson}
                  </li>
                ))}
              </ul>
            </DetailSection>

            <DetailSection index="07" title="Future roadmap">
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.roadmap.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-line bg-surface/30 p-4 text-sm leading-6 text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </DetailSection>
          </div>
        </div>

        <div className="mt-16 grid gap-3 border-t border-line/70 pt-6 sm:grid-cols-2">
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group rounded-2xl border border-line bg-surface/35 p-4 transition hover:border-accent/40"
            >
              <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                <ArrowLeft className="h-3 w-3" /> Previous
              </span>
              <span className="mt-2 block font-display text-lg tracking-[-0.02em]">
                {previous.name}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group rounded-2xl border border-line bg-surface/35 p-4 text-right transition hover:border-accent/40"
            >
              <span className="flex items-center justify-end gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                Next <ArrowRight className="h-3 w-3" />
              </span>
              <span className="mt-2 block font-display text-lg tracking-[-0.02em]">
                {next.name}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-foreground"
          >
            Discuss this project <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </>
  );
}