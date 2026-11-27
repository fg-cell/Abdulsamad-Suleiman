"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  meta?: ReactNode;
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("relative pt-32 sm:pt-40", className)}>
      <div className="container-x">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
              {eyebrow}
            </span>
            <span className="h-px w-10 bg-line" />
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="display-title mt-6 max-w-5xl text-[2.75rem] leading-[0.95] sm:text-7xl lg:text-8xl">
            {title}
          </h1>
        </Reveal>
        {description ? (
          <Reveal delay={0.1}>
            <p className="body-copy mt-6 max-w-2xl">{description}</p>
          </Reveal>
        ) : null}
        {meta ? (
          <Reveal delay={0.15}>
            <div className="mt-8">{meta}</div>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}