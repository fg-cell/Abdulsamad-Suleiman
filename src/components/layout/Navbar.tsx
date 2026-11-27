"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { navHref, navItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { Profile } from "@/content/site";

type NavbarProps = {
  profile: Profile;
};

export function Navbar({ profile }: NavbarProps) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.1, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  };

  const openSearch = () => {
    setMobileOpen(false);
    window.dispatchEvent(new Event("open-command-palette"));
  };

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={cn(
          "fixed left-1/2 top-4 z-[60] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 transition-all duration-500 sm:top-5",
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 sm:px-4",
            scrolled
              ? "border-line/90 bg-surface/75 shadow-card backdrop-blur-2xl"
              : "border-line/50 bg-surface/35 backdrop-blur-xl",
          )}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 focus-ring"
            aria-label="Abdussamad Suleiman — home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-[11px] font-medium tracking-tight text-foreground">
              AS
            </span>
            <span className="hidden text-[11px] font-medium tracking-[0.08em] text-foreground sm:block">
              ABDUSSAMAD
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive =
                isHome && (item.id === "top" ? active === "top" : active === item.id);
              return (
                <Link
                  key={item.id}
                  href={navHref(item.id, pathname)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-2.5 py-2 text-[11px] transition-colors duration-300 xl:px-3 xl:text-[12px]",
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-0.5 left-1/2 h-px w-4 -translate-x-1/2 bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openSearch}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-background/70 hover:text-foreground focus-ring"
              aria-label="Search portfolio (Ctrl+K)"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-background/70 hover:text-foreground focus-ring"
              aria-label="Toggle color theme"
            >
              {mounted && resolvedTheme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-background/70 hover:text-foreground focus-ring lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between px-5 py-5">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-xs">
                    AS
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.12em]">
                    ABDUSSAMAD
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav
                className="flex flex-1 flex-col justify-center gap-1 px-5"
                aria-label="Mobile navigation"
              >
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.4 }}
                  >
                    <Link
                      href={navHref(item.id, pathname)}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline justify-between border-b border-line/60 py-3.5"
                    >
                      <span className="font-display text-2xl tracking-[-0.03em]">
                        {item.label}
                      </span>
                      <span className="font-mono text-[9px] text-muted">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="safe-bottom px-5 pb-8 pt-4">
                <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  {profile.availability}
                </p>
                <SocialLinks links={profile.socials} />
                <button
                  type="button"
                  onClick={openSearch}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-3 text-sm"
                >
                  <Search className="h-4 w-4" /> Search portfolio
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}