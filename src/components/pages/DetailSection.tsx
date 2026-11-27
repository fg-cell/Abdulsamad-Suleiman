import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type DetailSectionProps = {
  index: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function DetailSection({
  index,
  title,
  children,
  className,
}: DetailSectionProps) {
  return (
    <section className={cn("scroll-mt-28", className)}>
      <Reveal>
        <div className="mb-5 flex items-center gap-3 border-b border-line/70 pb-3">
          <span className="font-mono text-[9px] tracking-[0.18em] text-accent">
            {index}
          </span>
          <span className="h-px w-8 bg-line" />
          <h2 className="font-display text-xl tracking-[-0.02em] sm:text-2xl">
            {title}
          </h2>
        </div>
      </Reveal>
      <Reveal delay={0.05}>{children}</Reveal>
    </section>
  );
}