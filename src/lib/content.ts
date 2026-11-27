import { cache } from "react";
import { defaultContent, type SiteContent } from "@/content/site";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeContent<T>(base: T, override: unknown): T {
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }

  if (isRecord(base)) {
    if (!isRecord(override)) return base;
    const result: Record<string, unknown> = { ...base };
    for (const key of Object.keys(base)) {
      if (key in override) {
        result[key] = mergeContent(base[key], override[key]);
      }
    }
    return result as T;
  }

  return (override === undefined || override === null ? base : override) as T;
}

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  if (!isSupabaseConfigured()) return defaultContent;

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return defaultContent;

    const { data, error } = await supabase
      .from("portfolio_content")
      .select("data")
      .eq("id", "main")
      .maybeSingle();

    if (error || !data?.data) return defaultContent;

    return mergeContent(defaultContent, data.data);
  } catch {
    return defaultContent;
  }
});

export async function getContentForAdmin(): Promise<{
  content: SiteContent;
  configured: boolean;
}> {
  return {
    content: await getSiteContent(),
    configured: isSupabaseConfigured(),
  };
}