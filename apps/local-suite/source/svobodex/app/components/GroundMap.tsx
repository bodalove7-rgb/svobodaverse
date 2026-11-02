"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { familyLocations, type FamilyLocation } from "@/app/lib/family-locations";

export type GroundMapPreset = "world" | "arizona" | "city" | "near" | "detail";
export type GroundMapStatus = "idle" | "loading" | "live" | "fallback";

export type GroundMapProps = {
  active: boolean;
  selected: FamilyLocation | null;
  preset: GroundMapPreset;
  motionEnabled: boolean;
  onStatusChange?: (status: GroundMapStatus) => void;
};

type BrowserMapConfig =
  | { configured: false; detail?: string }
  | { configured: true; apiKey: string; library: "maps3d" };

type LatLngAltitudeLiteral = {
  lat: number;
  lng: number;
  altitude?: number;
};

type CameraOptions = {
  center: LatLngAltitudeLiteral;
  range: number;
  tilt: number;
  heading: number;
  roll: number;
};

type FlyToAnimationOptions = {
  endCamera: CameraOptions;
  durationMillis?: number;
};

type Map3DElementLike = HTMLElement & {
  center?: LatLngAltitudeLiteral;
  range?: number;
  tilt?: number;
  heading?: number;
  roll?: number;
  flyCameraTo?: (options: FlyToAnimationOptions) => void | Promise<void>;
  stopCameraAnimation?: () => void | Promise<void>;
};

type Marker3DInteractiveElementLike = HTMLElement & {
  position?: LatLngAltitudeLiteral;
};

type PinElementLike = HTMLElement & {
  scale?: number;
};

type PopoverElementLike = HTMLElement & {
  open?: boolean;
};

type Maps3DLibrary = {
  Map3DElement: new (options?: Record<string, unknown>) => Map3DElementLike;
  Marker3DInteractiveElement?: new (
    options?: Record<string, unknown>,
  ) => Marker3DInteractiveElementLike;
  PopoverElement?: new (options?: Record<string, unknown>) => PopoverElementLike;
  GestureHandling?: { AUTO?: unknown };
  MapMode?: { HYBRID?: unknown };
};

type MarkerLibrary = {
  PinElement?: new (options?: Record<string, unknown>) => PinElementLike;
};

type GoogleMapsNamespace = {
  importLibrary: (library: "maps3d" | "marker") => Promise<unknown>;
};

type GoogleMapsWindow = Window & {
  google?: { maps?: GoogleMapsNamespace };
  __svobodexGoogleMaps3DLoader?: Promise<void>;
};

type NativeMarkerEntry = {
  marker: Marker3DInteractiveElementLike;
  pin: PinElementLike;
  popover: PopoverElementLike;
};

const WORLD_CENTER: LatLngAltitudeLiteral = { lat: 22, lng: -18, altitude: 0 };
const ARIZONA_CENTER: LatLngAltitudeLiteral = {
  lat: 34.15,
  lng: -111.9,
  altitude: 0,
};

/**
 * Camera ranges are deliberately named rather than derived from CSS scale.
 * The 3D map stays physically sized by its host while Google owns the camera.
 */
export const GROUND_MAP_CAMERA_RANGES: Record<GroundMapPreset, number> = {
  world: 19_500_000,
  arizona: 550_000,
  city: 55_000,
  near: 5_000,
  // Google 3D's close-detail camera. This is terrain/building-scale, while
  // the separate Google Street View link opens the photographic walk-through.
  detail: 640,
};

function getGoogleMapsNamespace() {
  const maps = (window as GoogleMapsWindow).google?.maps;
  if (!maps?.importLibrary) {
    throw new Error("Google Maps importLibrary is unavailable");
  }
  return maps;
}

async function loadGoogleMaps3D(apiKey: string) {
  const mapsWindow = window as GoogleMapsWindow;
  const mapsReady = () =>
    Boolean(customElements.get("gmp-map-3d") && mapsWindow.google?.maps?.importLibrary);

  if (mapsReady()) return;
  if (mapsWindow.__svobodexGoogleMaps3DLoader) {
    await mapsWindow.__svobodexGoogleMaps3DLoader;
    if (!mapsReady()) throw new Error("Google Maps loaded without the 3D library");
    return;
  }

  mapsWindow.__svobodexGoogleMaps3DLoader = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      "script[data-svobodex-google-maps]",
    );
    const script = existing ?? document.createElement("script");
    let settled = false;

    const timeout = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error("Google Maps did not become ready in time"));
    }, 18_000);

    const finish = () => {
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
      script.src =
        "https://maps.googleapis.com/maps/api/js" +
        `?key=${encodeURIComponent(apiKey)}` +
        "&loading=async&v=weekly&libraries=maps3d&language=en&region=US";
      document.head.append(script);
    }

    customElements.whenDefined("gmp-map-3d").then(finish, fail);
  }).catch((error: unknown) => {
    mapsWindow.__svobodexGoogleMaps3DLoader = undefined;
    throw error;
  });

  await mapsWindow.__svobodexGoogleMaps3DLoader;
  if (!mapsReady()) throw new Error("Google Maps loaded without importLibrary");
}

function getCamera(preset: GroundMapPreset, selected: FamilyLocation | null): CameraOptions {
  if (preset === "world") {
    return {
      center: WORLD_CENTER,
      range: GROUND_MAP_CAMERA_RANGES.world,
      tilt: 0,
      heading: 0,
      roll: 0,
    };
  }

  if (preset === "arizona") {
    return {
      center: ARIZONA_CENTER,
      range: GROUND_MAP_CAMERA_RANGES.arizona,
      tilt: 38,
      heading: 0,
      roll: 0,
    };
  }

  const target = selected ?? familyLocations[0];
  const tilt = preset === "city" ? 48 : preset === "near" ? 62 : 68;

  return {
    center: { lat: target.latitude, lng: target.longitude, altitude: 0 },
    range: GROUND_MAP_CAMERA_RANGES[preset],
    tilt,
    heading: target.focus === "rim" ? 18 : 0,
    roll: 0,
  };
}

function setCameraDirectly(map: Map3DElementLike, camera: CameraOptions) {
  map.center = camera.center;
  map.range = camera.range;
  map.tilt = camera.tilt;
  map.heading = camera.heading;
  map.roll = camera.roll;
}

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function cameraDuration(preset: GroundMapPreset, motionEnabled: boolean) {
  if (!motionEnabled || prefersReducedMotion()) return 0;
  if (preset === "world" || preset === "arizona") return 1_850;
  if (preset === "city") return 1_550;
  return 1_250;
}

function moveCamera(
  map: Map3DElementLike,
  preset: GroundMapPreset,
  selected: FamilyLocation | null,
  motionEnabled: boolean,
) {
  const camera = getCamera(preset, selected);
  map.dataset.cameraPreset = preset;

  if (typeof map.flyCameraTo !== "function") {
    setCameraDirectly(map, camera);
    return;
  }

  try {
    const animation = map.flyCameraTo({
      endCamera: camera,
      durationMillis: cameraDuration(preset, motionEnabled),
    });
    if (animation && typeof animation.catch === "function") {
      animation.catch(() => setCameraDirectly(map, camera));
    }
  } catch {
    setCameraDirectly(map, camera);
  }
}

function directionsUrl(member: FamilyLocation) {
  const destination = `${member.latitude},${member.longitude}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

function streetViewUrl(member: FamilyLocation) {
  const viewpoint = `${member.latitude},${member.longitude}`;
  return (
    "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" +
    encodeURIComponent(viewpoint)
  );
}

function createPopoverContent(member: FamilyLocation) {
  const fragment = document.createDocumentFragment();
  const header = document.createElement("strong");
  header.slot = "header";
  header.textContent = member.name;
  header.setAttribute("aria-label", `${member.name}, ${member.region}`);

  const content = document.createElement("div");
  content.className = "ground-map-v4__popover-content";

  const region = document.createElement("p");
  region.textContent = member.region;

  const actions = document.createElement("div");
  actions.className = "ground-map-v4__popover-actions";

  const directions = document.createElement("a");
  directions.className = "ground-map-v4__directions-link";
  directions.href = directionsUrl(member);
  directions.target = "_blank";
  directions.rel = "noreferrer";
  directions.textContent = "Directions";
  directions.setAttribute("aria-label", `Open directions to ${member.name}'s map location`);

  const streetView = document.createElement("a");
  streetView.className = "ground-map-v4__street-view-link";
  streetView.href = streetViewUrl(member);
  streetView.target = "_blank";
  streetView.rel = "noreferrer";
  streetView.textContent = "Street View";
  streetView.setAttribute(
    "aria-label",
    `Try Street View near ${member.name}'s map location`,
  );

  actions.append(directions, streetView);
  content.append(region, actions);
  fragment.append(header, content);
  return fragment;
}

async function addNativeFamilyMarkers(
  map: Map3DElementLike,
  maps3d: Maps3DLibrary,
) {
  const Marker3DInteractiveElement = maps3d.Marker3DInteractiveElement;
  const PopoverElement = maps3d.PopoverElement;
  const markerLibrary = (await getGoogleMapsNamespace().importLibrary(
    "marker",
  )) as MarkerLibrary;
  const PinElement = markerLibrary.PinElement;

  if (!Marker3DInteractiveElement || !PopoverElement || !PinElement) {
    throw new Error("Accessible native 3D marker constructors are unavailable");
  }

  const entries = new Map<FamilyLocation["id"], NativeMarkerEntry>();

  for (const member of familyLocations) {
    const pin = new PinElement({
      background: member.color,
      borderColor: "#f7fbff",
      glyphColor: "#071226",
      glyphText: member.initials,
      scale: 1.15,
    });
    pin.classList.add("ground-map-v4__pin");

    const popover = new PopoverElement({ open: false });
    popover.classList.add("ground-map-v4__popover");
    popover.dataset.familyId = member.id;
    popover.append(createPopoverContent(member));

    const marker = new Marker3DInteractiveElement({
      position: { lat: member.latitude, lng: member.longitude, altitude: 0 },
      title: `${member.name} — ${member.region}`,
      gmpPopoverTargetElement: popover,
    });
    marker.classList.add("ground-map-v4__native-marker");
    marker.dataset.familyId = member.id;
    marker.setAttribute("aria-label", `${member.name}, ${member.region}`);
    marker.append(pin);

    map.append(marker, popover);
    entries.set(member.id, { marker, pin, popover });
  }

  return entries;
}

function MapLinkFallback({ member }: { member: FamilyLocation }) {
  return (
    <li className="ground-map-v4__fallback-location" data-family-id={member.id}>
      <span className="ground-map-v4__fallback-label">
        <strong>{member.name}</strong>
        <span>{member.region}</span>
      </span>
      <span className="ground-map-v4__fallback-actions">
        <a
          className="ground-map-v4__directions-link"
          href={directionsUrl(member)}
          target="_blank"
          rel="noreferrer"
        >
          Directions
        </a>
        <a
          className="ground-map-v4__street-view-link"
          href={streetViewUrl(member)}
          target="_blank"
          rel="noreferrer"
        >
          Street View
        </a>
      </span>
    </li>
  );
}

export function GroundMap({
  active,
  selected,
  preset,
  motionEnabled,
  onStatusChange,
}: GroundMapProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map3DElementLike | null>(null);
  const initRef = useRef<Promise<void> | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(false);
  const callbackRef = useRef(onStatusChange);
  const statusRef = useRef<GroundMapStatus>("idle");
  const nativeMarkersRef = useRef<Map<FamilyLocation["id"], NativeMarkerEntry>>(
    new Map(),
  );
  const mapCleanupRef = useRef<(() => void) | null>(null);
  const cameraRequestRef = useRef({ selected, preset, motionEnabled });
  const [status, setStatus] = useState<GroundMapStatus>("idle");
  const [markerMode, setMarkerMode] = useState<"loading" | "native" | "fallback">(
    "loading",
  );

  const reportStatus = useCallback((nextStatus: GroundMapStatus) => {
    if (statusRef.current === nextStatus) return;
    statusRef.current = nextStatus;
    setStatus(nextStatus);
    callbackRef.current?.(nextStatus);
  }, []);

  useEffect(() => {
    callbackRef.current = onStatusChange;
  }, [onStatusChange]);

  useEffect(() => {
    cameraRequestRef.current = { selected, preset, motionEnabled };
  }, [motionEnabled, preset, selected]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      mapCleanupRef.current?.();
      mapCleanupRef.current = null;
      nativeMarkersRef.current.clear();
      mapRef.current = null;
      initRef.current = null;
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof ResizeObserver === "undefined") return;

    let frame = 0;
    const observer = new ResizeObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const width = Math.round(entry.contentRect.width);
        const height = Math.round(entry.contentRect.height);
        host.style.setProperty("--ground-map-inline-size", `${width}px`);
        host.style.setProperty("--ground-map-block-size", `${height}px`);
        host.dataset.layoutReady = width > 0 && height > 0 ? "true" : "false";

        // Map3DElement responds to normal element layout. There is intentionally
        // no undocumented resize call here; the observer supplies state/hooks
        // for diagnostics and lets the browser/custom element handle sizing.
      });
    });

    observer.observe(host);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!active || mapRef.current || initRef.current) return;

    reportStatus("loading");
    const controller = new AbortController();
    abortRef.current = controller;

    const initialize = async () => {
      const response = await fetch("/svobodex/api/maps/browser-config", {
        cache: "no-store",
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Map configuration is unavailable");

      const config = (await response.json()) as BrowserMapConfig;
      if (!config.configured) throw new Error("Map configuration is not enabled");

      await loadGoogleMaps3D(config.apiKey);
      if (!mountedRef.current || controller.signal.aborted || !hostRef.current) return;

      const maps3d = (await getGoogleMapsNamespace().importLibrary(
        "maps3d",
      )) as Maps3DLibrary;
      if (!mountedRef.current || controller.signal.aborted || !hostRef.current) return;

      const requested = cameraRequestRef.current;
      const initialCamera = getCamera(requested.preset, requested.selected);
      const map = new maps3d.Map3DElement({
        ...initialCamera,
        description:
          "Interactive three-dimensional family world map with four family locations",
        gestureHandling: maps3d.GestureHandling?.AUTO ?? "AUTO",
        mode: maps3d.MapMode?.HYBRID ?? "HYBRID",
      });
      map.classList.add("ground-map-v4__map");
      map.dataset.cameraPreset = requested.preset;
      map.setAttribute(
        "aria-label",
        "Interactive three-dimensional family map. Use map controls or keyboard navigation to explore.",
      );
      map.style.display = "block";
      map.style.width = "100%";
      map.style.height = "100%";
      map.style.minWidth = "0";
      map.style.minHeight = "0";

      const steadyHandler = (event: Event) => {
        const steady = event as Event & { isSteady?: boolean };
        if (steady.isSteady === true) reportStatus("live");
      };
      const errorHandler = () => reportStatus("fallback");
      map.addEventListener("gmp-steadychange", steadyHandler);
      map.addEventListener("gmp-error", errorHandler);

      hostRef.current.replaceChildren(map);
      mapRef.current = map;
      mapCleanupRef.current = () => {
        map.removeEventListener("gmp-steadychange", steadyHandler);
        map.removeEventListener("gmp-error", errorHandler);
        map.remove();
      };

      try {
        const nativeMarkers = await addNativeFamilyMarkers(map, maps3d);
        const selectedId = cameraRequestRef.current.selected?.id;
        for (const [id, entry] of nativeMarkers) {
          entry.marker.toggleAttribute("data-selected", id === selectedId);
        }
        nativeMarkersRef.current = nativeMarkers;
        if (mountedRef.current) setMarkerMode("native");
      } catch {
        if (mountedRef.current) setMarkerMode("fallback");
      }

      const latest = cameraRequestRef.current;
      if (
        latest.preset !== requested.preset ||
        latest.selected?.id !== requested.selected?.id ||
        latest.motionEnabled !== requested.motionEnabled
      ) {
        moveCamera(map, latest.preset, latest.selected, latest.motionEnabled);
      }
    };

    initRef.current = initialize()
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        if (!controller.signal.aborted && mountedRef.current) {
          setMarkerMode("fallback");
          reportStatus("fallback");
        }
      })
      .finally(() => {
        if (abortRef.current === controller) abortRef.current = null;
      });
  }, [active, reportStatus]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    moveCamera(map, preset, selected, motionEnabled);

    for (const [id, entry] of nativeMarkersRef.current) {
      const isSelected = id === selected?.id;
      entry.marker.toggleAttribute("data-selected", isSelected);
    }
  }, [motionEnabled, preset, selected]);

  const shouldShowMapLinks = markerMode === "fallback";

  return (
    <div
      ref={outerRef}
      className="ground-map-v4"
      data-active={active ? "true" : "false"}
      data-map-status={status}
      data-marker-mode={markerMode}
      data-camera-preset={preset}
      data-selected-family={selected?.id ?? "none"}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 0,
        overflow: "hidden",
        visibility: active ? "visible" : "hidden",
        pointerEvents: active ? "auto" : "none",
      }}
    >
      <div
        ref={hostRef}
        className="ground-map-v4__viewport"
        data-live-google-map="true"
        style={{ width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}
      />

      {status === "fallback" ? (
        <div className="ground-map-v4__unavailable" role="status">
          The live 3D map is unavailable right now. Family map links remain available.
        </div>
      ) : null}

      {shouldShowMapLinks ? (
        <nav
          className="ground-map-v4__fallback-markers"
          aria-label="Family map locations"
        >
          <p>Native map markers are unavailable; use these equivalent map links.</p>
          <ul>
            {familyLocations.map((member) => (
              <MapLinkFallback key={member.id} member={member} />
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
