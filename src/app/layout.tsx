import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { getSiteContent } from "@/lib/content";
import { buildCommandItems } from "@/lib/navigation";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { SiteLoader } from "@/components/layout/SiteLoader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://abdussamad.example";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const title = `${content.profile.name} — ${content.profile.headline}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s — ${content.profile.name}`,
    },
    description: content.profile.intro,
    keywords: [
      content.profile.name,
      "computer science",
      "software engineer",
      "artificial intelligence",
      "React",
      "Next.js",
      "Supabase",
      "blockchain",
      "portfolio",
    ],
    authors: [{ name: content.profile.name }],
    creator: content.profile.name,
    openGraph: {
      type: "website",
      url: siteUrl,
      title,
      description: content.profile.intro,
      siteName: content.profile.name,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: content.profile.intro,
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: "/",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080B12" },
    { media: "(prefers-color-scheme: light)", color: "#F5F7FA" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getSiteContent();
  const commandItems = buildCommandItems(content);

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          space.variable,
          mono.variable,
          "min-h-screen bg-background text-foreground",
        )}
      >
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <SiteLoader />
          <ScrollProgress />
          <CustomCursor />
          <SiteChrome
            profile={content.profile}
            content={content}
            commandItems={commandItems}
          >
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}