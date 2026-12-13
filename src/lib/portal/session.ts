import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export type PortalRole = "admin" | "reviewer" | "team_member";

export type PortalProfile = {
  id: string;
  email: string;
  name: string;
  role: PortalRole;
  status: "active" | "inactive";
};

/**
 * Per-request session lookup. `cache` dedupes it across layout and pages so
 * the auth call runs once per render.
 */
export const getSession = cache(async () => {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { supabase, user: null, profile: null };

  const { data } = await supabase
    .from("profiles")
    .select("id,email,name,role,status")
    .eq("id", user.id)
    .maybeSingle();

  return { supabase, user, profile: (data as PortalProfile | null) ?? null };
});
