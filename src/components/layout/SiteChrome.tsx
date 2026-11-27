"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { Profile, SiteContent } from "@/content/site";
import type { CommandItem } from "@/lib/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { AssistantWidget } from "@/components/layout/AssistantWidget";

type SiteChromeProps = {
  children: ReactNode;
  profile: Profile;
  content: SiteContent;
  commandItems: CommandItem[];
};

export function SiteChrome({
  children,
  profile,
  content,
  commandItems,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <Navbar profile={profile} />
      <main id="main-content">{children}</main>
      <Footer content={content} />
      <CommandPalette items={commandItems} />
      <AssistantWidget />
    </>
  );
}