"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let clientPromise: Promise<SupabaseClient | null> | undefined;

export function getSupabaseBrowserClient() {
  if (clientPromise) return clientPromise;
  clientPromise = fetch("/svobodex/api/family/auth-config", { cache: "no-store" })
    .then(async (response) => {
      if (!response.ok) return null;
      const config = await response.json() as { url?: string; publishableKey?: string };
      return config.url && config.publishableKey ? createClient(config.url, config.publishableKey) : null;
    })
    .catch(() => null);
  return clientPromise;
}

export async function familySessionHeaders() {
  const supabase = await getSupabaseBrowserClient();
  if (!supabase) return {};
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ? { Authorization: `Bearer ${data.session.access_token}` } : {};
}
