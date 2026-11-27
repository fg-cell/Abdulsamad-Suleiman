"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CornerDownLeft,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type { CommandItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type CommandPaletteProps = {
  items: CommandItem[];
};

export function CommandPalette({ items }: CommandPaletteProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;

    return items.filter((item) =>
      [item.label, item.description, item.group]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [items, query]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const flatItems = useMemo(() => groups.flatMap(([, list]) => list), [groups]);

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
        setQuery("");
        setActiveIndex(0);
      }
    };

    const onOpenEvent = () => openPalette();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, [openPalette]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = previous;
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const go = useCallback(
    (href: string) => {
      setOpen(false);
      setQuery("");
      if (href === "#assistant") {
        window.dispatchEvent(new Event("open-assistant"));
        return;
      }
      router.push(href);
    },
    [router],
  );

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) =>
        flatItems.length === 0 ? 0 : (current + 1) % flatItems.length,
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        flatItems.length === 0
          ? 0
          : (current - 1 + flatItems.length) % flatItems.length,
      );
      return;
    }
    if (event.key === "Enter") {
      const item = flatItems[activeIndex];
      if (item) go(item.href);
    }
  };

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <button
            type="button"
            aria-label="Close command palette"
            className="absolute inset-0 cursor-default bg-background/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />
          <motion.div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-card backdrop-blur-2xl"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search projects, research, pages..."
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted/60"
                aria-label="Search the portfolio"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-muted transition hover:bg-background/70 hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {flatItems.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm text-foreground">No matches found.</p>
                  <p className="mt-1 text-xs text-muted">
                    Try “AI”, “VoteChain”, “research”, or “contact”.
                  </p>
                </div>
              ) : (
                groups.map(([group, groupItems]) => (
                  <div key={group} className="mb-2">
                    <p className="px-3 pb-1 pt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      {group}
                    </p>
                    <div>
                      {groupItems.map((item) => {
                        runningIndex += 1;
                        const index = runningIndex;
                        const isActive = index === activeIndex;
                        return (
                          <button
                            key={`${group}-${item.href}-${item.label}`}
                            type="button"
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => go(item.href)}
                            className={cn(
                              "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition",
                              isActive
                                ? "bg-background/80 text-foreground"
                                : "text-muted hover:bg-background/50 hover:text-foreground",
                            )}
                          >
                            <span className="min-w-0">
                              <span className="block truncate text-sm">
                                {item.label}
                              </span>
                              {item.description ? (
                                <span className="mt-0.5 block truncate text-[11px] text-muted">
                                  {item.description}
                                </span>
                              ) : null}
                            </span>
                            <span className="flex shrink-0 items-center gap-1 text-muted">
                              {isActive ? (
                                <CornerDownLeft className="h-3.5 w-3.5" />
                              ) : (
                                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[10px] text-muted">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <ArrowUp className="h-3 w-3" />
                  <ArrowDown className="h-3 w-3" /> to navigate
                </span>
                <span className="hidden items-center gap-1 sm:flex">
                  <CornerDownLeft className="h-3 w-3" /> to open
                </span>
              </span>
              <span className="hidden font-mono uppercase tracking-[0.16em] sm:inline">
                Ctrl + K
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}