import {
  assertSameOrigin,
  familyCoreErrorResponse,
  getFamilyActor,
  noStoreJson,
  parseBody,
  requireDatabase,
  requireFamilyText,
  requireId,
} from "@/app/lib/family-core";

export const runtime = "edge";

type PlanRow = {
  id: string;
  created_by_label: string;
  member_id: string | null;
  title: string;
  when_text: string;
  confirmed: number;
  created_at: number;
  updated_at: number;
};

function asPlan(row: PlanRow) {
  return {
    id: row.id,
    author: row.created_by_label, memberId: row.member_id,
    title: row.title,
    when: row.when_text,
    confirmed: Boolean(row.confirmed),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function GET() {
  try {
    const database = await requireDatabase();
    const result = await database
      .prepare(`SELECT id, created_by_label, member_id, title, when_text, confirmed, created_at, updated_at
                  FROM family_plans
                 ORDER BY confirmed DESC, updated_at DESC, id DESC
                 LIMIT 100`)
      .all<PlanRow>();
    return noStoreJson({ plans: result.results.map(asPlan) });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const actor = await getFamilyActor(request);
    const input = await parseBody(request);
    const title = requireFamilyText(input.title, "Plan title", 100);
    const when = requireFamilyText(input.when, "Plan timing", 100);
    const database = await requireDatabase();
    const now = Date.now();
    const id = crypto.randomUUID();
    await database
      .prepare(`INSERT INTO family_plans
                  (id, created_by, created_by_label, member_id, title, when_text, confirmed, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)`)
      .bind(id, actor.id, actor.label, actor.memberId ?? null, title, when, now, now)
      .run();
    return noStoreJson({ plan: { id, author: actor.label, memberId: actor.memberId, title, when, confirmed: false, createdAt: now, updatedAt: now } }, { status: 201 });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    await getFamilyActor(request);
    const input = await parseBody(request);
    const id = requireId(input.id, "plan");
    if (typeof input.confirmed !== "boolean") throw new Error("A confirmation choice is required.");
    const database = await requireDatabase();
    const now = Date.now();
    const changed = await database
      .prepare("UPDATE family_plans SET confirmed = ?, updated_at = ? WHERE id = ?")
      .bind(input.confirmed ? 1 : 0, now, id)
      .run();
    if ((changed.meta?.changes ?? 0) !== 1) return noStoreJson({ error: "That plan is no longer available." }, { status: 404 });
    return noStoreJson({ id, confirmed: input.confirmed, updatedAt: now });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}
