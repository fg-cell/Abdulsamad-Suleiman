import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[80vh] items-center justify-center py-24">
      <div className="w-full max-w-xl">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
          <Compass className="h-5 w-5" />
        </span>
        <p className="eyebrow mt-7">404 / Uncharted</p>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-[-0.05em] sm:text-6xl">
          This part of the
          <br />
          <span className="text-gradient">map is missing.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted">
          The page you were looking for does not exist, or it has moved. The
          portfolio is still here.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-xs font-medium text-background transition hover:bg-accent hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
          >
            Explore projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}