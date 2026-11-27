import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/admin";
import { LoginForm } from "@/components/admin/LoginForm";
import {
  AdminAccessDenied,
  AdminSetupNotice,
} from "@/components/admin/AdminNotices";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const context = await getAdminContext();

  if (!context.configured) return <AdminSetupNotice />;

  if (context.user) {
    if (context.isAdmin) redirect("/admin");
    return <AdminAccessDenied email={context.user.email} />;
  }

  return (
    <div className="container-x flex min-h-screen items-center justify-center py-24">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 font-display text-sm">
            AS
          </span>
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
              Private
            </p>
            <p className="text-sm font-medium">Admin studio</p>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-surface/50 p-6 sm:p-8">
          <p className="eyebrow">Restricted access</p>
          <h1 className="mt-3 font-display text-3xl tracking-[-0.04em]">
            Sign in to edit the portfolio.
          </h1>
          <p className="mt-3 text-sm leading-7 text-muted">
            Supabase Auth protects this area. Only accounts listed in the
            <code className="mx-1 font-mono text-foreground">admin_users</code>
            table can save changes.
          </p>

          <div className="mt-7">
            <LoginForm />
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-[8px] uppercase tracking-[0.14em] text-muted/50">
          Public site remains available without authentication
        </p>
      </div>
    </div>
  );
}