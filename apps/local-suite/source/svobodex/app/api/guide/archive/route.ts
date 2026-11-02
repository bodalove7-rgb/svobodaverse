import { getChatGPTUser } from "@/app/chatgpt-auth";
import { assertSameOrigin, isFamilyEmailAllowed, noStoreJson } from "@/app/lib/family-core";
import { getGuideStore, type GuideMemoryDecision } from "@/app/lib/ai/guide-store";
import { createOwnerHash, getSafetySalt } from "@/app/lib/ai/safety-id";

export const runtime = "edge";

async function owner() {
  const user = await getChatGPTUser();
  if (!user || !isFamilyEmailAllowed(user.email)) throw new Error("SIGN_IN_REQUIRED");
  return createOwnerHash(user.email, getSafetySalt());
}

function responseError(error: unknown) {
  if (error instanceof Error && error.message === "SIGN_IN_REQUIRED") {
    return noStoreJson({ error: "Sign in with an approved family account to view this archive." }, { status: 401 });
  }
  return noStoreJson({ error: "The Guide Archive is temporarily unavailable." }, { status: 503 });
}

export async function GET(request: Request) {
  try {
    const ownerHash = await owner();
    const store = await getGuideStore();
    const url = new URL(request.url);
    const conversationId = url.searchParams.get("conversationId");
    if (conversationId) {
      const messages = await store.listMessages(ownerHash, conversationId, { limit: 120 });
      return noStoreJson({ messages });
    }
    const [conversations, pendingMemories, acceptedMemories] = await Promise.all([
      store.listConversations(ownerHash, { limit: 100 }),
      store.listMemoryProposals(ownerHash, { status: "pending", limit: 50 }),
      store.listAcceptedMemories(ownerHash, { limit: 100 }),
    ]);
    return noStoreJson({ conversations, pendingMemories, acceptedMemories });
  } catch (error) { return responseError(error); }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const ownerHash = await owner();
    const store = await getGuideStore();
    const input = await request.json() as { action?: string; id?: string; decision?: GuideMemoryDecision };
    if (typeof input.id !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(input.id)) {
      return noStoreJson({ error: "A valid archive item is required." }, { status: 400 });
    }
    if (input.action === "archive") return noStoreJson({ changed: await store.archiveConversation(ownerHash, input.id) });
    if (input.action === "delete") return noStoreJson({ changed: await store.deleteConversation(ownerHash, input.id) });
    if (input.action === "review" && (input.decision === "accepted" || input.decision === "dismissed")) {
      return noStoreJson(await store.reviewMemoryProposal(ownerHash, input.id, input.decision));
    }
    if (input.action === "revoke") return noStoreJson({ changed: await store.revokeAcceptedMemory(ownerHash, input.id) });
    return noStoreJson({ error: "That archive action is not available." }, { status: 400 });
  } catch (error) { return responseError(error); }
}
