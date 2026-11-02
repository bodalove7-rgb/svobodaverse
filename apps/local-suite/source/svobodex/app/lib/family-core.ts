import { getChatGPTUser } from "@/app/chatgpt-auth";
import { classifyGuideContent } from "@/app/lib/ai/guide-store";
import { getSupabaseIdentity } from "@/app/lib/supabase-auth";

export const FAMILY_MEMBER_IDS = ["boda", "mom", "brother", "uncle"] as const;
export type FamilyMemberId = (typeof FAMILY_MEMBER_IDS)[number];

export type FamilyActor = {
  id: string;
  label: string;
  email: string;
  role: "owner" | "member";
  memberId?: FamilyMemberId;
};

export class FamilyCoreError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "FamilyCoreError";
  }
}

function configuredFamilyEmails() {
  return (process.env.SVOBODEX_FAMILY_ALLOWED_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

function configuredMemberEmails(): Partial<Record<FamilyMemberId, string>> {
  const values: Partial<Record<FamilyMemberId, string>> = {};
  for (const pair of (process.env.SVOBODEX_FAMILY_MEMBER_EMAILS ?? "").split(",")) {
    const [rawMemberId, rawEmail] = pair.split("=");
    const memberId = rawMemberId?.trim() as FamilyMemberId | undefined;
    const email = rawEmail?.trim().toLowerCase();
    if (memberId && email && FAMILY_MEMBER_IDS.includes(memberId)) values[memberId] = email;
  }
  return values;
}

function ownerEmail() {
  return (process.env.SVOBODEX_OWNER_EMAIL ?? "").trim().toLowerCase();
}

function familyMemberForEmail(email: string) {
  const normalized = email.trim().toLowerCase();
  return FAMILY_MEMBER_IDS.find((memberId) => configuredMemberEmails()[memberId] === normalized);
}

function familyLabel(memberId: FamilyMemberId | undefined, owner: boolean) {
  if (owner || memberId === "boda") return "Boda";
  if (memberId === "mom") return "Mom";
  if (memberId === "brother") return "Brother";
  if (memberId === "uncle") return "Uncle";
  return "Family member";
}

export function isFamilyEmailAllowed(email: string) {
  const normalized = email.trim().toLowerCase();
  if (normalized === ownerEmail() && normalized) return true;
  if (familyMemberForEmail(normalized)) return true;
  const allowed = configuredFamilyEmails();
  if (!allowed.length) return process.env.NODE_ENV !== "production";
  return allowed.includes(normalized);
}

export function noStoreJson(data: unknown, init: ResponseInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("Cache-Control", "private, no-store, max-age=0");
  return Response.json(data, { ...init, headers });
}

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return;
  try {
    if (new URL(origin).origin !== new URL(request.url).origin) {
      throw new FamilyCoreError(403, "This family action must come from SvobodeX itself.");
    }
  } catch (error) {
    if (error instanceof FamilyCoreError) throw error;
    throw new FamilyCoreError(403, "This family action must come from SvobodeX itself.");
  }
}

export async function getFamilyActor(request: Request): Promise<FamilyActor> {
  const [user, supabaseIdentity] = await Promise.all([getChatGPTUser(), getSupabaseIdentity(request)]);
  const local = new URL(request.url).hostname;
  const localPreview = local === "localhost" || local === "127.0.0.1";

  if (!user && !supabaseIdentity && !localPreview) {
    throw new FamilyCoreError(401, "Please sign in with an approved family account before saving to the family field.");
  }

  const identity = supabaseIdentity?.email ?? user?.email ?? "local-preview@svobodex.invalid";
  if (!localPreview && !isFamilyEmailAllowed(identity)) {
    throw new FamilyCoreError(403, "This email is not enrolled as a SvobodeX family editor.");
  }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(identity.trim().toLowerCase()));
  const id = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const memberId = familyMemberForEmail(identity);
  const owner = localPreview || (ownerEmail() !== "" && identity.trim().toLowerCase() === ownerEmail());
  return { id, label: familyLabel(memberId, owner), email: identity, role: owner ? "owner" : "member", memberId };
}

export async function getOptionalFamilyActor(request: Request) {
  try {
    return await getFamilyActor(request);
  } catch (error) {
    if (error instanceof FamilyCoreError && (error.status === 401 || error.status === 403)) return null;
    throw error;
  }
}

export function requireFamilyOwner(actor: FamilyActor) {
  if (actor.role !== "owner") throw new FamilyCoreError(403, "Only Boda can pin or unpin shared family notes.");
}

export function requireProfileEditor(actor: FamilyActor, memberId: FamilyMemberId) {
  if (actor.role === "owner" || actor.memberId === memberId) return;
  throw new FamilyCoreError(403, "Each family member can edit only their own shared room bio.");
}

export async function requireDatabase() {
  // Keep the Cloudflare-only module at the runtime boundary so ordinary Node
  // rendering and policy tests can still inspect the application safely.
  const { env } = await import("cloudflare:workers");
  if (!env.DB) {
    throw new FamilyCoreError(503, "The family field is being prepared. Please try again shortly.");
  }
  return env.DB;
}

export function requireId(value: unknown, field: string) {
  if (typeof value !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(value)) {
    throw new FamilyCoreError(400, `Please provide a valid ${field}.`);
  }
  return value;
}

export function requireFamilyMemberId(value: unknown): FamilyMemberId {
  if (typeof value !== "string" || !FAMILY_MEMBER_IDS.includes(value as FamilyMemberId)) {
    throw new FamilyCoreError(400, "Please choose a valid family room.");
  }
  return value as FamilyMemberId;
}

export function requireFamilyText(value: unknown, field: string, maximum: number) {
  if (typeof value !== "string") throw new FamilyCoreError(400, `${field} must be text.`);
  const text = value.normalize("NFKC").replace(/\r\n?/g, "\n").trim();
  if (!text || text.length > maximum) {
    throw new FamilyCoreError(400, `${field} must be between 1 and ${maximum} characters.`);
  }
  const classification = classifyGuideContent(text);
  if (classification === "credential" || classification === "exact-location" || classification === "medical") {
    throw new FamilyCoreError(
      400,
      "This shared family area is for ordinary notes only. Do not save medical details, exact home locations, or credentials here.",
    );
  }
  return text;
}

export async function parseBody(request: Request) {
  try {
    return await request.json() as Record<string, unknown>;
  } catch {
    throw new FamilyCoreError(400, "Please send a valid SvobodeX request.");
  }
}

export function familyCoreErrorResponse(error: unknown) {
  if (error instanceof FamilyCoreError) {
    return noStoreJson({ error: error.message }, { status: error.status });
  }
  console.error("SvobodeX family core error", error);
  return noStoreJson({ error: "The family field could not complete that request." }, { status: 500 });
}
