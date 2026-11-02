(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_BRIGHTFIELD_COLOR_REGISTRY = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const ROLE_ORDER = Object.freeze([
    "cosmicDepth",
    "structuralTone",
    "livingSeed",
    "sacredEdge",
    "radiantBloom",
    "readableAccent",
    "whiteFireCore",
  ]);

  const ROLE_LABELS = Object.freeze({
    cosmicDepth: "Cosmic Depth",
    structuralTone: "Structural Tone / Void Field",
    livingSeed: "Living Seed",
    sacredEdge: "Sacred Edge",
    radiantBloom: "Radiant Bloom",
    readableAccent: "Readable Accent",
    whiteFireCore: "White-Fire Core",
  });

  function ray(id, name, seed, roles) {
    return Object.freeze({ id, displayOrder: Number(id.slice(4)), name, seed, roles: Object.freeze(roles) });
  }

  const rays = Object.freeze([
    ray("ray-01", "Blue Alpha Pillar", "#0767F8", { cosmicDepth: "#010510", structuralTone: "#020B2A", livingSeed: "#0767F8", sacredEdge: "#0A2A8A", radiantBloom: "#5B9FFF", readableAccent: "#D0E8FF", whiteFireCore: "#EEF5FF" }),
    ray("ray-02", "Golden-Rose Welcome", "#FDD515", { cosmicDepth: "#1A0E00", structuralTone: "#2A1800", livingSeed: "#FDD515", sacredEdge: "#8B6000", radiantBloom: "#FFE566", readableAccent: "#FFF8C0", whiteFireCore: "#FFFDE7" }),
    ray("ray-03", "Rose Pearl Mastery", "#FB6CAB", { cosmicDepth: "#1A0010", structuralTone: "#2A0020", livingSeed: "#FB6CAB", sacredEdge: "#8B1A5E", radiantBloom: "#FF9CC8", readableAccent: "#FFCCE0", whiteFireCore: "#FCE4EC" }),
    ray("ray-04", "White Diamond Command", "#F8FBFF", { cosmicDepth: "#0A0A12", structuralTone: "#1A1A2E", livingSeed: "#E8F0FF", sacredEdge: "#6B7A99", radiantBloom: "#F8FBFF", readableAccent: "#EEF4FF", whiteFireCore: "#FFFFFF" }),
    ray("ray-05", "Emerald Law Field", "#0A9538", { cosmicDepth: "#000E04", structuralTone: "#001A08", livingSeed: "#0A9538", sacredEdge: "#005A20", radiantBloom: "#2ECC71", readableAccent: "#B8F0C8", whiteFireCore: "#E8F5E9" }),
    ray("ray-06", "Purple Convergence", "#4F1AFF", { cosmicDepth: "#0A0020", structuralTone: "#150030", livingSeed: "#4F1AFF", sacredEdge: "#2D0080", radiantBloom: "#B09AFF", readableAccent: "#D8C8FF", whiteFireCore: "#F3E5F5" }),
    ray("ray-07", "Violet Flame Return", "#D50DFF", { cosmicDepth: "#210079", structuralTone: "#AA32FF", livingSeed: "#D50DFF", sacredEdge: "#D742FF", radiantBloom: "#F80BFF", readableAccent: "#FFF5FF", whiteFireCore: "#FFFFFF" }),
    ray("ray-08", "Crystalline Fire Gate", "#FFFFFF", { cosmicDepth: "#364552", structuralTone: "#E0E9F2", livingSeed: "#FFFFFF", sacredEdge: "#D8ECFC", radiantBloom: "#F7FDFF", readableAccent: "#FDF8EF", whiteFireCore: "#FFF7E1" }),
    ray("ray-09", "Peach Heart Chamber", "#FC8974", { cosmicDepth: "#1A0800", structuralTone: "#2A1000", livingSeed: "#FC8974", sacredEdge: "#8B4A30", radiantBloom: "#FFB09A", readableAccent: "#FFD4C0", whiteFireCore: "#FFF3E0" }),
    ray("ray-10", "Ruby Sacrifice Flame", "#C81645", { cosmicDepth: "#25020C", structuralTone: "#6B061F", livingSeed: "#C81645", sacredEdge: "#FF3C5F", radiantBloom: "#FF7A84", readableAccent: "#FFD6DC", whiteFireCore: "#FFF0F2" }),
    ray("ray-11", "Seafoam Vision Field", "#7BE8D6", { cosmicDepth: "#063734", structuralTone: "#0A4F4B", livingSeed: "#7BE8D6", sacredEdge: "#2FAE9A", radiantBloom: "#B8FFF0", readableAccent: "#E8FFFA", whiteFireCore: "#F2FFFB" }),
    ray("ray-12", "Turquoise Constancy Gate", "#23E4D7", { cosmicDepth: "#062F42", structuralTone: "#075E6B", livingSeed: "#23E4D7", sacredEdge: "#00B7C8", radiantBloom: "#6EFFF2", readableAccent: "#D8FFFA", whiteFireCore: "#EBFFFB" }),
  ]);

  return Object.freeze({
    version: "0.3.0",
    status: "authorized_working_brightfield_convergence_registry",
    sourceLabel: "Brightfield Color Ledger V2",
    roleOrder: ROLE_ORDER,
    roleLabels: ROLE_LABELS,
    rays,
    getRay(id) { return rays.find((item) => item.id === id) || rays[0]; },
    boundary: "Every ray remains a seven-role convergence. Project hue, saturation, lightness, and opacity adjustments are reversible presentation data and never rewrite the canonical registry.",
  });
});
