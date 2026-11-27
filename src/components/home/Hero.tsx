"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Profile } from "@/content/site";
import { MagneticLink } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-24 w-24 animate-pulse rounded-full bg-accent/10 blur-2xl" />
    </div>
  ),
});

const roles = [
  "Computer science student",
  "AI explorer",
  "Software builder",
  "Systems thinker",
];

type HeroProps = {
  profile: Profile;
};

export function Hero({ profile }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const words = profile.headline.split(" ");

  return (
    <section
      id="top"
      className="section-anchor relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 sm:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-emerald/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 xl:block">
        <p className="write-vertical font-mono text-[9px] uppercase tracking-[0.28em] text-muted/50">
          Portfolio / Digital Identity / 2026
        </p>
      </div>

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10">
          <div>
            <Reveal>
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/[0.07] px-3 py-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-emerald">
                    {profile.availability}
                  </span>
                </span>
                <span className="hidden h-px w-8 bg-line sm:block" />
                <span className="eyebrow hidden sm:block">
                  {profile.name} / Digital identity
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.04}>
              <h1 className="display-title text-[3.1rem] leading-[0.88] tracking-[-0.06em] sm:text-7xl lg:text-[5.3rem] xl:text-[6rem]">
                <span className="sr-only">{profile.headline}</span>
                <span aria-hidden className="block">
                  {words.map((word, index) => (
                    <motion.span
                      key={`${word}-${index}`}
                      className="mr-[0.22em] inline-block"
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 22, filter: "blur(6px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.65,
                        delay: 0.12 + index * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="mt-7 max-w-xl text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-5 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/80">
                <span className="h-px w-5 bg-accent" />
                <span className="relative inline-flex h-5 min-w-[220px] items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roleIndex}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="absolute left-0 text-foreground"
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <MagneticLink href="#projects" variant="primary">
                  View my work
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticLink>
                <MagneticLink href="#about" variant="outline">
                  Explore my world
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticLink>
                <MagneticLink
                  href={profile.resumeUrl}
                  variant="ghost"
                  download
                  className="px-3"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </MagneticLink>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <SocialLinks links={profile.socials} />
                <span className="hidden h-4 w-px bg-line sm:block" />
                <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  <MapPin className="h-3 w-3" /> {profile.location}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.18} className="relative">
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-accent/10 via-transparent to-cyan/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-line/80 bg-surface/30 p-2 shadow-card backdrop-blur-xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-background/70">
                  <div aria-hidden className="absolute inset-0">
                    <Scene3D reducedMotion={Boolean(reduceMotion)} />
                  </div>

                  <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-line/80 bg-background/55 px-2.5 py-1.5 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                      Interactive / 3D
                    </span>
                  </div>

                  <div className="pointer-events-none absolute right-4 top-4 z-10">
                    <span className="flex items-center gap-1.5 rounded-full border border-line/80 bg-background/55 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-muted backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-accent" /> Live
                    </span>
                  </div>

                  <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-end justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted/70">
                      A study in motion
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted/70">
                      01 / Hero
                    </span>
                  </div>

                  <div className="pointer-events-none absolute inset-0 rounded-[1.55rem] ring-1 ring-inset ring-white/5" />
                </div>
              </div>

              <motion.div
                className="absolute -bottom-8 -left-4 z-20 w-28 overflow-hidden rounded-2xl border border-line bg-surface shadow-card sm:-left-8 sm:w-36"
                animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={profile.portrait}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-line px-2.5 py-2">
                  <p className="truncate text-[10px] font-medium">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[7px] uppercase tracking-[0.12em] text-muted">
                    Portrait / {profile.location}
                  </p>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-line/60 pt-5 sm:mt-20">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/60">
            Scroll to explore the world
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/60">
              Scroll
            </span>
            <span className="relative flex h-8 w-4 justify-center overflow-hidden rounded-full border border-line">
              <span className="mt-1.5 h-1.5 w-1.5 animate-scroll-line rounded-full bg-accent" />
            </span>
            <ArrowDown className="h-3.5 w-3.5 text-muted/50" />
          </div>
        </div>
      </div>
    </section>
  );
}