import {
  ArrowUpRight,
  Briefcase,
  Check,
  GraduationCap,
  MapPin,
  Minus,
} from "lucide-react";
import Link from "next/link";
import type { Education, Experience } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

type ExperienceSectionProps = {
  education: Education;
  experience: Experience;
};

function DetailList({
  title,
  items,
  icon = "check",
}: {
  title: string;
  items: string[];
  icon?: "check" | "minus";
}) {
  return (
    <div>
      <p className="eyebrow mb-3">{title}</p>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[13px] leading-6 text-muted">
            <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-line text-accent">
              {icon === "check" ? (
                <Check className="h-2.5 w-2.5" />
              ) : (
                <Minus className="h-2.5 w-2.5" />
              )}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlaceholderNote() {
  return (
    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/50">
      Editable in admin studio
    </p>
  );
}

export function ExperienceSection({
  education,
  experience,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="section-anchor section-y relative overflow-hidden border-y border-line/60 bg-surface/15"
    >
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Education & experience"
          title={
            <>
              A foundation,
              <br />
              <span className="text-gradient">built in context.</span>
            </>
          }
          description="Academic foundations and professional exposure, documented with the same care as the projects. Unspecified details are marked as pending rather than invented."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface/45 p-5 transition duration-500 hover:bg-surface/70 sm:p-7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/[0.06] blur-3xl" />
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      Education
                    </p>
                    <p className="mt-1 text-xs text-muted/70">
                      Academic foundation
                    </p>
                  </div>
                </div>
                <Tag tone="accent">{education.period}</Tag>
              </div>

              <h3 className="mt-7 max-w-md font-display text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">
                {education.institution}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <Tag tone="muted">{education.department}</Tag>
                <Tag tone="muted">{education.level}</Tag>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  <MapPin className="h-3 w-3" /> Nigeria
                </span>
              </div>

              <div className="mt-7 grid gap-6 border-t border-line/70 pt-6 sm:grid-cols-2">
                <DetailList title="Academic interests" items={education.interests} />
                <DetailList title="Coursework" items={education.coursework} />
                <DetailList title="Academic projects" items={education.projects} />
                <DetailList title="Achievements" items={education.achievements} />
              </div>

              {education.achievements[0]?.includes("can be added") ? (
                <PlaceholderNote />
              ) : null}

              <div className="mt-6 flex items-center justify-between border-t border-line/70 pt-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
                  Education / 01
                </span>
                <Link
                  href="/#about"
                  className="flex items-center gap-1.5 text-xs text-muted transition hover:text-foreground"
                >
                  Biography <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface/45 p-5 transition duration-500 hover:bg-surface/70 sm:p-7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald/[0.05] blur-3xl" />
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald/25 bg-emerald/10 text-emerald">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      Experience
                    </p>
                    <p className="mt-1 text-xs text-muted/70">
                      Professional exposure
                    </p>
                  </div>
                </div>
                <Tag tone="emerald">{experience.department}</Tag>
              </div>

              <h3 className="mt-7 max-w-md font-display text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">
                {experience.company}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <Tag tone="muted">{experience.role}</Tag>
                <Tag tone="muted">{experience.duration}</Tag>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  <MapPin className="h-3 w-3" /> {experience.location}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-muted">
                {experience.summary}
              </p>

              <div className="mt-6 grid gap-6 border-t border-line/70 pt-6 sm:grid-cols-2">
                <DetailList
                  title="Responsibilities"
                  items={experience.responsibilities}
                />
                <DetailList
                  title="Technical exposure"
                  items={experience.technicalExposure}
                />
                <DetailList title="Projects" items={experience.projects} />
                <DetailList title="Lessons learned" items={experience.lessons} />
              </div>

              {experience.role.includes("to be added") ||
              experience.responsibilities[0]?.includes("to be added") ? (
                <PlaceholderNote />
              ) : null}

              <div className="mt-6 flex items-center justify-between border-t border-line/70 pt-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
                  Experience / 02
                </span>
                <Link
                  href="/#contact"
                  className="flex items-center gap-1.5 text-xs text-muted transition hover:text-foreground"
                >
                  Start a conversation <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}