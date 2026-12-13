import { createClient } from "@supabase/supabase-js";

/**
 * Public, cookie-free client for reading published content at build time or
 * during revalidation. RLS exposes published rows only, so the anon key is
 * safe here. Returns null when the CMS is not configured.
 */
export function createPublicClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      // The CMS data must not be pinned by Next's fetch cache; pages are
      // cached at the route level instead, and revalidated on publish.
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
}
