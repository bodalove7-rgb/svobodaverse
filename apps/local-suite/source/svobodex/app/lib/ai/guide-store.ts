const OWNER_HASH_VERSION = "v1";
const OWNER_HASH_PATTERN = /^v1_[a-f0-9]{64}$/;
const DEFAULT_TEXT_LIMIT = 24_000;

declare const guideOwnerHashBrand: unique symbol;
declare const persistableGuideTextBrand: unique symbol;

export type GuideOwnerHash = string & {
  readonly [guideOwnerHashBrand]: "GuideOwnerHash";
};

export type PersistableGuideText = string & {
  readonly [persistableGuideTextBrand]: "PersistableGuideText";
};

export type GuideMode = "simple" | "deep";
export type GuideMessageRole = "user" | "assistant" | "tool";
export type GuideMemoryCategory =
  | "preference"
  | "interest"
  | "routine"
  | "project";
export type GuideMemoryStatus = "pending" | "accepted" | "dismissed";
export type GuideMemoryDecision = Exclude<GuideMemoryStatus, "pending">;

/**
 * The caller must classify content before persistence. Only ordinary,
 * non-sensitive family/app text is admitted to D1. The other values document
 * the exact categories that must stay transient.
 */
export type GuideContentClassification =
  | "general"
  | "medical"
  | "contact"
  | "exact-location"
  | "credential";

export type GuideConversation = {
  id: string;
  title: string;
  mode: GuideMode;
  createdAt: number;
  updatedAt: number;
  archivedAt: number | null;
};

export type GuideMessage = {
  id: string;
  conversationId: string;
  ordinal: number;
  role: GuideMessageRole;
  safeContent: string;
  createdAt: number;
};

export type GuideMemoryProposal = {
  id: string;
  conversationId: string | null;
  safeContent: string;
  category: GuideMemoryCategory;
  status: GuideMemoryStatus;
  proposedAt: number;
  reviewedAt: number | null;
};

export type GuideAcceptedMemory = {
  id: string;
  proposalId: string;
  safeContent: string;
  category: GuideMemoryCategory;
  createdAt: number;
  updatedAt: number;
  revokedAt: number | null;
};

export type GuideDailyUsage = {
  usageDate: string;
  requestCount: number;
  simpleRequestCount: number;
  deepRequestCount: number;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  toolCallCount: number;
  updatedAt: number;
};

type ConversationRow = {
  id: string;
  title: string;
  mode: GuideMode;
  created_at: number;
  updated_at: number;
  archived_at: number | null;
};

type MessageRow = {
  id: string;
  conversation_id: string;
  ordinal: number;
  role: GuideMessageRole;
  safe_content: string;
  created_at: number;
};

type MemoryProposalRow = {
  id: string;
  conversation_id: string | null;
  safe_content: string;
  category: GuideMemoryCategory;
  status: GuideMemoryStatus;
  proposed_at: number;
  reviewed_at: number | null;
};

type AcceptedMemoryRow = {
  id: string;
  proposal_id: string;
  safe_content: string;
  category: GuideMemoryCategory;
  created_at: number;
  updated_at: number;
  revoked_at: number | null;
};

type DailyUsageRow = {
  usage_date: string;
  request_count: number;
  simple_request_count: number;
  deep_request_count: number;
  input_tokens: number;
  cached_input_tokens: number;
  output_tokens: number;
  tool_call_count: number;
  updated_at: number;
};

export class GuidePersistencePolicyError extends Error {
  readonly code:
    | "sensitive_content_not_persisted"
    | "sensitive_pattern_detected"
    | "invalid_persisted_text";

  constructor(
    code: GuidePersistencePolicyError["code"],
    message: string,
  ) {
    super(message);
    this.name = "GuidePersistencePolicyError";
    this.code = code;
  }
}

const contactPatterns: RegExp[] = [
  // Email and common North American telephone formats.
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /(?:\+?1[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}\b/,
  /\b(?:phone|telephone|mobile|cell|email|e-mail|contact number)\b/i,
];

const exactLocationPatterns: RegExp[] = [
  // Street-address-shaped text and exact latitude/longitude pairs.
  /\b\d{1,6}\s+(?:[NSEW]\.?(?:\s+|$))?(?:[\p{L}\d.'-]+\s+){0,5}(?:avenue|ave|street|st|road|rd|drive|dr|lane|ln|boulevard|blvd|court|ct|way|place|pl)\b/iu,
  /[+-]?\d{1,2}\.\d{4,}\s*,\s*[+-]?\d{1,3}\.\d{4,}/,
  /\b(?:lat(?:itude)?|lng|lon(?:gitude)?)\s*[:=]\s*[+-]?\d{1,3}(?:\.\d{3,})/i,
  /\b(?:exact|home|street|mailing)\s+address\b/i,
];

const credentialPatterns: RegExp[] = [
  // Common API credential/bearer-token shapes. Values are never echoed.
  /\bsk-(?:proj-)?[A-Za-z0-9_-]{16,}\b/,
  /\bBearer\s+[A-Za-z0-9._~-]{16,}\b/i,
  /\bapi[_\s-]?key\s*[:=]\s*[^\s]{8,}/i,
  /\b(?:password|passcode|secret|access token|refresh token|login credential)\b/i,
];

const medicalPatterns: RegExp[] = [
  // Deliberately broad: false positives only make a conversation temporary.
  /\b(?:medical|health|doctor|physician|nurse|hospital|clinic|surgery|operation|diagnos(?:is|e|ed)|symptom|injur(?:y|ies|ed)|pain|medication|medicine|prescription|dosage|treatment|therapy|therapist|blood pressure|heart rate|allergy|infection|disease|cancer|diabetes|stroke|seizure|pregnan\w*|mental health|depress\w*|anxi\w*)\b/i,
  /\b(?:spine|spinal|vertebra\w*|lumbar|cervical|liver|kidney|brain|heart|lung|broken bone|wound|rash|fever|nausea)\b/i,
];

const obviousSensitivePatterns: RegExp[] = [
  ...contactPatterns,
  ...exactLocationPatterns,
  ...credentialPatterns,
  ...medicalPatterns,
];

/**
 * Conservative, deterministic storage classification. It is not a medical
 * diagnosis or a content-moderation decision; it only decides whether text is
 * eligible for the private conversation database.
 */
export function classifyGuideContent(text: string): GuideContentClassification {
  const normalized = text.normalize("NFKC");
  if (credentialPatterns.some((pattern) => pattern.test(normalized))) return "credential";
  if (contactPatterns.some((pattern) => pattern.test(normalized))) return "contact";
  if (exactLocationPatterns.some((pattern) => pattern.test(normalized))) return "exact-location";
  if (medicalPatterns.some((pattern) => pattern.test(normalized))) return "medical";
  return "general";
}

/**
 * Deterministically derives an owner scope without retaining the identity.
 * `secretSalt` must be an app secret (at least 32 characters), never a value
 * committed to source or stored alongside the hash.
 */
export async function deriveGuideOwnerHash(
  identity: string,
  secretSalt: string,
): Promise<GuideOwnerHash> {
  const normalizedIdentity = identity.trim().normalize("NFKC").toLowerCase();
  if (!normalizedIdentity) throw new Error("An authenticated owner identity is required");
  if (secretSalt.length < 32) {
    throw new Error("The owner hash salt must contain at least 32 characters");
  }

  const payload = new TextEncoder().encode(
    `${OWNER_HASH_VERSION}\0${secretSalt}\0${normalizedIdentity}`,
  );
  const digest = await crypto.subtle.digest("SHA-256", payload);
  const hex = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  return `${OWNER_HASH_VERSION}_${hex}` as GuideOwnerHash;
}

/**
 * Creates the only text type accepted by write operations. Route code must
 * classify personal medical/contact/location/credential material accurately;
 * obvious identifiers are rejected as a second, defense-in-depth check.
 */
export function preparePersistableGuideText(input: {
  text: string;
  classification: GuideContentClassification;
  maxLength?: number;
}): PersistableGuideText {
  if (input.classification !== "general") {
    throw new GuidePersistencePolicyError(
      "sensitive_content_not_persisted",
      "Sensitive Global Guide content must remain transient and was not saved.",
    );
  }

  const text = input.text.normalize("NFKC").replace(/\r\n?/g, "\n").trim();
  const maxLength = input.maxLength ?? DEFAULT_TEXT_LIMIT;
  if (!text || !Number.isSafeInteger(maxLength) || maxLength < 1 || text.length > maxLength) {
    throw new GuidePersistencePolicyError(
      "invalid_persisted_text",
      "Global Guide text is empty or exceeds its persistence limit.",
    );
  }

  if (obviousSensitivePatterns.some((pattern) => pattern.test(text))) {
    throw new GuidePersistencePolicyError(
      "sensitive_pattern_detected",
      "Potentially sensitive Global Guide content must remain transient and was not saved.",
    );
  }

  return text as PersistableGuideText;
}

export function utcUsageDate(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function requireOwnerHash(ownerHash: GuideOwnerHash) {
  if (!OWNER_HASH_PATTERN.test(ownerHash)) throw new Error("Invalid owner scope");
}

function requireId(id: string, field: string) {
  if (!id || id.length > 128 || !/^[A-Za-z0-9_-]+$/.test(id)) {
    throw new Error(`Invalid ${field}`);
  }
}

function requireNonnegativeInteger(value: number, field: string) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error(`Invalid ${field}`);
}

function requireUsageDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Invalid usage date");
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || utcUsageDate(parsed) !== value) {
    throw new Error("Invalid usage date");
  }
}

function boundedLimit(value: number | undefined, fallback: number, maximum: number) {
  const limit = value ?? fallback;
  if (!Number.isSafeInteger(limit) || limit < 1) throw new Error("Invalid result limit");
  return Math.min(limit, maximum);
}

function changedRows(result: { meta?: { changes?: number } }) {
  return result.meta?.changes ?? 0;
}

function mapConversation(row: ConversationRow): GuideConversation {
  return {
    id: row.id,
    title: row.title,
    mode: row.mode,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    archivedAt: row.archived_at,
  };
}

function mapMessage(row: MessageRow): GuideMessage {
  return {
    id: row.id,
    conversationId: row.conversation_id,
    ordinal: row.ordinal,
    role: row.role,
    safeContent: row.safe_content,
    createdAt: row.created_at,
  };
}

function mapMemoryProposal(row: MemoryProposalRow): GuideMemoryProposal {
  return {
    id: row.id,
    conversationId: row.conversation_id,
    safeContent: row.safe_content,
    category: row.category,
    status: row.status,
    proposedAt: row.proposed_at,
    reviewedAt: row.reviewed_at,
  };
}

function mapAcceptedMemory(row: AcceptedMemoryRow): GuideAcceptedMemory {
  return {
    id: row.id,
    proposalId: row.proposal_id,
    safeContent: row.safe_content,
    category: row.category,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    revokedAt: row.revoked_at,
  };
}

function mapDailyUsage(row: DailyUsageRow): GuideDailyUsage {
  return {
    usageDate: row.usage_date,
    requestCount: row.request_count,
    simpleRequestCount: row.simple_request_count,
    deepRequestCount: row.deep_request_count,
    inputTokens: row.input_tokens,
    cachedInputTokens: row.cached_input_tokens,
    outputTokens: row.output_tokens,
    toolCallCount: row.tool_call_count,
    updatedAt: row.updated_at,
  };
}

export function createGuideStore(database: D1Database) {
  return {
    async createConversation(
      ownerHash: GuideOwnerHash,
      input: {
        title: PersistableGuideText;
        mode: GuideMode;
        id?: string;
        now?: number;
      },
    ): Promise<GuideConversation> {
      requireOwnerHash(ownerHash);
      const id = input.id ?? crypto.randomUUID();
      requireId(id, "conversation id");
      const now = input.now ?? Date.now();
      requireNonnegativeInteger(now, "timestamp");

      await database
        .prepare(
          `INSERT INTO conversations
            (owner_hash, id, title, mode, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?)`,
        )
        .bind(ownerHash, id, input.title, input.mode, now, now)
        .run();

      return {
        id,
        title: input.title,
        mode: input.mode,
        createdAt: now,
        updatedAt: now,
        archivedAt: null,
      };
    },

    async listConversations(
      ownerHash: GuideOwnerHash,
      options: { includeArchived?: boolean; limit?: number } = {},
    ): Promise<GuideConversation[]> {
      requireOwnerHash(ownerHash);
      const limit = boundedLimit(options.limit, 30, 100);
      const archiveClause = options.includeArchived ? "" : "AND archived_at IS NULL";
      const result = await database
        .prepare(
          `SELECT id, title, mode, created_at, updated_at, archived_at
             FROM conversations
            WHERE owner_hash = ? ${archiveClause}
            ORDER BY updated_at DESC, id DESC
            LIMIT ?`,
        )
        .bind(ownerHash, limit)
        .all<ConversationRow>();
      return result.results.map(mapConversation);
    },

    async archiveConversation(
      ownerHash: GuideOwnerHash,
      conversationId: string,
      now = Date.now(),
    ): Promise<boolean> {
      requireOwnerHash(ownerHash);
      requireId(conversationId, "conversation id");
      requireNonnegativeInteger(now, "timestamp");
      const result = await database
        .prepare(
          `UPDATE conversations
              SET archived_at = ?, updated_at = ?
            WHERE owner_hash = ? AND id = ? AND archived_at IS NULL`,
        )
        .bind(now, now, ownerHash, conversationId)
        .run();
      return changedRows(result) === 1;
    },

    async deleteConversation(
      ownerHash: GuideOwnerHash,
      conversationId: string,
    ): Promise<boolean> {
      requireOwnerHash(ownerHash);
      requireId(conversationId, "conversation id");
      const [messagesResult, conversationResult] = await database.batch([
        database
          .prepare("DELETE FROM messages WHERE owner_hash = ? AND conversation_id = ?")
          .bind(ownerHash, conversationId),
        database
          .prepare("DELETE FROM conversations WHERE owner_hash = ? AND id = ?")
          .bind(ownerHash, conversationId),
      ]);
      return changedRows(conversationResult) === 1 || changedRows(messagesResult) > 0;
    },

    async appendMessage(
      ownerHash: GuideOwnerHash,
      input: {
        conversationId: string;
        ordinal: number;
        role: GuideMessageRole;
        safeContent: PersistableGuideText;
        id?: string;
        now?: number;
      },
    ): Promise<GuideMessage> {
      requireOwnerHash(ownerHash);
      requireId(input.conversationId, "conversation id");
      requireNonnegativeInteger(input.ordinal, "message ordinal");
      const id = input.id ?? crypto.randomUUID();
      requireId(id, "message id");
      const now = input.now ?? Date.now();
      requireNonnegativeInteger(now, "timestamp");

      const [insertResult] = await database.batch([
        database
          .prepare(
            `INSERT INTO messages
              (owner_hash, id, conversation_id, ordinal, role, safe_content, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            ownerHash,
            id,
            input.conversationId,
            input.ordinal,
            input.role,
            input.safeContent,
            now,
          ),
        database
          .prepare(
            `UPDATE conversations
                SET updated_at = ?
              WHERE owner_hash = ? AND id = ?`,
          )
          .bind(now, ownerHash, input.conversationId),
      ]);
      if (changedRows(insertResult) !== 1) throw new Error("Message was not saved");

      return {
        id,
        conversationId: input.conversationId,
        ordinal: input.ordinal,
        role: input.role,
        safeContent: input.safeContent,
        createdAt: now,
      };
    },

    async listMessages(
      ownerHash: GuideOwnerHash,
      conversationId: string,
      options: { limit?: number } = {},
    ): Promise<GuideMessage[]> {
      requireOwnerHash(ownerHash);
      requireId(conversationId, "conversation id");
      const limit = boundedLimit(options.limit, 100, 300);
      const result = await database
        .prepare(
          `SELECT id, conversation_id, ordinal, role, safe_content, created_at
             FROM messages
            WHERE owner_hash = ? AND conversation_id = ?
            ORDER BY ordinal ASC, id ASC
            LIMIT ?`,
        )
        .bind(ownerHash, conversationId, limit)
        .all<MessageRow>();
      return result.results.map(mapMessage);
    },

    async createMemoryProposal(
      ownerHash: GuideOwnerHash,
      input: {
        safeContent: PersistableGuideText;
        category: GuideMemoryCategory;
        conversationId?: string | null;
        id?: string;
        now?: number;
      },
    ): Promise<GuideMemoryProposal> {
      requireOwnerHash(ownerHash);
      const id = input.id ?? crypto.randomUUID();
      requireId(id, "memory proposal id");
      if (input.conversationId) requireId(input.conversationId, "conversation id");
      const now = input.now ?? Date.now();
      requireNonnegativeInteger(now, "timestamp");

      await database
        .prepare(
          `INSERT INTO memory_proposals
            (owner_hash, id, conversation_id, safe_content, category, status, proposed_at)
           VALUES (?, ?, ?, ?, ?, 'pending', ?)`,
        )
        .bind(
          ownerHash,
          id,
          input.conversationId ?? null,
          input.safeContent,
          input.category,
          now,
        )
        .run();

      return {
        id,
        conversationId: input.conversationId ?? null,
        safeContent: input.safeContent,
        category: input.category,
        status: "pending",
        proposedAt: now,
        reviewedAt: null,
      };
    },

    async listMemoryProposals(
      ownerHash: GuideOwnerHash,
      options: { status?: GuideMemoryStatus; limit?: number } = {},
    ): Promise<GuideMemoryProposal[]> {
      requireOwnerHash(ownerHash);
      const limit = boundedLimit(options.limit, 30, 100);
      const statement = options.status
        ? database
            .prepare(
              `SELECT id, conversation_id, safe_content, category, status, proposed_at, reviewed_at
                 FROM memory_proposals
                WHERE owner_hash = ? AND status = ?
                ORDER BY proposed_at DESC, id DESC
                LIMIT ?`,
            )
            .bind(ownerHash, options.status, limit)
        : database
            .prepare(
              `SELECT id, conversation_id, safe_content, category, status, proposed_at, reviewed_at
                 FROM memory_proposals
                WHERE owner_hash = ?
                ORDER BY proposed_at DESC, id DESC
                LIMIT ?`,
            )
            .bind(ownerHash, limit);
      const result = await statement.all<MemoryProposalRow>();
      return result.results.map(mapMemoryProposal);
    },

    async reviewMemoryProposal(
      ownerHash: GuideOwnerHash,
      proposalId: string,
      decision: GuideMemoryDecision,
      options: { acceptedMemoryId?: string; now?: number } = {},
    ): Promise<{ reviewed: boolean; acceptedMemoryId: string | null }> {
      requireOwnerHash(ownerHash);
      requireId(proposalId, "memory proposal id");
      const now = options.now ?? Date.now();
      requireNonnegativeInteger(now, "timestamp");

      if (decision === "dismissed") {
        const result = await database
          .prepare(
            `UPDATE memory_proposals
                SET status = 'dismissed', reviewed_at = ?
              WHERE owner_hash = ? AND id = ? AND status = 'pending'`,
          )
          .bind(now, ownerHash, proposalId)
          .run();
        return { reviewed: changedRows(result) === 1, acceptedMemoryId: null };
      }

      const acceptedMemoryId = options.acceptedMemoryId ?? crypto.randomUUID();
      requireId(acceptedMemoryId, "accepted memory id");
      const [insertResult, updateResult] = await database.batch([
        database
          .prepare(
            `INSERT INTO accepted_memories
              (owner_hash, id, proposal_id, safe_content, category, created_at, updated_at)
             SELECT owner_hash, ?, id, safe_content, category, ?, ?
               FROM memory_proposals
              WHERE owner_hash = ? AND id = ? AND status = 'pending'`,
          )
          .bind(acceptedMemoryId, now, now, ownerHash, proposalId),
        database
          .prepare(
            `UPDATE memory_proposals
                SET status = 'accepted', reviewed_at = ?
              WHERE owner_hash = ? AND id = ? AND status = 'pending'`,
          )
          .bind(now, ownerHash, proposalId),
      ]);
      const reviewed = changedRows(insertResult) === 1 && changedRows(updateResult) === 1;
      return {
        reviewed,
        acceptedMemoryId: reviewed ? acceptedMemoryId : null,
      };
    },

    async listAcceptedMemories(
      ownerHash: GuideOwnerHash,
      options: { includeRevoked?: boolean; limit?: number } = {},
    ): Promise<GuideAcceptedMemory[]> {
      requireOwnerHash(ownerHash);
      const limit = boundedLimit(options.limit, 50, 200);
      const revokedClause = options.includeRevoked ? "" : "AND revoked_at IS NULL";
      const result = await database
        .prepare(
          `SELECT id, proposal_id, safe_content, category, created_at, updated_at, revoked_at
             FROM accepted_memories
            WHERE owner_hash = ? ${revokedClause}
            ORDER BY updated_at DESC, id DESC
            LIMIT ?`,
        )
        .bind(ownerHash, limit)
        .all<AcceptedMemoryRow>();
      return result.results.map(mapAcceptedMemory);
    },

    async revokeAcceptedMemory(
      ownerHash: GuideOwnerHash,
      memoryId: string,
      now = Date.now(),
    ): Promise<boolean> {
      requireOwnerHash(ownerHash);
      requireId(memoryId, "accepted memory id");
      requireNonnegativeInteger(now, "timestamp");
      const result = await database
        .prepare(
          `UPDATE accepted_memories
              SET revoked_at = ?, updated_at = ?
            WHERE owner_hash = ? AND id = ? AND revoked_at IS NULL`,
        )
        .bind(now, now, ownerHash, memoryId)
        .run();
      return changedRows(result) === 1;
    },

    async recordDailyUsage(
      ownerHash: GuideOwnerHash,
      input: {
        mode: GuideMode;
        usageDate?: string;
        requestCount?: number;
        inputTokens?: number;
        cachedInputTokens?: number;
        outputTokens?: number;
        toolCallCount?: number;
        now?: number;
      },
    ): Promise<void> {
      requireOwnerHash(ownerHash);
      const usageDate = input.usageDate ?? utcUsageDate();
      requireUsageDate(usageDate);
      const requestCount = input.requestCount ?? 1;
      const inputTokens = input.inputTokens ?? 0;
      const cachedInputTokens = input.cachedInputTokens ?? 0;
      const outputTokens = input.outputTokens ?? 0;
      const toolCallCount = input.toolCallCount ?? 0;
      const now = input.now ?? Date.now();
      for (const [field, value] of Object.entries({
        requestCount,
        inputTokens,
        cachedInputTokens,
        outputTokens,
        toolCallCount,
        now,
      })) {
        requireNonnegativeInteger(value, field);
      }
      if (cachedInputTokens > inputTokens) {
        throw new Error("Cached input tokens cannot exceed input tokens");
      }
      const simpleRequestCount = input.mode === "simple" ? requestCount : 0;
      const deepRequestCount = input.mode === "deep" ? requestCount : 0;

      await database
        .prepare(
          `INSERT INTO daily_usage
            (owner_hash, usage_date, request_count, simple_request_count,
             deep_request_count, input_tokens, cached_input_tokens, output_tokens,
             tool_call_count, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(owner_hash, usage_date) DO UPDATE SET
             request_count = request_count + excluded.request_count,
             simple_request_count = simple_request_count + excluded.simple_request_count,
             deep_request_count = deep_request_count + excluded.deep_request_count,
             input_tokens = input_tokens + excluded.input_tokens,
             cached_input_tokens = cached_input_tokens + excluded.cached_input_tokens,
             output_tokens = output_tokens + excluded.output_tokens,
             tool_call_count = tool_call_count + excluded.tool_call_count,
             updated_at = excluded.updated_at`,
        )
        .bind(
          ownerHash,
          usageDate,
          requestCount,
          simpleRequestCount,
          deepRequestCount,
          inputTokens,
          cachedInputTokens,
          outputTokens,
          toolCallCount,
          now,
        )
        .run();
    },

    async getDailyUsage(
      ownerHash: GuideOwnerHash,
      usageDate = utcUsageDate(),
    ): Promise<GuideDailyUsage | null> {
      requireOwnerHash(ownerHash);
      requireUsageDate(usageDate);
      const row = await database
        .prepare(
          `SELECT usage_date, request_count, simple_request_count,
                  deep_request_count, input_tokens, cached_input_tokens,
                  output_tokens, tool_call_count, updated_at
             FROM daily_usage
            WHERE owner_hash = ? AND usage_date = ?`,
        )
        .bind(ownerHash, usageDate)
        .first<DailyUsageRow>();
      return row ? mapDailyUsage(row) : null;
    },
  };
}

export type GuideStore = ReturnType<typeof createGuideStore>;

export async function getGuideStore() {
  // Keep the Cloudflare-only virtual module behind the runtime boundary so
  // static pages and policy tests can load the built worker in ordinary Node.
  const { env } = await import("cloudflare:workers");
  if (!env.DB) {
    throw new Error(
      "Cloudflare D1 binding `DB` is unavailable for the Global Guide store.",
    );
  }
  return createGuideStore(env.DB);
}
