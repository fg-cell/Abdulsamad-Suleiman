import { ArrowUpRight } from "lucide-react";

type FocusMarqueeProps = {
  items: string[];
};

export function FocusMarquee({ items }: FocusMarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-line/60 bg-surface/20 py-4">
      <div className="mask-fade-x flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {repeated.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.22em] text-muted/70"
          >
            {item}
            <ArrowUpRight className="h-3 w-3 text-accent/60" />
          </span>
        ))}
      </div>
    </div>
  );
}