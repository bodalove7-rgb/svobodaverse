import { studioToolEnabled } from "@/app/lib/ai/guide-controls";
import OpenAI from "openai";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { isFamilyEmailAllowed } from "@/app/lib/family-core";
import {
  buildGuideContext,
  DOCUMENT_STUDIO_TOOL,
  GLOBAL_GUIDE_INSTRUCTIONS,
  GLOBE_PROPOSAL_TOOL,
  IMAGE_STUDIO_TOOL,
  MEMORY_PROPOSAL_TOOL,
  parseGuideProposal,
  parseGuideRequest,
  parseMemoryProposal,
  parseStudioProposal,
} from "@/app/lib/ai/global-guide";
import {
  classifyGuideContent,
  getGuideStore,
  GuidePersistencePolicyError,
  preparePersistableGuideText,
  type GuideContentClassification,
  type GuideMessage,
  type GuideOwnerHash,
  type GuideStore,
} from "@/app/lib/ai/guide-store";
import { resolveActiveGuideModel, resolveGuideProvider } from "@/app/lib/ai/model-registry";
import {
  createOwnerHash,
  createProviderSafetyIdentifier,
  getSafetySalt,
} from "@/app/lib/ai/safety-id";
import type { GuideCitation, GuideSseEvent } from "@/app/lib/ai/types";

export const runtime = "edge";

const encoder = new TextEncoder();
const noStoreHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "Content-Type": "text/event-stream; charset=utf-8",
  Connection: "keep-alive",
  "X-Accel-Buffering": "no",
} as const;
const activeRequests = new Map<string, number>();

type ParsedGuideRequest = NonNullable<ReturnType<typeof parseGuideRequest>>;
type PersistenceContext = {
  store: GuideStore;
  ownerHash: GuideOwnerHash;
  conversationId: string;
  nextOrdinal: number;
};
type UsageContext = Pick<PersistenceContext, "store" | "ownerHash">;

function encodeEvent(event: GuideSseEvent) {
  return encoder.encode(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
}

function getCitation(annotation: unknown): GuideCitation | null {
  if (!annotation || typeof annotation !== "object") return null;
  const candidate = annotation as Record<string, unknown>;
  const url = typeof candidate.url === "string" ? candidate.url : "";
  if (!url.startsWith("https://") && !url.startsWith("http://")) return null;
  return {
    url,
    title: typeof candidate.title === "string" && candidate.title.trim()
      ? candidate.title.trim().slice(0, 180)
      : new URL(url).hostname,
  };
}

function requestUserEmail(authenticatedEmail: string | null) {
  if (authenticatedEmail) return authenticatedEmail;
  return process.env.NODE_ENV !== "production"
    ? "local-preview@svobodex.invalid"
    : null;
}

function release(ownerHash: string) {
  const remaining = Math.max(0, (activeRequests.get(ownerHash) ?? 1) - 1);
  if (remaining === 0) activeRequests.delete(ownerHash);
  else activeRequests.set(ownerHash, remaining);
}

function publicGuideError(error: unknown) {
  if (!(error instanceof OpenAI.APIError)) {
    return "The Guide connection was interrupted. Please try again.";
  }
  const code = String(error.code ?? "");
  if (error.status === 400) {
    // A request-level compatibility error does not consume a completed model
    // response. Keep the actual provider message private, but expose a small
    // stable code so the pilot can be repaired without guessing.
    const diagnostic = code.replace(/[^a-z0-9_-]/gi, "").slice(0, 64) || "invalid_request";
    return `The Guide request needs one compatibility adjustment (${diagnostic}).`;
  }
  if (code === "billing_not_active" || code === "insufficient_quota") {
    return "The Global Guide is waiting for the pilot owner's API billing to be activated.";
  }
  if (error.status === 429) {
    return "The Guide is busy or at its current usage limit. Please wait and try again.";
  }
  if (error.status === 401) {
    return "The Global Guide connection needs the pilot owner to review its API key.";
  }
  if (error.status === 403 || code === "model_not_found") {
    return "The selected Guide model is not available to this pilot project yet.";
  }
  return "The Guide connection could not complete this response.";
}

function publicResponseFailure(code: string | null | undefined) {
  if (code === "rate_limit_exceeded") {
    return "The Guide is busy or at its current usage limit. Please wait and try again.";
  }
  if (code === "invalid_prompt") {
    return "The Guide request needs one compatibility adjustment (invalid_prompt).";
  }
  return "The Guide model could not complete this response. Please try again.";
}

/**
 * A deliberately narrow, development-only acceptance seam. It never creates
 * an OpenAI client and is disabled unless both the local runtime flag and the
 * exact request header are present. This lets us exercise the Guide drawer's
 * proposal/review contract without creating a billable provider request.
 */
function acceptsMockGuide(request: Request) {
  const hostname = new URL(request.url).hostname;
  return (hostname === "localhost" || hostname === "127.0.0.1")
    && request.headers.get("x-svobodex-guide-mock") === "acceptance";
}

function mockGuideResponse(input: ParsedGuideRequest) {
  const proposal = input.message.toLowerCase().includes("ground")
    ? {
        id: "mock-ground-map-proposal",
        action: "set_globe_mode" as const,
        target: "ground" as const,
        explanation: "Preview the detailed Ground Map. Nothing changes until you press Apply.",
      }
    : {
        id: "mock-family-sky-proposal",
        action: "open_family_sky" as const,
        target: "sky" as const,
        explanation: "Preview the Family Sky. Nothing changes until you press Apply.",
      };
  const events: GuideSseEvent[] = [
    {
      type: "meta",
      modelLabel: "Terra Medium (simulated)",
      modelId: "mock-no-provider",
      webSearch: false,
      persistence: "temporary",
    },
    {
      type: "text",
      delta: "This is a local acceptance response. I prepared a visible action preview; review it before applying.",
    },
    { type: "proposal", proposal },
    { type: "usage", inputTokens: 0, outputTokens: 0 },
    { type: "done" },
  ];

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const event of events) controller.enqueue(encodeEvent(event));
      controller.close();
    },
  });
  return new Response(stream, { headers: noStoreHeaders });
}

/**
 * Conversation text is saved for the family pilot by default. Sensitive or
 * identifier-shaped content is deliberately kept transient instead.
 */
async function preparePersistence(
  ownerHash: GuideOwnerHash,
  input: ParsedGuideRequest,
  classification: GuideContentClassification,
): Promise<{
  context: PersistenceContext | null;
  usage: UsageContext | null;
  history: GuideMessage[];
  dailyRequests: number | null;
}> {
  let store: GuideStore;
  try {
    store = await getGuideStore();
  } catch {
    return { context: null, usage: null, history: [], dailyRequests: null };
  }

  let dailyRequestCount: number | null = null;
  try {
    const dailyUsage = await store.getDailyUsage(ownerHash);
    dailyRequestCount = dailyUsage?.requestCount ?? 0;
    if (dailyRequestCount >= 20) {
      return {
        context: null,
        usage: { store, ownerHash },
        history: [],
        dailyRequests: dailyRequestCount,
      };
    }

    const safeUserText = preparePersistableGuideText({
      text: input.message,
      classification,
      maxLength: 4_000,
    });
    const conversations = await store.listConversations(ownerHash, {
      includeArchived: false,
      limit: 100,
    });
    if (!conversations.some((conversation) => conversation.id === input.conversationId)) {
      const title = preparePersistableGuideText({
        text: input.message.slice(0, 96),
        classification: "general",
        maxLength: 96,
      });
      await store.createConversation(ownerHash, {
        id: input.conversationId,
        title,
        mode: input.mode,
      });
    }

    const messages = await store.listMessages(ownerHash, input.conversationId, {
      limit: 120,
    });
    const nextOrdinal = messages.length
      ? Math.max(...messages.map((message) => message.ordinal)) + 1
      : 0;
    await store.appendMessage(ownerHash, {
      conversationId: input.conversationId,
      ordinal: nextOrdinal,
      role: "user",
      safeContent: safeUserText,
    });

    return {
      context: {
        store,
        ownerHash,
        conversationId: input.conversationId,
        nextOrdinal: nextOrdinal + 1,
      },
      usage: { store, ownerHash },
      history: messages.slice(-12),
      dailyRequests: dailyRequestCount,
    };
  } catch (error) {
    // Sensitive or identifier-shaped text remains transient. A missing local
    // migration also degrades to transient history instead of blocking chat.
    if (error instanceof GuidePersistencePolicyError) {
      return { context: null, usage: { store, ownerHash }, history: [], dailyRequests: dailyRequestCount };
    }
    return { context: null, usage: { store, ownerHash }, history: [], dailyRequests: dailyRequestCount };
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json(
      { error: "Cross-origin requests are not allowed." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "The request body is not valid JSON." },
      { status: 400 },
    );
  }
  const input = parseGuideRequest(body);
  if (!input) {
    return Response.json(
      { error: "The Guide request is incomplete or too large." },
      { status: 400 },
    );
  }

  const classification = classifyGuideContent(input.message);
  if (input.webSearch && classification !== "general") {
    return Response.json(
      { error: "Public web search is off for sensitive requests. Turn Web search off and ask again." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (acceptsMockGuide(request)) return mockGuideResponse(input);

  if (input.engine === "off") {
    return Response.json(
      { error: "The Global Guide is off for this session. Turn on Terra online or Boda Local Qwen to ask a question." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
  if (input.engine === "qwen") {
    return Response.json(
      { error: "Boda Local Qwen is not connected to the private family network yet. Terra online remains available." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const provider = resolveGuideProvider();
  if (provider.key === "ollama_local") {
    return Response.json(
      {
        error: "Boda Local Qwen is staged and needs the private local connection to be enabled. Terra remains available.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "The Global Guide connection is not configured yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const authenticated = await getChatGPTUser();
  const email = requestUserEmail(authenticated?.email ?? null);
  if (!email) {
    return Response.json(
      { error: "Sign in to use the Global Guide." },
      { status: 401 },
    );
  }
  if (!isFamilyEmailAllowed(email)) {
    return Response.json(
      { error: "This SvobodeX family pilot is not enabled for this ChatGPT account." },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  let ownerHash: GuideOwnerHash;
  try {
    ownerHash = await createOwnerHash(email, getSafetySalt());
  } catch {
    return Response.json(
      { error: "The private safety identifier is not configured." },
      { status: 503 },
    );
  }

  if ((activeRequests.get(ownerHash) ?? 0) >= 1) {
    return Response.json(
      { error: "One Guide response is already running for this family member." },
      { status: 429, headers: { "Retry-After": "5" } },
    );
  }
  activeRequests.set(ownerHash, 1);

  const persistence = await preparePersistence(ownerHash, input, classification);
  if (persistence.dailyRequests !== null && persistence.dailyRequests >= 20) {
    release(ownerHash);
    return Response.json(
      { error: "The daily Global Guide pilot limit has been reached. It resets tomorrow." },
      { status: 429, headers: { "Retry-After": "3600" } },
    );
  }

  const model = resolveActiveGuideModel();
  const client = new OpenAI({ apiKey });
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let released = false;
      const close = () => {
        if (!released) {
          released = true;
          release(ownerHash);
        }
        try { controller.close(); } catch { /* client disconnected */ }
      };
      const send = (event: GuideSseEvent) => {
        try { controller.enqueue(encodeEvent(event)); } catch { /* client disconnected */ }
      };

      send({
        type: "meta",
        modelLabel: model.label,
        modelId: model.id,
        webSearch: input.webSearch,
        persistence: persistence.context ? "durable" : "temporary",
      });

      const durableHistory = persistence.history.map((message) => ({
        role: message.role === "assistant" ? "assistant" as const : "user" as const,
        content: message.safeContent,
      }));
      const requestHistory = persistence.context ? durableHistory : input.history;
      let assistantText = "";
      let toolCallCount = 0;

      try {
        const responseStream = await client.responses.create({
          model: model.id,
          instructions: `${GLOBAL_GUIDE_INSTRUCTIONS}\n\n${buildGuideContext(input.context, input.mode)}`,
          input: [
            ...requestHistory.map((message) => ({
              role: message.role,
              content: message.content,
            })),
            { role: "user" as const, content: input.message },
          ],
          tools: [
            GLOBE_PROPOSAL_TOOL,
            ...(studioToolEnabled("prepare_document_draft", input.reviewCards) ? [DOCUMENT_STUDIO_TOOL] : []),
            ...(studioToolEnabled("prepare_image_prompt", input.reviewCards) ? [IMAGE_STUDIO_TOOL] : []),
            MEMORY_PROPOSAL_TOOL,
            ...(input.webSearch
              ? [{
                  type: "web_search" as const,
                  search_context_size: input.mode === "deep"
                    ? "medium" as const
                    : "low" as const,
                }]
              : []),
          ],
          reasoning: { effort: input.mode === "deep" ? "medium" : "low" },
          max_output_tokens: input.mode === "deep" ? 1_200 : 450,
          safety_identifier: createProviderSafetyIdentifier(ownerHash),
          prompt_cache_key: `svobodex-guide-${input.mode}`,
          store: false,
          stream: true,
        });

        for await (const event of responseStream) {
          if (event.type === "response.output_text.delta") {
            assistantText += event.delta;
            send({ type: "text", delta: event.delta });
          } else if (event.type === "response.output_text.annotation.added") {
            const citation = getCitation(event.annotation);
            if (citation) send({ type: "citation", citation });
          } else if (event.type === "response.output_item.done") {
            const item = event.item;
            if (item.type === "function_call" && item.name === "propose_globe_action") {
              toolCallCount += 1;
              const proposal = parseGuideProposal(item.arguments);
              if (proposal) send({ type: "proposal", proposal });
            }
            if (item.type === "function_call" && (item.name === "prepare_document_draft" || item.name === "prepare_image_prompt")) {
              const proposal = parseStudioProposal(item.name, item.arguments);
              if (proposal && studioToolEnabled(item.name, input.reviewCards)) send({ type: "studio_proposal", proposal });
            }
            if (item.type === "function_call" && item.name === "propose_memory" && persistence.context) {
              const proposal = parseMemoryProposal(item.arguments);
              if (proposal) {
                try {
                  const safeContent = preparePersistableGuideText({ text: proposal.safeContent, classification: "general", maxLength: 280 });
                  await persistence.context.store.createMemoryProposal(persistence.context.ownerHash, {
                    safeContent,
                    category: proposal.category,
                    conversationId: persistence.context.conversationId,
                  });
                  send({ type: "memory_proposal", proposal });
                } catch {
                  // A proposed memory is optional; a storage-policy refusal keeps it transient.
                }
              }
            }
          } else if (event.type === "response.completed") {
            const usage = event.response.usage;
            if (usage) {
              if (persistence.context) {
                try {
                  if (assistantText.trim()) {
                    const safeAssistantText = preparePersistableGuideText({
                      text: assistantText,
                      classification: classifyGuideContent(assistantText),
                      maxLength: 24_000,
                    });
                    await persistence.context.store.appendMessage(
                      persistence.context.ownerHash,
                      {
                        conversationId: persistence.context.conversationId,
                        ordinal: persistence.context.nextOrdinal,
                        role: "assistant",
                        safeContent: safeAssistantText,
                      },
                    );
                  }
                } catch {
                  // Persistence failure never changes the live answer.
                }
              }
              if (persistence.usage) {
                try {
                  await persistence.usage.store.recordDailyUsage(
                    persistence.usage.ownerHash,
                    {
                      mode: input.mode,
                      inputTokens: usage.input_tokens,
                      cachedInputTokens: usage.input_tokens_details?.cached_tokens ?? 0,
                      outputTokens: usage.output_tokens,
                      toolCallCount,
                    },
                  );
                } catch {
                  // Usage accounting degrades gracefully if D1 is unavailable.
                }
              }
              send({
                type: "usage",
                inputTokens: usage.input_tokens,
                outputTokens: usage.output_tokens,
              });
            }
          } else if (event.type === "response.failed") {
            send({ type: "error", message: publicResponseFailure(event.response.error?.code) });
            return;
          }
        }
        send({ type: "done" });
      } catch (error) {
        send({ type: "error", message: publicGuideError(error) });
      } finally {
        close();
      }
    },
    cancel() {
      release(ownerHash);
    },
  });

  return new Response(stream, { headers: noStoreHeaders });
}
