import { createClient } from "@supabase/supabase-js";

export type SupabaseIdentity = {
  email: string;
};

function configuredValue(name: string) {
  return process.env[name]?.trim() ?? "";
}

/**
 * Verifies a browser session with Supabase using only the project's public
 * publishable key. Authorization decisions remain in family-core on the app
 * server; this helper merely proves the signed-in email address.
 */
export async function getSupabaseIdentity(request: Request): Promise<SupabaseIdentity | null> {
  const authorization = request.headers.get("authorization")?.trim() ?? "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;

  const url = configuredValue("SUPABASE_URL") || configuredValue("NEXT_PUBLIC_SUPABASE_URL");
  const key = configuredValue("SUPABASE_PUBLISHABLE_KEY") || configuredValue("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
  if (!url || !key) return null;

  const client = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await client.auth.getUser(match[1]);
  if (error || !data.user.email) return null;
  return { email: data.user.email.trim().toLowerCase() };
}
