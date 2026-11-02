import {
  assertSameOrigin,
  familyCoreErrorResponse,
  isFamilyEmailAllowed,
  noStoreJson,
  parseBody,
} from "@/app/lib/family-core";

export const runtime = "edge";

function configuredValue(name: string) {
  return process.env[name]?.trim() ?? "";
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const rawEmail = (await parseBody(request)).email;
    if (typeof rawEmail !== "string") throw new Error("Please enter your email address.");
    const email = rawEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Please enter a valid email address.");

    // This server-side roster check prevents the public browser from creating
    // arbitrary Supabase accounts. The response does not reveal whether an
    // address belongs to the family roster.
    if (!isFamilyEmailAllowed(email)) {
      return noStoreJson({ accepted: true, message: "If that email is an approved family editor, a secure sign-in link will arrive shortly." });
    }

    const url = configuredValue("SUPABASE_URL");
    const key = configuredValue("SUPABASE_PUBLISHABLE_KEY");
    if (!url || !key) return noStoreJson({ error: "Secure family sign-in is still being prepared." }, { status: 503 });

    const response = await fetch(`${url}/auth/v1/otp`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({ email, create_user: true, gotr: new URL(request.url).origin }),
    });
    if (!response.ok) throw new Error("The secure sign-in link could not be requested. Please try again in a minute.");
    return noStoreJson({ accepted: true, message: "Check your email for a secure SvobodeX sign-in link." });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}
