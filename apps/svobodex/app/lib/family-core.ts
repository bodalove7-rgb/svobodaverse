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
  if (memberId === "mom") return "Bonnie";
  if (memberId === "brother") return "Mark";
  if (memberId === "uncle") return "Tom";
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
  if (!user && !supabaseIdentity) {const guest=await guestFamilyActor(request);if(guest)return withChosenProfile(request,guest);}
  const local = new URL(request.url).hostname;
  const localPreview = local === "localhost" || local === "127.0.0.1";

  if (!user && !supabaseIdentity && !localPreview) {
    throw new FamilyCoreError(401, "Please sign in with an approved family account before saving to the family field.");
  }

  const identity = supabaseIdentity?.email ?? user?.email ?? "local-preview@svobodex.invalid";
  if (!localPreview && !isFamilyEmailAllowed(identity)) {
    const guest=await guestFamilyActor(request);if(guest)return withChosenProfile(request,guest);
    throw new FamilyCoreError(403, "Join the Family Board with a display name to participate.");
  }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(identity.trim().toLowerCase()));
  const id = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const memberId = familyMemberForEmail(identity);
  const owner = localPreview || (ownerEmail() !== "" && identity.trim().toLowerCase() === ownerEmail());
  return withChosenProfile(request, { id, label: familyLabel(memberId, owner), email: identity, role: owner ? "owner" : "member", memberId });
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

// Public participation is intentionally limited to the shared family surfaces.
// A guest name is self-reported. It never grants Guide, account or journal access.
export async function guestTables() {
  const db = await requireDatabase();
  await db.prepare("CREATE TABLE IF NOT EXISTS family_guest_sessions (token_hash TEXT PRIMARY KEY, actor_id TEXT NOT NULL, label TEXT NOT NULL, expires INTEGER NOT NULL)").run();
  await db.prepare("CREATE TABLE IF NOT EXISTS family_guest_rates (bucket TEXT PRIMARY KEY, window INTEGER NOT NULL, count INTEGER NOT NULL)").run();
  return db;
}
export async function tokenHash(token: string) {
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token))), b => b.toString(16).padStart(2,"0")).join("");
}
export async function guestFamilyActor(request: Request): Promise<FamilyActor | null> {
  const token = request.headers.get("cookie")?.match(/(?:^|;\s*)svx_family_guest=([a-f0-9]{64})(?:;|$)/)?.[1];
  if (!token) return null;
  const db = await guestTables();
  const row = await db.prepare("SELECT actor_id,label FROM family_guest_sessions WHERE token_hash=? AND expires>?").bind(await tokenHash(token),Date.now()).first<{actor_id:string;label:string}>();
  if (!row) return null;
  if (!["GET","HEAD"].includes(request.method)) {
    const bucket = row.actor_id, window = Math.floor(Date.now()/60000);
    await db.prepare("INSERT INTO family_guest_rates VALUES (?,?,1) ON CONFLICT(bucket) DO UPDATE SET count=CASE WHEN window=excluded.window THEN count+1 ELSE 1 END,window=excluded.window").bind(bucket,window).run();
    const rate=await db.prepare("SELECT count FROM family_guest_rates WHERE bucket=?").bind(bucket).first<{count:number}>();
    if ((rate?.count||0)>15) throw new FamilyCoreError(429,"Please pause a minute before adding more family updates.");
  }
  return {id:row.actor_id,label:row.label,email:"",role:"member"};
}

// Color/profile choice is self-reported attribution, never a new authentication role.
function withChosenProfile(request: Request, actor: FamilyActor): FamilyActor {
 const chosen=request.headers.get("X-Family-Member") as FamilyMemberId;
 return chosen && FAMILY_MEMBER_IDS.includes(chosen) ? {...actor,memberId:chosen,label:familyLabel(chosen,false)} : actor;
}
