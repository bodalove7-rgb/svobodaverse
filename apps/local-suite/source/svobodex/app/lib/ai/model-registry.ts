export type GuideModelKey = "terra" | "luna" | "sol";

/**
 * The Guide's identity is deliberately separate from the company or runtime
 * that supplies a model. That keeps family conversations, proposals, and
 * privacy boundaries stable if the default engine changes later.
 */
export type GuideProviderKey = "openai" | "ollama_local";

export type GuideProviderDefinition = {
  key: GuideProviderKey;
  label: string;
  state: "active" | "staged";
  availability: "hosted" | "private-local-gateway";
  role: string;
  approval: string;
};

export type GuideModelDefinition = {
  key: GuideModelKey;
  id: string;
  label: string;
  state: "active" | "inactive";
  role: string;
  approval: string;
};

/**
 * One Global Guide identity, several reviewed engines. Only Terra is active in
 * the first pilot. Changing the server default later does not migrate UI,
 * conversations, or memories.
 */
export const GUIDE_MODEL_REGISTRY: Record<GuideModelKey, GuideModelDefinition> = {
  terra: {
    key: "terra",
    id: "gpt-5.6-terra",
    label: "Terra Medium",
    state: "active",
    role: "Balanced medium-depth default Global Guide",
    approval: "Approved for the first family pilot",
  },
  luna: {
    key: "luna",
    id: "gpt-5.6-luna",
    label: "Luna",
    state: "inactive",
    role: "Future low-cost background classification and summaries",
    approval: "Requires a separate quality and cost review",
  },
  sol: {
    key: "sol",
    id: "gpt-5.6-sol",
    label: "Sol",
    state: "inactive",
    role: "Future explicitly requested exceptional-depth work",
    approval: "Requires a separate quality, cost, and UI review",
  },
};

/**
 * The public SvobodeX site can use OpenAI directly. A browser-hosted site
 * cannot safely reach Boda's localhost Ollama process, so Local Qwen remains
 * staged until a Tailscale-restricted bridge (or self-hosted app) is reviewed.
 * Never point this at a public Ollama endpoint.
 */
export const GUIDE_PROVIDER_REGISTRY: Record<GuideProviderKey, GuideProviderDefinition> = {
  openai: {
    key: "openai",
    label: "Terra online service",
    state: "active",
    availability: "hosted",
    role: "Current family pilot provider for Terra and future OpenAI tools",
    approval: "Approved for the first family pilot",
  },
  ollama_local: {
    key: "ollama_local",
    label: "Boda Local Qwen",
    state: "staged",
    availability: "private-local-gateway",
    role: "Offline drafting and image-prompt assistance on Boda's laptop",
    approval: "Requires a private Tailscale-only bridge and a separate quality review",
  },
};

export function resolveGuideProvider(): GuideProviderDefinition {
  const requested = process.env.SVOBODEX_GUIDE_PROVIDER?.trim().toLowerCase();
  return requested && requested in GUIDE_PROVIDER_REGISTRY
    ? GUIDE_PROVIDER_REGISTRY[requested as GuideProviderKey]
    : GUIDE_PROVIDER_REGISTRY.openai;
}

export function resolveActiveGuideModel(): GuideModelDefinition {
  const requested = process.env.SVOBODEX_GUIDE_MODEL?.trim().toLowerCase();
  const candidate = requested && requested in GUIDE_MODEL_REGISTRY
    ? GUIDE_MODEL_REGISTRY[requested as GuideModelKey]
    : GUIDE_MODEL_REGISTRY.terra;

  return candidate.state === "active" ? candidate : GUIDE_MODEL_REGISTRY.terra;
}

export const GUIDE_CAPABILITIES = [
  { id: "chat", label: "Conversation", state: "active" },
  { id: "web_search", label: "Public-source search", state: "reviewed-toggle" },
  { id: "globe_proposals", label: "Globe action proposals", state: "active-review-required" },
  { id: "memory", label: "Reviewed personal memory", state: "pending-database" },
  { id: "images", label: "Image generation", state: "inactive" },
  { id: "documents", label: "Document creation", state: "inactive" },
  { id: "voice", label: "Voice", state: "inactive" },
  { id: "computer_use", label: "Allowlisted computer use", state: "inactive" },
  { id: "workers", label: "Delegated workers", state: "inactive" },
  { id: "local_guide", label: "Boda Local Qwen fallback", state: "staged-private-bridge" },
] as const;
