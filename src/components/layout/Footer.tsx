import { ArrowUp, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import type { SiteContent } from "@/content/site";
import { navItems } from "@/lib/navigation";
import { SocialLinks } from "@/components/ui/SocialLinks";

type FooterProps = {
  content: SiteContent;
};

export function Footer({ content }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line/80">
      <div className="container-x py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 font-display text-sm">
                AS
              </span>
              <span className="font-display text-lg tracking-[-0.02em]">
                {content.profile.name}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              {content.profile.intro}
            </p>
            <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.22em] text-muted/70">
              {content.profile.location} · {content.profile.availability}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="space-y-2.5">
              {navItems.slice(1, 5).map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    className="link-underline text-sm text-muted transition hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/projects"
                  className="link-underline text-sm text-muted transition hover:text-foreground"
                >
                  Project universe
                </Link>
              </li>
              <li>
                <Link
                  href="/research"
                  className="link-underline text-sm text-muted transition hover:text-foreground"
                >
                  Research lab
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="link-underline text-sm text-muted transition hover:text-foreground"
                >
                  Journal
                </Link>
              </li>
              <li>
                <Link
                  href="/#learning"
                  className="link-underline text-sm text-muted transition hover:text-foreground"
                >
                  Learning journey
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Connect</p>
            <SocialLinks links={content.profile.socials} />
            <a
              href={`mailto:${content.contact.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
            >
              {content.contact.email}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/#contact"
              className="mt-5 flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
            >
              <Sparkles className="h-3.5 w-3.5" /> Start a conversation
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/70">
            © {year} {content.profile.name} · Built with Next.js, Supabase & curiosity
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/admin"
              className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60 transition hover:text-foreground"
            >
              Admin studio
            </Link>
            <Link
              href="/"
              className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/70 transition hover:text-foreground"
            >
              Back to top <ArrowUp className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}