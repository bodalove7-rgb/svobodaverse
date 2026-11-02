import {
  assertSameOrigin,
  familyCoreErrorResponse,
  getFamilyActor,
  getOptionalFamilyActor,
  noStoreJson,
  parseBody,
  requireDatabase,
  requireFamilyMemberId,
  requireProfileEditor,
  requireFamilyText,
} from "@/app/lib/family-core";

export const runtime = "edge";

type ProfileRow = {
  member_id: string;
  bio: string;
  updated_by_label: string;
  updated_at: number;
};

function asProfile(row: ProfileRow) {
  return {
    memberId: row.member_id,
    bio: row.bio,
    updatedBy: row.updated_by_label,
    updatedAt: row.updated_at,
  };
}

export async function GET(request: Request) {
  try {
    const database = await requireDatabase();
    const result = await database
      .prepare("SELECT member_id, bio, updated_by_label, updated_at FROM family_profiles")
      .all<ProfileRow>();
    const actor = await getOptionalFamilyActor(request);
    return noStoreJson({ profiles: result.results.map(asProfile), viewer: actor ? { label: actor.label, role: actor.role, memberId: actor.memberId } : null });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function PUT(request: Request) {
  try {
    assertSameOrigin(request);
    const actor = await getFamilyActor(request);
    const input = await parseBody(request);
    const memberId = requireFamilyMemberId(input.memberId);
    requireProfileEditor(actor, memberId);
    const bio = requireFamilyText(input.bio, "Room bio", 500);
    const database = await requireDatabase();
    const now = Date.now();
    await database
      .prepare(`INSERT INTO family_profiles (member_id, bio, updated_by, updated_by_label, updated_at)
                VALUES (?, ?, ?, ?, ?)
                ON CONFLICT(member_id) DO UPDATE SET
                  bio = excluded.bio,
                  updated_by = excluded.updated_by,
                  updated_by_label = excluded.updated_by_label,
                  updated_at = excluded.updated_at`)
      .bind(memberId, bio, actor.id, actor.label, now)
      .run();
    return noStoreJson({ profile: { memberId, bio, updatedBy: actor.label, updatedAt: now } });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}
