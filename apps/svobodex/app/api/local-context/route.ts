import { getFamilyLocation } from "@/app/lib/family-locations";

type GoogleWeatherResponse = {
  currentTime?: string;
  weatherCondition?: { description?: { text?: string } };
  temperature?: { degrees?: number; unit?: string };
  feelsLikeTemperature?: { degrees?: number; unit?: string };
  relativeHumidity?: number;
  precipitation?: { probability?: { percent?: number; type?: string } };
  wind?: {
    direction?: { degrees?: number; cardinal?: string };
    speed?: { value?: number; unit?: string };
    gust?: { value?: number; unit?: string };
  };
};

const noStoreHeaders = { "Cache-Control": "private, no-store, max-age=0" } as const;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const member = getFamilyLocation(url.searchParams.get("member"));
  const apiKey = process.env.GOOGLE_MAPS_SERVER_API_KEY;

  if (!apiKey) {
    return Response.json(
      {
        mode: "sample",
        source: "SvobodeX preview",
        condition: member.sampleWeather.condition,
        temperature: member.sampleWeather.temperature,
        feelsLike: null,
        humidity: null,
        precipitationProbability: null,
        wind: null,
        detail: member.sampleWeather.detail,
        updatedAt: "Secure API key pending",
      },
      { headers: noStoreHeaders },
    );
  }

  const endpoint = new URL("https://weather.googleapis.com/v1/currentConditions:lookup");
  endpoint.searchParams.set("location.latitude", String(member.latitude));
  endpoint.searchParams.set("location.longitude", String(member.longitude));
  endpoint.searchParams.set("unitsSystem", "IMPERIAL");
  endpoint.searchParams.set("languageCode", "en-US");

  try {
    const response = await fetch(endpoint, {
      headers: {
        accept: "application/json",
        "X-Goog-Api-Key": apiKey,
      },
    });
    if (!response.ok) throw new Error(`Google Weather returned ${response.status}`);
    const weather = await response.json() as GoogleWeatherResponse;

    const windSpeed = weather.wind?.speed?.value;
    const windCardinal = weather.wind?.direction?.cardinal;

    return Response.json(
      {
        mode: "live",
        source: "Google Weather",
        condition: weather.weatherCondition?.description?.text ?? "Current conditions",
        temperature: weather.temperature?.degrees ?? null,
        feelsLike: weather.feelsLikeTemperature?.degrees ?? null,
        humidity: weather.relativeHumidity ?? null,
        precipitationProbability: weather.precipitation?.probability?.percent ?? null,
        wind: windSpeed === undefined
          ? null
          : `${windCardinal ? `${windCardinal} ` : ""}${Math.round(windSpeed)} mph`,
        detail: `${member.region} - approximate regional weather`,
        updatedAt: weather.currentTime ?? new Date().toISOString(),
      },
      { headers: noStoreHeaders },
    );
  } catch {
    return Response.json(
      {
        mode: "sample",
        source: "Weather connection unavailable",
        condition: member.sampleWeather.condition,
        temperature: member.sampleWeather.temperature,
        feelsLike: null,
        humidity: null,
        precipitationProbability: null,
        wind: null,
        detail: "The safe preview remains available while the live service reconnects.",
        updatedAt: "Preview data",
      },
      { headers: noStoreHeaders },
    );
  }
}
