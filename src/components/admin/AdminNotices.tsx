import { ArrowLeft, ShieldAlert, Terminal } from "lucide-react";
import Link from "next/link";

export function AdminSetupNotice() {
  return (
    <div className="container-x flex min-h-screen items-center justify-center py-24">
      <div className="w-full max-w-xl rounded-3xl border border-line bg-surface/50 p-6 sm:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
          <Terminal className="h-5 w-5" />
        </span>
        <p className="eyebrow mt-6">Admin studio / setup required</p>
        <h1 className="mt-3 font-display text-3xl tracking-[-0.04em]">
          Connect Supabase to unlock the studio.
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted">
          The public portfolio works without a database. Editing, authentication,
          and contact delivery require the Supabase integration.
        </p>

        <div className="mt-6 space-y-3 rounded-2xl border border-line bg-background/50 p-4">
          {[
            "NEXT_PUBLIC_SUPABASE_URL",
            "NEXT_PUBLIC_SUPABASE_ANON_KEY",
            "SUPABASE_SERVICE_ROLE_KEY",
          ].map((key) => (
            <div
              key={key}
              className="flex items-center justify-between gap-3 border-b border-line/60 pb-2 last:border-0 last:pb-0"
            >
              <code className="font-mono text-[10px] text-foreground">{key}</code>
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                required
              </span>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs leading-6 text-muted">
          Then run <code className="font-mono text-foreground">supabase/schema.sql</code>{" "}
          in the Supabase SQL editor, create an admin user, and add the user ID to{" "}
          <code className="font-mono text-foreground">admin_users</code>. Full
          instructions are in <code className="font-mono text-foreground">README.md</code>.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to portfolio
        </Link>
      </div>
    </div>
  );
}

export function AdminAccessDenied({ email }: { email: string | null }) {
  return (
    <div className="container-x flex min-h-screen items-center justify-center py-24">
      <div className="w-full max-w-md rounded-3xl border border-line bg-surface/50 p-6 sm:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-400">
          <ShieldAlert className="h-5 w-5" />
        </span>
        <p className="eyebrow mt-6">Access denied</p>
        <h1 className="mt-3 font-display text-2xl tracking-[-0.03em]">
          This account is not an admin.
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted">
          {email ? `Signed in as ${email}. ` : ""}
          Add this user ID to the <code className="font-mono text-foreground">admin_users</code>{" "}
          table to grant studio access.
        </p>
        <form action="/admin/logout" method="post" className="mt-6">
          <button
            type="submit"
            className="rounded-full border border-line px-4 py-2.5 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
          >
            Sign out and use another account
          </button>
        </form>
      </div>
    </div>
  );
}