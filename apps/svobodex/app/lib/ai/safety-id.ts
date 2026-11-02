import { deriveGuideOwnerHash } from "@/app/lib/ai/guide-store";

export async function createOwnerHash(email: string, salt: string) {
  return deriveGuideOwnerHash(email, salt);
}

/**
 * The provider's safety identifier is capped at 64 characters. The durable
 * owner hash intentionally carries a small version prefix plus a full SHA-256
 * digest, so keep that complete value for local privacy boundaries and use a
 * bounded derivative only for the provider request.
 */
export function createProviderSafetyIdentifier(ownerHash: string) {
  return ownerHash.slice(0, 64);
}

export function getSafetySalt() {
  const configured = process.env.SVOBODEX_OWNER_HASH_SALT?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") {
    return "svobodex-local-development-owner-hash-salt-v1";
  }
  throw new Error("SVOBODEX_OWNER_HASH_SALT is not configured");
}
