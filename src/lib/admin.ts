import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export type AdminContext = {
  configured: boolean;
  user: {
    id: string;
    email: string | null;
  } | null;
  isAdmin: boolean;
};

export async function getAdminContext(): Promise<AdminContext> {
  if (!isSupabaseConfigured()) {
    return { configured: false, user: null, isAdmin: false };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { configured: false, user: null, isAdmin: false };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { configured: true, user: null, isAdmin: false };
  }

  const { data } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  return {
    configured: true,
    user: { id: user.id, email: user.email ?? null },
    isAdmin: Boolean(data),
  };
}