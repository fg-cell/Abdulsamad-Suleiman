"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

type Accent = "accent" | "cyan" | "emerald" | "violet";

const palettes: Record<
  Accent,
  { a: string; b: string; c: string; bg1: string; bg2: string; bg3: string }
> = {
  accent: {
    a: "#2E7CF6",
    b: "#22D3EE",
    c: "#34D399",
    bg1: "#07101F",
    bg2: "#101521",
    bg3: "#07111F",
  },
  cyan: {
    a: "#22D3EE",
    b: "#2E7CF6",
    c: "#34D399",
    bg1: "#06131A",
    bg2: "#0B1A24",
    bg3: "#061018",
  },
  emerald: {
    a: "#34D399",
    b: "#22D3EE",
    c: "#2E7CF6",
    bg1: "#06130F",
    bg2: "#0B1A17",
    bg3: "#061018",
  },
  violet: {
    a: "#8B5CF6",
    b: "#22D3EE",
    c: "#2E7CF6",
    bg1: "#0C0918",
    bg2: "#151225",
    bg3: "#080B12",
  },
};

type ProjectCoverProps = {
  cover: string;
  accent?: Accent;
  className?: string;
  aspect?: string;
};

export function ProjectCover({
  cover,
  accent = "accent",
  className,
  aspect = "aspect-[4/3]",
}: ProjectCoverProps) {
  const rawId = useId();
  const id = rawId.replace(/:/g, "");
  const palette = palettes[accent];

  const gridId = `grid-${id}`;
  const gradientId = `gradient-${id}`;
  const glowId = `glow-${id}`;
  const lineId = `line-${id}`;

  const patterns = (() => {
    switch (cover) {
      case "syntrix":
        return (
          <g>
            {[80, 130, 180, 230].map((radius, index) => (
              <circle
                key={radius}
                cx="200"
                cy="150"
                r={radius}
                stroke={index % 2 === 0 ? palette.a : palette.b}
                strokeOpacity={0.28 - index * 0.04}
                strokeWidth="1"
                fill="none"
              />
            ))}
            <path
              d="M200 30V270M80 150H320"
              stroke={palette.b}
              strokeOpacity="0.18"
            />
            <path
              d="M110 230L200 80L290 230H110Z"
              stroke={palette.a}
              strokeOpacity="0.55"
              fill={`${palette.a}0A`}
            />
            <circle cx="200" cy="80" r="5" fill={palette.b} />
            <circle cx="110" cy="230" r="3" fill={palette.a} />
            <circle cx="290" cy="230" r="3" fill={palette.a} />
          </g>
        );
      case "votechain":
        return (
          <g>
            {[
              [140, 100],
              [200, 70],
              [260, 100],
              [110, 160],
              [170, 130],
              [230, 130],
              [290, 160],
              [140, 220],
              [200, 190],
              [260, 220],
            ].map(([x, y], index) => (
              <g key={`${x}-${y}`}>
                <path
                  d={`M${x} ${y - 24}l20 12v24l-20 12l-20 -12v-24z`}
                  stroke={index % 3 === 0 ? palette.b : palette.a}
                  strokeOpacity="0.48"
                  fill={`${index % 2 === 0 ? palette.a : palette.b}0A`}
                />
              </g>
            ))}
            <path
              d="M140 100L200 70L260 100M110 160L170 130L230 130L290 160M140 220L200 190L260 220"
              stroke={palette.b}
              strokeOpacity="0.18"
            />
            <circle cx="200" cy="190" r="4" fill={palette.c} />
          </g>
        );
      case "offixen":
        return (
          <g>
            {[
              [90, 90],
              [160, 60],
              [240, 100],
              [310, 70],
              [110, 170],
              [200, 150],
              [280, 190],
              [150, 240],
              [250, 250],
            ].map(([x, y], index) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={index === 5 ? 10 : 4}
                fill={index === 5 ? palette.b : palette.a}
                fillOpacity={index === 5 ? 0.9 : 0.55}
              />
            ))}
            <path
              d="M90 90L160 60L240 100L310 70M110 170L200 150L280 190M150 240L200 150L250 250M90 90L110 170L150 240M310 70L280 190L250 250"
              stroke={palette.a}
              strokeOpacity="0.22"
            />
            <circle
              cx="200"
              cy="150"
              r="44"
              stroke={palette.b}
              strokeOpacity="0.25"
              strokeDasharray="2 8"
              fill="none"
            />
          </g>
        );
      case "nexmarket":
        return (
          <g>
            {[
              [90, 70, 70, 50],
              [180, 55, 60, 65],
              [260, 80, 55, 45],
              [75, 155, 80, 55],
              [175, 150, 60, 60],
              [255, 160, 65, 55],
              [105, 230, 55, 45],
              [185, 235, 75, 45],
              [280, 225, 50, 50],
            ].map(([x, y, w, h], index) => (
              <g key={`${x}-${y}`}>
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="8"
                  fill={`${index % 2 === 0 ? palette.a : palette.b}0C`}
                  stroke={index % 2 === 0 ? palette.a : palette.b}
                  strokeOpacity="0.35"
                />
                <path
                  d={`M${x + 10} ${y + h - 12}h${w - 20}`}
                  stroke={palette.c}
                  strokeOpacity="0.35"
                />
              </g>
            ))}
            <circle cx="330" cy="50" r="18" fill={`${palette.b}12`} stroke={palette.b} strokeOpacity="0.3" />
          </g>
        );
      case "blockmed":
        return (
          <g>
            <circle
              cx="200"
              cy="150"
              r="104"
              stroke={palette.a}
              strokeOpacity="0.18"
              fill="none"
            />
            <circle
              cx="200"
              cy="150"
              r="72"
              stroke={palette.b}
              strokeOpacity="0.22"
              strokeDasharray="2 8"
              fill="none"
            />
            <path
              d="M200 90V210M140 150H260"
              stroke={palette.c}
              strokeOpacity="0.6"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="200" cy="150" r="28" fill={`${palette.a}18`} stroke={palette.a} strokeOpacity="0.4" />
            {[
              [70, 60],
              [330, 70],
              [80, 240],
              [320, 240],
            ].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <path
                  d={`M${x} ${y - 12}v24M${x - 12} ${y}h24`}
                  stroke={palette.b}
                  strokeOpacity="0.32"
                  strokeWidth="2"
                />
              </g>
            ))}
          </g>
        );
      case "vyrax":
        return (
          <g>
            <path
              d="M200 40L330 250H70L200 40Z"
              stroke={palette.a}
              strokeOpacity="0.5"
              fill={`${palette.a}0A`}
            />
            <path
              d="M200 100L280 250H120L200 100Z"
              stroke={palette.b}
              strokeOpacity="0.35"
              fill={`${palette.b}08`}
            />
            <path
              d="M200 170L240 250H160L200 170Z"
              stroke={palette.c}
              strokeOpacity="0.4"
              fill={`${palette.c}0A`}
            />
            <path
              d="M200 40V250M70 250L330 250M200 100L120 250M200 100L280 250"
              stroke={palette.a}
              strokeOpacity="0.14"
              strokeDasharray="3 7"
            />
            <circle cx="200" cy="170" r="4" fill={palette.c} />
          </g>
        );
      case "support":
        return (
          <g>
            <rect
              x="70"
              y="65"
              width="170"
              height="76"
              rx="22"
              fill={`${palette.a}10`}
              stroke={palette.a}
              strokeOpacity="0.4"
            />
            <path
              d="M70 117L70 142L98 117"
              fill={`${palette.a}10`}
              stroke={palette.a}
              strokeOpacity="0.4"
            />
            <rect
              x="180"
              y="165"
              width="150"
              height="68"
              rx="22"
              fill={`${palette.b}10`}
              stroke={palette.b}
              strokeOpacity="0.4"
            />
            <path
              d="M330 197L330 222L302 197"
              fill={`${palette.b}10`}
              stroke={palette.b}
              strokeOpacity="0.4"
            />
            <path
              d="M96 92h90M96 108h60M206 192h90M206 208h52"
              stroke={palette.c}
              strokeOpacity="0.35"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="200" cy="150" r="90" stroke={palette.a} strokeOpacity="0.1" strokeDasharray="2 10" fill="none" />
          </g>
        );
      default:
        return (
          <g>
            <circle cx="200" cy="150" r="100" stroke={palette.a} strokeOpacity="0.2" fill="none" />
            <circle cx="200" cy="150" r="60" stroke={palette.b} strokeOpacity="0.2" fill="none" strokeDasharray="2 8" />
            <path d="M100 250L200 50L300 250Z" stroke={palette.a} strokeOpacity="0.35" fill={`${palette.a}08`} />
          </g>
        );
    }
  })();

  return (
    <div
      className={cn(
        "project-cover relative w-full overflow-hidden rounded-2xl",
        aspect,
        className,
      )}
      style={{
        background: `linear-gradient(135deg, ${palette.bg1} 0%, ${palette.bg2} 55%, ${palette.bg3} 100%)`,
      }}
      aria-hidden
    >
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={palette.a} stopOpacity="0.9" />
            <stop offset="0.55" stopColor={palette.b} stopOpacity="0.6" />
            <stop offset="1" stopColor={palette.c} stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id={glowId} cx="0" cy="0" r="1" gradientTransform="translate(290 80) rotate(125) scale(210)">
            <stop stopColor={palette.a} stopOpacity="0.35" />
            <stop offset="1" stopColor={palette.a} stopOpacity="0" />
          </radialGradient>
          <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#8A94A6" strokeOpacity="0.07" />
          </pattern>
          <linearGradient id={lineId} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={palette.a} />
            <stop offset="1" stopColor={palette.b} />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill={`url(#${glowId})`} />
        <rect width="400" height="300" fill={`url(#${gridId})`} />
        <g opacity="0.95">{patterns}</g>
        <rect
          x="16"
          y="16"
          width="368"
          height="268"
          rx="16"
          fill="none"
          stroke={`url(#${lineId})`}
          strokeOpacity="0.16"
        />
        <circle cx="364" cy="40" r="2" fill={palette.c} />
        <circle cx="36" cy="260" r="2" fill={palette.a} />
      </svg>
    </div>
  );
}