"use client";

import { type CSSProperties, useEffect, useState } from "react";
import type { FamilyLocation } from "@/app/lib/family-locations";

type LocalContext = {
  mode: "sample" | "live";
  source: string;
  condition: string;
  temperature: number | null;
  feelsLike: number | null;
  humidity: number | null;
  precipitationProbability: number | null;
  wind: string | null;
  detail: string;
  updatedAt: string;
};

export function FamilyLocationPanel({
  member,
  onClose,
}: {
  member: FamilyLocation;
  onClose: () => void;
}) {
  const [context, setContext] = useState<LocalContext>({
    mode: "sample",
    source: "SvobodeX preview",
    condition: member.sampleWeather.condition,
    temperature: member.sampleWeather.temperature,
    feelsLike: null,
    humidity: null,
    precipitationProbability: null,
    wind: null,
    detail: member.sampleWeather.detail,
    updatedAt: "Preview data",
  });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/svobodex/api/local-context?member=${member.id}`, { signal: controller.signal })
      .then((response) => response.json())
      .then((data: LocalContext) => setContext(data))
      .catch(() => undefined);

    return () => controller.abort();
  }, [member.id]);

  return (
    <section className="location-focus-card" style={{ "--member-color": member.color } as CSSProperties} aria-label={`${member.name} local view`}>
      <div className="location-focus-card__topline">
        <span>FAMILY LOCATION PORTAL</span>
        <button onClick={onClose} aria-label="Return to the global family view">Global view</button>
      </div>
      <div className="location-focus-card__identity">
        <b>{member.initials}</b>
        <span><strong>{member.name}</strong><small>{member.region}</small></span>
        <i>APPROXIMATE</i>
      </div>
      <div className="local-weather-row">
        <span aria-hidden="true">&#9728;</span>
        <div><strong>{context.temperature === null ? "--" : `${Math.round(context.temperature)}\u00b0F`}</strong><small>{context.condition}</small></div>
        <p>{context.detail}</p>
      </div>
      {context.mode === "live" && (
        <>
          <div className="local-weather-metrics" aria-label="Current weather details">
            {context.feelsLike !== null && <span><small>Feels like</small><strong>{Math.round(context.feelsLike)}&deg;F</strong></span>}
            {context.humidity !== null && <span><small>Humidity</small><strong>{Math.round(context.humidity)}%</strong></span>}
            {context.precipitationProbability !== null && <span><small>Precipitation</small><strong>{Math.round(context.precipitationProbability)}%</strong></span>}
            {context.wind && <span><small>Wind</small><strong>{context.wind}</strong></span>}
          </div>
          <p className="weather-attribution">
            <span>Source: Includes weather data from Google</span>
            <b translate="no">Google Maps</b>
          </p>
        </>
      )}
      <div className="local-source-row">
        {member.localSources.map((source) => (
          <a key={source.label} href={source.href} target="_blank" rel="noreferrer">
            {source.label} <span aria-hidden="true">&#8599;</span>
          </a>
        ))}
      </div>
      <div className="connection-status">
        <span className={context.mode === "live" ? "is-live" : ""} />
        <p><strong>{context.mode === "live" ? "Live Google weather" : "Google connection prepared"}</strong><small>{context.source} &middot; {context.updatedAt}</small></p>
      </div>
    </section>
  );
}
