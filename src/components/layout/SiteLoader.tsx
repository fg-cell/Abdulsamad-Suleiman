"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (sessionStorage.getItem("as-site-loaded") || reduceMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("as-site-loaded", "1");
    }, 850);

    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface font-display text-sm font-medium">
              AS
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              Loading world
            </span>
          </div>
          <div className="mt-8 h-px w-52 overflow-hidden bg-line sm:w-72">
            <motion.div
              className="h-full bg-gradient-to-r from-accent via-cyan to-emerald"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "left" }}
            />
          </div>
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/60">
            Abdussamad Suleiman
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}