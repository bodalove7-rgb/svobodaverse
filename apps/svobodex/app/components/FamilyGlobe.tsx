"use client";

import { useState, type CSSProperties } from "react";
import { LiveGoogleGlobe } from "@/app/components/LiveGoogleGlobe";
import type { FamilyLocation } from "@/app/lib/family-locations";

type FamilyGlobeProps = {
  members: FamilyLocation[];
  selectedId: FamilyLocation["id"] | null;
  onSelect: (id: FamilyLocation["id"]) => void;
};

export function FamilyGlobe({ members, selectedId, onSelect }: FamilyGlobeProps) {
  const selected = members.find((member) => member.id === selectedId);
  const [mapStatus, setMapStatus] = useState<"loading" | "live" | "fallback">("loading");

  return (
    <div
      className={`family-globe ${selected ? "is-focused" : ""} ${mapStatus === "live" ? "has-live-map" : ""}`}
      data-focus={selected?.focus ?? "world"}
      aria-label={selected ? `Approximate map focus for ${selected.name}: ${selected.region}` : "Gently rotating family globe"}
    >
      <div className="globe-fallback" aria-hidden={mapStatus === "live"}>
        <div className="earth-texture" />
        <div className="globe-atmosphere" />
        <div className="globe-grid" />
        <div className="globe-night" />
      </div>
      <LiveGoogleGlobe selected={selected ?? null} onStatusChange={setMapStatus} />
      <div className="location-cluster" aria-label="Four approximate family regions">
        {members.map((member) => (
          <button
            key={member.id}
            className={`globe-member-marker ${selectedId === member.id ? "is-active" : ""}`}
            style={{
              "--member-color": member.color,
              "--marker-x": `${member.markerX}%`,
              "--marker-y": `${member.markerY}%`,
            } as CSSProperties}
            onClick={() => onSelect(member.id)}
            aria-label={`Focus on ${member.name}, ${member.region}, approximate`}
          >
            <span>{member.initials}</span>
            <small>{member.name}</small>
          </button>
        ))}
      </div>
      <span className={`globe-service-state globe-service-state--${mapStatus}`}>
        {mapStatus === "live" ? "Google 3D live" : mapStatus === "loading" ? "Map connecting" : "NASA fallback"}
      </span>
      {mapStatus !== "live" && <span className="globe-credit">NASA Blue Marble</span>}
    </div>
  );
}
