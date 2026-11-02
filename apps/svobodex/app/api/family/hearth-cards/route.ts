import {
  assertSameOrigin,
  FamilyCoreError,
  familyCoreErrorResponse,
  getFamilyActor,
  getOptionalFamilyActor,
  noStoreJson,
  parseBody,
  requireDatabase,
  requireFamilyText,
} from "@/app/lib/family-core";

export const runtime = "edge";

type CardRow = {
  hearth_number: string;
  card_index: number;
  eyebrow: string | null;
  title: string | null;
  detail: string | null;
  hidden: number;
  updated_at: number;
 updated_by_label:string;
};

function requireHearthNumber(value: unknown) {
  if (typeof value !== "string" || !/^0[1-9]$|^1[0-2]$/.test(value)) {
    throw new FamilyCoreError(400, "Please choose one of the twelve family hearths.");
  }
  return value;
}

function requireCardIndex(value: unknown) {
  if (!Number.isInteger(value) || (value as number) < 0 || (value as number) > 2) {
    throw new FamilyCoreError(400, "Please choose a valid hearth card.");
  }
  return value as number;
}

function asCard(row: CardRow) {
  return {
    hearthNumber: row.hearth_number,
    cardIndex: row.card_index,
    eyebrow: row.eyebrow,
    title: row.title,
    detail: row.detail,
    hidden: Boolean(row.hidden),
    updatedAt: row.updated_at,updatedBy:row.updated_by_label,
  };
}

export async function GET(request: Request) {
  try {
    const hearthNumber = requireHearthNumber(new URL(request.url).searchParams.get("hearth"));
    const database = await requireDatabase();
    const result = await database
      .prepare(`SELECT hearth_number, card_index, eyebrow, title, detail, hidden, updated_at, updated_by_label
                  FROM family_hearth_cards
                 WHERE hearth_number = ?
                 ORDER BY card_index ASC`)
      .bind(hearthNumber)
      .all<CardRow>();
    const actor = await getOptionalFamilyActor(request);
    return noStoreJson({
      cards: result.results.map(asCard),
      viewer: actor ? { label: actor.label, role: actor.role, memberId: actor.memberId } : null,
    });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    const actor = await getFamilyActor(request);
    const input = await parseBody(request);
    const hearthNumber = requireHearthNumber(input.hearthNumber);
    const cardIndex = requireCardIndex(input.cardIndex);
    const eyebrow = requireFamilyText(input.eyebrow, "Card label", 48);
    const title = requireFamilyText(input.title, "Card title", 120);
    const detail = requireFamilyText(input.detail, "Card detail", 180);
    const now = Date.now();
    const database = await requireDatabase();
    await database
      .prepare(`INSERT INTO family_hearth_cards
                  (hearth_number, card_index, eyebrow, title, detail, hidden, updated_by, updated_by_label, updated_at)
                VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)
                ON CONFLICT(hearth_number, card_index) DO UPDATE SET
                  eyebrow = excluded.eyebrow, title = excluded.title, detail = excluded.detail,
                  hidden = 0, updated_by = excluded.updated_by,
                  updated_by_label = excluded.updated_by_label, updated_at = excluded.updated_at`)
      .bind(hearthNumber, cardIndex, eyebrow, title, detail, actor.id, actor.label, now)
      .run();
    return noStoreJson({ card: { hearthNumber, cardIndex, eyebrow, title, detail, hidden: false, updatedAt: now } });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    assertSameOrigin(request);
    const actor = await getFamilyActor(request);
    const input = await parseBody(request);
    const hearthNumber = requireHearthNumber(input.hearthNumber);
    const cardIndex = requireCardIndex(input.cardIndex);
    const now = Date.now();
    const database = await requireDatabase();
    await database
      .prepare(`INSERT INTO family_hearth_cards
                  (hearth_number, card_index, eyebrow, title, detail, hidden, updated_by, updated_by_label, updated_at)
                VALUES (?, ?, NULL, NULL, NULL, 1, ?, ?, ?)
                ON CONFLICT(hearth_number, card_index) DO UPDATE SET
                  hidden = 1, updated_by = excluded.updated_by,
                  updated_by_label = excluded.updated_by_label, updated_at = excluded.updated_at`)
      .bind(hearthNumber, cardIndex, actor.id, actor.label, now)
      .run();
    return noStoreJson({ hearthNumber, cardIndex, hidden: true, updatedAt: now });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}

export async function PUT(request: Request) {
  try {
    assertSameOrigin(request);
    await getFamilyActor(request);
    const input = await parseBody(request);
    const hearthNumber = requireHearthNumber(input.hearthNumber);
    const cardIndex = requireCardIndex(input.cardIndex);
    const database = await requireDatabase();
    await database
      .prepare("DELETE FROM family_hearth_cards WHERE hearth_number = ? AND card_index = ?")
      .bind(hearthNumber, cardIndex)
      .run();
    return noStoreJson({ hearthNumber, cardIndex, restored: true });
  } catch (error) {
    return familyCoreErrorResponse(error);
  }
}
