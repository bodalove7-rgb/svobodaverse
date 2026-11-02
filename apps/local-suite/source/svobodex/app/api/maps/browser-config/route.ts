const noStoreHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "Content-Type": "application/json",
} as const;

export async function GET() {
  const apiKey = process.env.GOOGLE_MAPS_BROWSER_API_KEY;

  if (!apiKey) {
    return Response.json(
      {
        configured: false,
        detail: "The NASA family-globe fallback remains active.",
      },
      { headers: noStoreHeaders },
    );
  }

  // A browser Maps key is visible to the requesting browser by design. The
  // Google Cloud credential is separately limited to this site's referrers and
  // to the Maps JavaScript API; server-only credentials never pass this route.
  return Response.json(
    {
      configured: true,
      apiKey,
      library: "maps3d",
    },
    { headers: noStoreHeaders },
  );
}
