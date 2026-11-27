"use server";

import { revalidatePath } from "next/cache";
import { getAdminContext } from "@/lib/admin";
import {
  createSupabaseServerClient,
  createSupabaseServiceClient,
} from "@/lib/supabase/server";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function safeExtension(name: string, fallback: string): string {
  const extension = name.split(".").pop()?.toLowerCase();
  if (!extension) return fallback;
  return extension.replace(/[^a-z0-9]/g, "").slice(0, 8) || fallback;
}

export async function savePortfolioContent(input: unknown) {
  const context = await getAdminContext();

  if (!context.configured) {
    return { ok: false as const, error: "Supabase is not configured." };
  }

  if (!context.isAdmin) {
    return { ok: false as const, error: "You do not have permission to edit." };
  }

  if (!isRecord(input)) {
    return { ok: false as const, error: "Invalid content payload." };
  }

  if (JSON.stringify(input).length > 500_000) {
    return { ok: false as const, error: "Content is too large to save." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false as const, error: "Could not create a database session." };
  }

  const { error } = await supabase.from("portfolio_content").upsert({
    id: "main",
    data: input,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    console.error("Content save failed", error);
    return {
      ok: false as const,
      error: "The content could not be saved. Check your admin permissions.",
    };
  }

  revalidatePath("/", "layout");

  return { ok: true as const };
}

export async function uploadPortfolioAsset(file: File, folder: string) {
  const context = await getAdminContext();

  if (!context.isAdmin) {
    return { ok: false as const, error: "You do not have permission to upload." };
  }

  if (file.size > 8 * 1024 * 1024) {
    return { ok: false as const, error: "Files must be smaller than 8 MB." };
  }

  const serviceClient = createSupabaseServiceClient();
  if (!serviceClient) {
    return {
      ok: false as const,
      error: "Storage uploads require SUPABASE_SERVICE_ROLE_KEY.",
    };
  }

  const safeFolder = folder.replace(/[^a-z0-9-_]/gi, "").slice(0, 32) || "misc";
  const extension = safeExtension(file.name, "bin");
  const path = `${safeFolder}/${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}.${extension}`;

  const { error } = await serviceClient.storage
    .from("portfolio")
    .upload(path, file, {
      cacheControl: "31536000",
      upsert: false,
      contentType: file.type || "application/octet-stream",
    });

  if (error) {
    console.error("Upload failed", error);
    return { ok: false as const, error: "The upload failed. Check storage setup." };
  }

  const {
    data: { publicUrl },
  } = serviceClient.storage.from("portfolio").getPublicUrl(path);

  return { ok: true as const, url: publicUrl };
}