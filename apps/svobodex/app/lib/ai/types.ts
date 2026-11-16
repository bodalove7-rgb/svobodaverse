import type { FamilyLocation } from "@/app/lib/family-locations";

export type GuideMode = "simple" | "deep";
export type GuideEngine = "terra" | "qwen" | "off";
export type GlobeMode = "cosmic" | "ground";
export type GuideMapPreset = "world" | "arizona" | "city" | "near" | "place";

export type GuideHistoryMessage = {
  role: "user" | "assistant";
  content: string;
};

export type GuideContext = {
  globeMode: GlobeMode;
  mapPreset: GuideMapPreset;
  selectedMemberId: FamilyLocation["id"] | null;
  gateNumber: string;
  gateTitle: string;
};

export type GuideRequest = {
  message: string;
  mode: GuideMode;
  engine: GuideEngine;
  webSearch: boolean;
  reviewCards?: { documents: boolean; images: boolean };
  conversationId: string;
  history: GuideHistoryMessage[];
  context: GuideContext;
};

export type GuideProposal =
  | { id: string; action: "set_globe_mode"; target: GlobeMode; explanation: string }
  | { id: string; action: "focus_family"; target: FamilyLocation["id"]; explanation: string }
  | { id: string; action: "set_map_preset"; target: GuideMapPreset; explanation: string }
  | { id: string; action: "open_family_sky"; target: "sky"; explanation: string };

export type StudioDocumentKind = "word" | "excel" | "powerpoint";

export type DocumentStudioProposal = {
  id: string;
  action: "prepare_document";
  kind: StudioDocumentKind;
  title: string;
  summary: string;
  sections: Array<{ heading: string; body: string }>;
};

export type ImageStudioProposal = {
  id: string;
  action: "prepare_image";
  title: string;
  prompt: string;
  negativePrompt: string;
  width: number;
  height: number;
  steps: number;
};

export type StudioProposal = DocumentStudioProposal | ImageStudioProposal;

export type GuideMemoryProposal = {
  safeContent: string;
  category: "preference" | "interest" | "routine" | "project";
};

export type GuideCitation = {
  url: string;
  title: string;
};

export type GuideSseEvent =
  | { type: "meta"; modelLabel: string; modelId: string; webSearch: boolean; persistence: "durable" | "temporary" }
  | { type: "text"; delta: string }
  | { type: "citation"; citation: GuideCitation }
  | { type: "proposal"; proposal: GuideProposal }
  | { type: "studio_proposal"; proposal: StudioProposal }
  | { type: "memory_proposal"; proposal: GuideMemoryProposal }
  | { type: "usage"; inputTokens: number; outputTokens: number }
  | { type: "done" }
  | { type: "error"; message: string };
