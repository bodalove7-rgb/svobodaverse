"use client";

import { useEffect, useRef } from "react";
import type { FamilyLocation } from "@/app/lib/family-locations";

type BrowserMapConfig =
  | { configured: false; detail?: string }
  | { configured: true; apiKey: string; library: "maps3d" };

type MapStatus = "loading" | "live" | "fallback";

type GoogleMap3DElement = HTMLElement & {
  center?: string;
  heading?: number;
  mode?: string;
  range?: number;
  tilt?: number;
};

declare global {
  interface Window {
    __svobodexGoogleMaps3DLoader?: Promise<void>;
  }
}

function loadGoogleMaps3D(apiKey: string) {
  if (customElements.get("gmp-map-3d")) return Promise.resolve();
  if (window.__svobodexGoogleMaps3DLoader) return window.__svobodexGoogleMaps3DLoader;

  window.__svobodexGoogleMaps3DLoader = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>("script[data-svobodex-google-maps]");
    const script = existing ?? document.createElement("script");
    let settled = false;
    const timeout = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error("Google Maps did not become ready in time"));
    }, 18_000);
    const succeed = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      resolve();
    };
    const fail = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      reject(new Error("Google Maps could not load"));
    };

    script.addEventListener("error", fail, { once: true });

    if (!existing) {
      script.dataset.svobodexGoogleMaps = "true";
      script.async = true;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&loading=async&libraries=maps3d&language=en&region=US`;
      document.head.append(script);
    }

    customElements.whenDefined("gmp-map-3d").then(succeed, fail);
  }).catch((error: unknown) => {
    window.__svobodexGoogleMaps3DLoader = undefined;
    throw error;
  });

  return window.__svobodexGoogleMaps3DLoader;
}

function setCamera(map: GoogleMap3DElement, member: FamilyLocation | null) {
  if (member) {
    map.setAttribute("center", `${member.latitude},${member.longitude},0`);
    map.setAttribute("range", member.focus === "rim" ? "420000" : "520000");
    map.setAttribute("tilt", "42");
    map.setAttribute("heading", member.focus === "rim" ? "18" : "0");
    return;
  }

  map.setAttribute("center", "22,-18,0");
  map.setAttribute("range", "19500000");
  map.setAttribute("tilt", "0");
  map.setAttribute("heading", "0");
}

export function LiveGoogleGlobe({
  selected,
  onStatusChange,
}: {
  selected: FamilyLocation | null;
  onStatusChange: (status: MapStatus) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<GoogleMap3DElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;
    let createdMap: GoogleMap3DElement | null = null;
    const markSteady = (event: Event) => {
      const steadyEvent = event as Event & { isSteady?: boolean };
      if (steadyEvent.isSteady === true) onStatusChange("live");
    };
    const markFailed = () => onStatusChange("fallback");

    onStatusChange("loading");

    fetch("/svobodex/api/maps/browser-config", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Map configuration is unavailable");
        return response.json() as Promise<BrowserMapConfig>;
      })
      .then(async (config) => {
        if (!config.configured) {
          onStatusChange("fallback");
          return;
        }

        await loadGoogleMaps3D(config.apiKey);
        if (disposed || !hostRef.current) return;

        const map = document.createElement("gmp-map-3d") as GoogleMap3DElement;
        map.setAttribute("mode", "hybrid");
        map.setAttribute("gesture-handling", "auto");
        map.setAttribute("roll", "0");
        map.setAttribute("description", "Interactive three-dimensional family map");
        map.setAttribute("aria-label", "Interactive three-dimensional family map");
        map.addEventListener("gmp-steadychange", markSteady);
        map.addEventListener("gmp-error", markFailed);
        setCamera(map, selected);
        hostRef.current.replaceChildren(map);
        mapRef.current = map;
        createdMap = map;
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        onStatusChange("fallback");
      });

    return () => {
      disposed = true;
      controller.abort();
      createdMap?.removeEventListener("gmp-steadychange", markSteady);
      createdMap?.removeEventListener("gmp-error", markFailed);
      createdMap?.remove();
      mapRef.current = null;
    };
    // The map is created once. A separate effect moves its camera.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mapRef.current) setCamera(mapRef.current, selected);
  }, [selected]);

  return <div ref={hostRef} className="google-globe-layer" data-live-google-map="true" />;
}
