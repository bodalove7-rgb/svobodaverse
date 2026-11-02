import { GOOGLE_MAPS_GROUNDING_MCP_URL, googleMapsCapabilities } from "@/app/lib/google-maps";

export async function GET() {
  return Response.json({
    configured: Boolean(process.env.GOOGLE_MAPS_GROUNDING_API_KEY),
    endpoint: GOOGLE_MAPS_GROUNDING_MCP_URL,
    capabilities: googleMapsCapabilities,
    privacy: "Only broad family regions may be sent. Exact home and cabin coordinates are excluded.",
    status: process.env.GOOGLE_MAPS_GROUNDING_API_KEY
      ? "Server credential present; Global Guide tool wiring is the next controlled step."
      : "Secure server credential pending.",
  });
}
