"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let clientPromise: Promise<SupabaseClient | null> | undefined;

export function getSupabaseBrowserClient() {
  if (clientPromise) return clientPromise;
  clientPromise = fetch("/api/family/auth-config", { cache: "no-store" })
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
  const memberId = typeof window !== "undefined" ? window.localStorage.getItem("svx-writing-as") : null;
  const profile: Record<string,string> = memberId && ["boda","mom","brother","uncle"].includes(memberId) ? {"X-Family-Member":memberId} : {};
  if (!supabase) return profile;
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ? { ...profile, Authorization: `Bearer ${data.session.access_token}` } : profile;
}
