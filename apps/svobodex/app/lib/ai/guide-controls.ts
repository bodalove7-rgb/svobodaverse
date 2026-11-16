export type StudioSettings = { documents: boolean; images: boolean };
export function parseStudioSettings(value: unknown): StudioSettings {
  const record = value && typeof value === "object" ? value as Record<string, unknown> : {};
  // Existing clients omit these flags and keep their original two-tool behavior.
  return { documents: record.documents !== false, images: record.images !== false };
}
export function studioToolEnabled(name: string, value: unknown): boolean {
  const settings = parseStudioSettings(value);
  return name === "prepare_document_draft" ? settings.documents : name === "prepare_image_prompt" ? settings.images : false;
}
export function proposalFallback(kind: "globe" | "document" | "image"): string {
  return kind === "globe" ? "I prepared a globe suggestion for your review."
    : kind === "image" ? "I prepared an image prompt for your review."
    : "I prepared a document draft for your review.";
}
