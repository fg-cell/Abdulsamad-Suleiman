import { cn } from "@/lib/utils";

type TagProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "accent" | "cyan" | "emerald" | "muted";
};

const tones = {
  default: "border-line bg-surface/60 text-muted",
  accent: "border-accent/30 bg-accent/10 text-accent",
  cyan: "border-cyan/30 bg-cyan/10 text-cyan",
  emerald: "border-emerald/30 bg-emerald/10 text-emerald",
  muted: "border-line/70 bg-transparent text-muted",
};

export function Tag({ children, className, tone = "default" }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] sm:text-[10px]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}