import { sql } from "drizzle-orm";
import {
  check,
  foreignKey,
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

const createdAt = () =>
  integer("created_at")
    .notNull()
    .default(sql`(unixepoch() * 1000)`);

const updatedAt = () =>
  integer("updated_at")
    .notNull()
    .default(sql`(unixepoch() * 1000)`);

export const guideConversations = sqliteTable(
  "conversations",
  {
    ownerHash: text("owner_hash").notNull(),
    id: text("id").notNull(),
    title: text("title").notNull(),
    mode: text("mode", { enum: ["simple", "deep"] }).notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    archivedAt: integer("archived_at"),
  },
  (table) => [
    primaryKey({ columns: [table.ownerHash, table.id] }),
    check(
      "conversations_owner_hash_format",
      sql`length(${table.ownerHash}) = 67 and ${table.ownerHash} glob 'v1_*'`,
    ),
    check("conversations_mode", sql`${table.mode} in ('simple', 'deep')`),
    index("conversations_owner_updated_idx").on(
      table.ownerHash,
      table.archivedAt,
      table.updatedAt,
    ),
  ],
);

export const guideMessages = sqliteTable(
  "messages",
  {
    ownerHash: text("owner_hash").notNull(),
    id: text("id").notNull(),
    conversationId: text("conversation_id").notNull(),
    ordinal: integer("ordinal").notNull(),
    role: text("role", {
      enum: ["user", "assistant", "tool"],
    }).notNull(),
    safeContent: text("safe_content").notNull(),
    createdAt: createdAt(),
  },
  (table) => [
    primaryKey({ columns: [table.ownerHash, table.id] }),
    foreignKey({
      name: "messages_conversation_owner_fk",
      columns: [table.ownerHash, table.conversationId],
      foreignColumns: [guideConversations.ownerHash, guideConversations.id],
    }).onDelete("cascade"),
    check(
      "messages_owner_hash_format",
      sql`length(${table.ownerHash}) = 67 and ${table.ownerHash} glob 'v1_*'`,
    ),
    check("messages_ordinal_nonnegative", sql`${table.ordinal} >= 0`),
    check(
      "messages_role",
      sql`${table.role} in ('user', 'assistant', 'tool')`,
    ),
    uniqueIndex("messages_owner_conversation_ordinal_uidx").on(
      table.ownerHash,
      table.conversationId,
      table.ordinal,
    ),
    index("messages_owner_conversation_created_idx").on(
      table.ownerHash,
      table.conversationId,
      table.createdAt,
    ),
  ],
);

export const guideMemoryProposals = sqliteTable(
  "memory_proposals",
  {
    ownerHash: text("owner_hash").notNull(),
    id: text("id").notNull(),
    conversationId: text("conversation_id"),
    safeContent: text("safe_content").notNull(),
    category: text("category", {
      enum: ["preference", "interest", "routine", "project"],
    }).notNull(),
    status: text("status", {
      enum: ["pending", "accepted", "dismissed"],
    })
      .notNull()
      .default("pending"),
    proposedAt: integer("proposed_at")
      .notNull()
      .default(sql`(unixepoch() * 1000)`),
    reviewedAt: integer("reviewed_at"),
  },
  (table) => [
    primaryKey({ columns: [table.ownerHash, table.id] }),
    foreignKey({
      name: "memory_proposals_conversation_owner_fk",
      columns: [table.ownerHash, table.conversationId],
      foreignColumns: [guideConversations.ownerHash, guideConversations.id],
    }).onDelete("cascade"),
    check(
      "memory_proposals_owner_hash_format",
      sql`length(${table.ownerHash}) = 67 and ${table.ownerHash} glob 'v1_*'`,
    ),
    check(
      "memory_proposals_category",
      sql`${table.category} in ('preference', 'interest', 'routine', 'project')`,
    ),
    check(
      "memory_proposals_status",
      sql`${table.status} in ('pending', 'accepted', 'dismissed')`,
    ),
    index("memory_proposals_owner_status_idx").on(
      table.ownerHash,
      table.status,
      table.proposedAt,
    ),
  ],
);

export const guideAcceptedMemories = sqliteTable(
  "accepted_memories",
  {
    ownerHash: text("owner_hash").notNull(),
    id: text("id").notNull(),
    proposalId: text("proposal_id").notNull(),
    safeContent: text("safe_content").notNull(),
    category: text("category", {
      enum: ["preference", "interest", "routine", "project"],
    }).notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    revokedAt: integer("revoked_at"),
  },
  (table) => [
    primaryKey({ columns: [table.ownerHash, table.id] }),
    foreignKey({
      name: "accepted_memories_proposal_owner_fk",
      columns: [table.ownerHash, table.proposalId],
      foreignColumns: [guideMemoryProposals.ownerHash, guideMemoryProposals.id],
    }).onDelete("cascade"),
    check(
      "accepted_memories_owner_hash_format",
      sql`length(${table.ownerHash}) = 67 and ${table.ownerHash} glob 'v1_*'`,
    ),
    check(
      "accepted_memories_category",
      sql`${table.category} in ('preference', 'interest', 'routine', 'project')`,
    ),
    uniqueIndex("accepted_memories_owner_proposal_uidx").on(
      table.ownerHash,
      table.proposalId,
    ),
    index("accepted_memories_owner_active_idx").on(
      table.ownerHash,
      table.revokedAt,
      table.updatedAt,
    ),
  ],
);

export const guideDailyUsage = sqliteTable(
  "daily_usage",
  {
    ownerHash: text("owner_hash").notNull(),
    usageDate: text("usage_date").notNull(),
    requestCount: integer("request_count").notNull().default(0),
    simpleRequestCount: integer("simple_request_count").notNull().default(0),
    deepRequestCount: integer("deep_request_count").notNull().default(0),
    inputTokens: integer("input_tokens").notNull().default(0),
    cachedInputTokens: integer("cached_input_tokens").notNull().default(0),
    outputTokens: integer("output_tokens").notNull().default(0),
    toolCallCount: integer("tool_call_count").notNull().default(0),
    updatedAt: updatedAt(),
  },
  (table) => [
    primaryKey({ columns: [table.ownerHash, table.usageDate] }),
    check(
      "daily_usage_owner_hash_format",
      sql`length(${table.ownerHash}) = 67 and ${table.ownerHash} glob 'v1_*'`,
    ),
    check(
      "daily_usage_date_format",
      sql`length(${table.usageDate}) = 10 and ${table.usageDate} glob '????-??-??'`,
    ),
    check(
      "daily_usage_nonnegative",
      sql`${table.requestCount} >= 0 and ${table.simpleRequestCount} >= 0 and ${table.deepRequestCount} >= 0 and ${table.inputTokens} >= 0 and ${table.cachedInputTokens} >= 0 and ${table.outputTokens} >= 0 and ${table.toolCallCount} >= 0`,
    ),
    index("daily_usage_date_idx").on(table.usageDate),
  ],
);

/**
 * The shared, non-sensitive family core. These tables intentionally hold only
 * ordinary planning and profile text; photos, medical notes, exact addresses,
 * and credentials belong to later, separately governed features.
 */
export const familyBoardPosts = sqliteTable(
  "family_board_posts",
  {
    id: text("id").primaryKey(),
    authorId: text("author_id").notNull(),
    authorLabel: text("author_label").notNull(),
    memberId: text("member_id"),
    body: text("body").notNull(),
    pinned: integer("pinned", { mode: "boolean" }).notNull().default(false),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    check("family_board_posts_body_length", sql`length(${table.body}) between 1 and 600`),
    index("family_board_posts_pinned_updated_idx").on(table.pinned, table.updatedAt),
  ],
);

export const familyPlans = sqliteTable(
  "family_plans",
  {
    id: text("id").primaryKey(),
    createdBy: text("created_by").notNull(),
    createdByLabel: text("created_by_label").notNull(),
    memberId: text("member_id"),
    title: text("title").notNull(),
    whenText: text("when_text").notNull(),
    confirmed: integer("confirmed", { mode: "boolean" }).notNull().default(false),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    check("family_plans_title_length", sql`length(${table.title}) between 1 and 100`),
    check("family_plans_when_length", sql`length(${table.whenText}) between 1 and 100`),
    index("family_plans_confirmed_updated_idx").on(table.confirmed, table.updatedAt),
  ],
);

export const familyProfiles = sqliteTable(
  "family_profiles",
  {
    memberId: text("member_id", {
      enum: ["boda", "mom", "brother", "uncle"],
    }).primaryKey(),
    bio: text("bio").notNull(),
    updatedBy: text("updated_by").notNull(),
    updatedByLabel: text("updated_by_label").notNull(),
    updatedAt: updatedAt(),
  },
  (table) => [
    check("family_profiles_member", sql`${table.memberId} in ('boda', 'mom', 'brother', 'uncle')`),
    check("family_profiles_bio_length", sql`length(${table.bio}) between 1 and 500`),
  ],
);

/**
 * The three concise starter cards shown in each of the twelve hearth panels.
 * A row is only written when the family changes or hides a starter card, so
 * the original guided defaults remain available until someone deliberately
 * customizes them.
 */
export const familyHearthCards = sqliteTable(
  "family_hearth_cards",
  {
    hearthNumber: text("hearth_number").notNull(),
    cardIndex: integer("card_index").notNull(),
    eyebrow: text("eyebrow"),
    title: text("title"),
    detail: text("detail"),
    hidden: integer("hidden", { mode: "boolean" }).notNull().default(false),
    updatedBy: text("updated_by").notNull(),
    updatedByLabel: text("updated_by_label").notNull(),
    updatedAt: updatedAt(),
  },
  (table) => [
    primaryKey({ columns: [table.hearthNumber, table.cardIndex] }),
    check("family_hearth_cards_number", sql`${table.hearthNumber} glob '[0-1][0-9]'`),
    check("family_hearth_cards_index", sql`${table.cardIndex} between 0 and 2`),
    index("family_hearth_cards_updated_idx").on(table.hearthNumber, table.updatedAt),
  ],
);

export const familyEntries = sqliteTable("family_entries", {
 id: text("id").primaryKey(), hearth: text("hearth").notNull(), kind: text("kind").notNull(),
 memberId: text("member_id"), authorId:text("author_id").notNull(), authorLabel:text("author_label").notNull(),
 title:text("title").notNull(), body:text("body").notNull(), payload:text("payload").notNull().default('{}'),
 createdAt:createdAt(), updatedAt:updatedAt(), deletedAt:integer("deleted_at")
},t=>[index("family_entries_hearth_updated").on(t.hearth,t.updatedAt)]);
export const familyCalendarNotes=sqliteTable("family_calendar_notes",{
 id:text("id").primaryKey(), day:text("day").notNull(), memberId:text("member_id"),
 authorId:text("author_id").notNull(),authorLabel:text("author_label").notNull(),body:text("body").notNull(),
 createdAt:createdAt(),updatedAt:updatedAt(),deletedAt:integer("deleted_at")
},t=>[index("family_calendar_day").on(t.day)]);
export const familyMedia=sqliteTable("family_media",{
 id:text("id").primaryKey(),memberId:text("member_id").notNull(),authorId:text("author_id").notNull(),authorLabel:text("author_label").notNull(),
 caption:text("caption").notNull(),mime:text("mime").notNull(),bytes:integer("bytes").notNull(),objectKey:text("object_key").notNull(),
 createdAt:createdAt(),deletedAt:integer("deleted_at")
},t=>[index("family_media_member_created").on(t.memberId,t.createdAt)]);
