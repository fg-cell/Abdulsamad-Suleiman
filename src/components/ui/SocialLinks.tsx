import {
  Github,
  Globe2,
  Linkedin,
  Mail,
  Twitter,
  type LucideIcon,
} from "lucide-react";
import type { SocialLink } from "@/content/site";
import { cn } from "@/lib/utils";

const iconMap: Record<SocialLink["icon"], LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  x: Twitter,
  other: Globe2,
};

type SocialLinksProps = {
  links: SocialLink[];
  className?: string;
  iconClassName?: string;
};

export function SocialLinks({
  links,
  className,
  iconClassName,
}: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {links.map((link) => {
        const Icon = iconMap[link.icon] ?? Globe2;
        return (
          <a
            key={`${link.label}-${link.url}`}
            href={link.url}
            target={link.url.startsWith("http") ? "_blank" : undefined}
            rel={link.url.startsWith("http") ? "noreferrer noopener" : undefined}
            aria-label={link.label}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border border-line/80 bg-surface/40 text-muted transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground focus-ring",
              className,
            )}
          >
            <Icon className={cn("h-4 w-4", iconClassName)} />
          </a>
        );
      })}
    </div>
  );
}