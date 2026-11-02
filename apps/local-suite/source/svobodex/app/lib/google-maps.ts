export const GOOGLE_MAPS_GROUNDING_MCP_URL = "https://mapstools.googleapis.com/mcp";

export const googleMapsCapabilities = {
  browserMap: "Maps JavaScript API - 3D hybrid globe and regional camera presets",
  weather: "Weather API - current conditions for broad family regions",
  grounding: "Maps Grounding Lite - places, weather questions, and route duration",
  newsBoundary: "General local news requires a separate cited-source provider",
} as const;
