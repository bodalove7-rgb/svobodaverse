import { noStoreJson } from "@/app/lib/family-core";

export const runtime = "edge";

/**
 * Supabase publishable keys are specifically designed for browser clients.
 * This route intentionally exposes no privileged key, roster data, or account
 * information; server routes still verify every edit request independently.
 */
export async function GET() {
  const url = (process.env.SUPABASE_URL ?? "").trim();
  const publishableKey = (process.env.SUPABASE_PUBLISHABLE_KEY ?? "").trim();
  if (!url || !publishableKey) return noStoreJson({ configured: false }, { status: 503 });
  return noStoreJson({ configured: true, url, publishableKey });
}
