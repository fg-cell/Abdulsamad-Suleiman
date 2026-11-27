"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14 sm:mb-20",
        align === "center" && "mx-auto max-w-4xl text-center",
        className,
      )}
    >
      <Reveal>
        <div
          className={cn(
            "mb-6 flex items-center gap-4",
            align === "center" && "justify-center",
          )}
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
            {index}
          </span>
          <span className="h-px w-10 bg-line" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <h2 className="display-title max-w-5xl text-[2.25rem] leading-[0.98] sm:text-6xl lg:text-7xl">
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "body-copy mt-6 max-w-2xl",
              align === "center" && "mx-auto",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}