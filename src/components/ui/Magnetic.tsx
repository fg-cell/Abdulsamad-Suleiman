"use client";

import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

function useMagnetic(strength: number) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
  };

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  return { ref, onMouseMove, onMouseLeave };
}

export function Magnetic({
  children,
  className,
  strength = 0.28,
}: MagneticProps) {
  const magnetic = useMagnetic(strength);

  return (
    <div
      ref={magnetic.ref}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      className={cn(
        "inline-flex transition-transform duration-300 ease-expo will-change-transform",
        className,
      )}
    >
      {children}
    </div>
  );
}

type BaseProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

type Variant = "primary" | "outline" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-[12px] font-medium tracking-[0.02em] transition-colors duration-300 focus-ring sm:px-6 sm:text-[13px]";

const variants: Record<Variant, string> = {
  primary:
    "bg-foreground text-background hover:bg-accent hover:text-white shadow-[0_18px_50px_-24px_rgb(46_124_246/0.8)]",
  outline:
    "border border-line bg-surface/40 text-foreground hover:border-accent/60 hover:bg-surface/80",
  ghost: "text-muted hover:bg-surface/70 hover:text-foreground",
};

type MagneticLinkProps = BaseProps & {
  href: string;
  variant?: Variant;
  download?: boolean;
  target?: string;
  rel?: string;
};

export function MagneticLink({
  href,
  children,
  className,
  strength,
  variant = "primary",
  download,
  target,
  rel,
}: MagneticLinkProps) {
  const magnetic = useMagnetic(strength ?? 0.28);

  return (
    <div
      ref={magnetic.ref}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      className="inline-flex transition-transform duration-300 ease-expo will-change-transform"
    >
      <Link
        href={href}
        download={download}
        target={target}
        rel={rel}
        className={cn(base, variants[variant], className)}
      >
        {children}
      </Link>
    </div>
  );
}

type MagneticButtonProps = BaseProps & {
  onClick?: () => void;
  variant?: Variant;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function MagneticButton({
  children,
  className,
  strength,
  onClick,
  variant = "primary",
  type = "button",
  disabled,
}: MagneticButtonProps) {
  const magnetic = useMagnetic(strength ?? 0.28);

  return (
    <div
      ref={magnetic.ref}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      className="inline-flex transition-transform duration-300 ease-expo will-change-transform"
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={cn(
          base,
          variants[variant],
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
      >
        {children}
      </button>
    </div>
  );
}