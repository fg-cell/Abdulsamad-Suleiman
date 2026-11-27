"use client";

import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-x flex min-h-[80vh] items-center justify-center py-24">
      <div className="w-full max-w-xl">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-400">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <p className="eyebrow mt-7">Runtime / interrupted</p>
        <h1 className="mt-3 font-display text-4xl leading-[0.98] tracking-[-0.045em] sm:text-5xl">
          Something in the
          <br />
          <span className="text-gradient">system did not resolve.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted">
          The page hit an unexpected error. You can try again, or return to the
          portfolio home.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-xs font-medium text-background transition hover:bg-accent hover:text-white"
          >
            <RefreshCw className="h-4 w-4" /> Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}