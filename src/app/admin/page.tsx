import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/admin";
import { getSiteContent } from "@/lib/content";
import { AdminStudio } from "@/components/admin/AdminStudio";
import {
  AdminAccessDenied,
  AdminSetupNotice,
} from "@/components/admin/AdminNotices";

export const metadata: Metadata = {
  title: "Admin studio",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const context = await getAdminContext();

  if (!context.configured) return <AdminSetupNotice />;
  if (!context.user) redirect("/admin/login");
  if (!context.isAdmin) {
    return <AdminAccessDenied email={context.user.email} />;
  }

  const content = await getSiteContent();

  return (
    <AdminStudio
      initialContent={content}
      userEmail={context.user.email}
    />
  );
}