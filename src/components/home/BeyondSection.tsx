"use client";

import {
  ArrowUpRight,
  BookOpen,
  Image as ImageIcon,
  Network,
  Palette,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { BeyondPillar, Profile } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

const pillarIcons: LucideIcon[] = [
  Sparkles,
  Palette,
  Network,
  BookOpen,
];

type BeyondSectionProps = {
  beyond: {
    intro: string;
    pillars: BeyondPillar[];
    gallery: string[];
  };
  profile: Profile;
};

export function BeyondSection({ beyond, profile }: BeyondSectionProps) {
  return (
    <section
      id="beyond"
      className="section-anchor section-y relative overflow-hidden"
    >
      <div className="pointer-events-none absolute left-0 top-1/4 h-[26rem] w-[26rem] rounded-full bg-cyan/[0.035] blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          index="07"
          eyebrow="Beyond technology"
          title={
            <>
              The human
              <br />
              <span className="text-gradient">behind the systems.</span>
            </>
          }
          description={beyond.intro}
        />

        <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="group relative overflow-hidden rounded-3xl border border-line bg-surface/40 p-2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem]">
                  <Image
                    src={profile.portrait}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/60">
                        Portrait / {profile.location}
                      </p>
                      <p className="mt-1 font-display text-lg tracking-[-0.02em] text-white">
                        {profile.name}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md">
                      <ImageIcon className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-2xl border border-line bg-surface/35 px-4 py-3">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                  Personal archive / 01
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                  In progress
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <div className="grid gap-3 sm:grid-cols-2">
              {beyond.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index % pillarIcons.length];
                return (
                  <Reveal key={pillar.title} delay={0.04 * index} className="h-full">
                    <article className="group relative flex h-full min-h-[210px] flex-col overflow-hidden rounded-2xl border border-line bg-surface/40 p-5 transition duration-500 hover:bg-surface/65">
                      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/[0.05] blur-2xl transition group-hover:bg-accent/[0.09]" />
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-background/40 text-accent">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[9px] text-muted/40">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-6 font-display text-xl tracking-[-0.025em]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {pillar.description}
                      </p>
                      <div className="mt-auto pt-5">
                        <Tag tone="muted">{pillar.note}</Tag>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-2xl border border-line bg-surface/40 p-5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <p className="eyebrow">Personal philosophy</p>
                  </div>
                  <p className="mt-4 font-display text-lg leading-8 tracking-[-0.015em] text-foreground sm:text-xl">
                    “Stay curious enough to ask a better question, and patient enough
                    to build the answer.”
                  </p>
                  <p className="mt-3 text-xs leading-6 text-muted">
                    A working note, not a finished manifesto.
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface/40 p-5">
                  <div>
                    <p className="eyebrow">Personal archive</p>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {beyond.gallery.length > 0
                        ? `${beyond.gallery.length} images in the personal archive.`
                        : "More photographs, books, and favourite details will be added here. The archive is intentionally unfinished."}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="mt-4 flex items-center gap-1.5 text-xs text-muted transition hover:text-foreground"
                  >
                    Add a note <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>

            {beyond.gallery.length > 0 ? (
              <Reveal delay={0.14}>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {beyond.gallery.map((src, index) => (
                    <div
                      key={`${src}-${index}`}
                      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line"
                    >
                      <Image
                        src={src}
                        alt={`Personal archive image ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}