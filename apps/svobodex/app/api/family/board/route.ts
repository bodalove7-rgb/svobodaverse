import {
  assertSameOrigin,
  familyCoreErrorResponse,
  getFamilyActor,
  getOptionalFamilyActor,
  noStoreJson,
  parseBody,
  requireDatabase,
  requireFamilyText,
  requireId,
} from "@/app/lib/family-core";

export const runtime = "edge";

type BoardRow = {
  id: string;
  author_id: string;
  member_id: string | null;
  author_label: string;
  body: string;
  pinned: number;
  created_at: number;
  updated_at: number;
};

function asPost(row: BoardRow) {
  return {
    id: row.id,
    author: row.author_label, memberId: row.member_id,
    body: row.body,
    pinned: Boolean(row.pinned),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function GET(request: Request) {
  try {
    const database = await requireDatabase();
    const result = await database
      .prepare(`SELECT id, author_id, author_label, member_id, body, pinned, created_at, updated_at
                  FROM family_board_posts
                 ORDER BY pinned DESC, updated_at DESC, id DESC
                 LIMIT 100`)
      .all<BoardRow>();
    const actor = await getOptionalFamilyActor(request);
    return noStoreJson({ posts: result.results.map(asPost), viewer: actor ? { label: actor.label, role: actor.role, memberId: actor.memberId } : null });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const actor = await getFamilyActor(request);
    const body = requireFamilyText((await parseBody(request)).body, "A family note", 600);
    const database = await requireDatabase();
    const now = Date.now();
    const id = crypto.randomUUID();
    await database
      .prepare(`INSERT INTO family_board_posts
                  (id, author_id, author_label, member_id, body, pinned, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, 0, ?, ?)`)
      .bind(id, actor.id, actor.label, actor.memberId ?? null, body, now, now)
      .run();
    return noStoreJson({ post: { id, author: actor.label, memberId: actor.memberId, body, pinned: false, createdAt: now, updatedAt: now } }, { status: 201 });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    await getFamilyActor(request);
    const input = await parseBody(request);
    const id = requireId(input.id, "note");
    const body = typeof input.body === "undefined"
      ? undefined
      : requireFamilyText(input.body, "A family note", 600);
    const pinned = typeof input.pinned === "undefined" ? undefined : input.pinned;
    if (typeof pinned !== "undefined" && typeof pinned !== "boolean") {
      throw new Error("A pin choice must be on or off.");
    }
    if (typeof body === "undefined" && typeof pinned === "undefined") {
      throw new Error("Choose a note change to save.");
    }
    const database = await requireDatabase();
    const now = Date.now();
    const changed = await database
      .prepare(`UPDATE family_board_posts
                   SET body = COALESCE(?, body), pinned = COALESCE(?, pinned), updated_at = ?
                 WHERE id = ?`)
      .bind(body ?? null, typeof pinned === "boolean" ? (pinned ? 1 : 0) : null, now, id)
      .run();
    if ((changed.meta?.changes ?? 0) !== 1) return noStoreJson({ error: "That family note is no longer available." }, { status: 404 });
    const result = await database
      .prepare(`SELECT id, author_id, author_label, member_id, body, pinned, created_at, updated_at
                  FROM family_board_posts WHERE id = ?`)
      .bind(id)
      .first<BoardRow>();
    return noStoreJson({ post: result ? asPost(result) : null });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    assertSameOrigin(request);
    await getFamilyActor(request);
    const id = requireId((await parseBody(request)).id, "note");
    const database = await requireDatabase();
    const changed = await database.prepare("DELETE FROM family_board_posts WHERE id = ?").bind(id).run();
    if ((changed.meta?.changes ?? 0) !== 1) return noStoreJson({ error: "That family note is no longer available." }, { status: 404 });
    return noStoreJson({ id });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}
