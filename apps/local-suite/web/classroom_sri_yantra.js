(function (root, factory) {
  const registry = typeof module === "object" && module.exports
    ? require("./classroom_sri_yantra_registry.js")
    : root.SVOBODAVERSE_SRI_YANTRA_REGISTRY;
  const colorRegistry = typeof module === "object" && module.exports
    ? require("./classroom_brightfield_color_registry.js")
    : root.SVOBODAVERSE_BRIGHTFIELD_COLOR_REGISTRY;
  const api = factory(registry, colorRegistry, root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.SVOBODAVERSE_SRI_YANTRA = api;
})(typeof window !== "undefined" ? window : globalThis, function (registry, colorRegistry, root) {
  "use strict";

  if (!registry) throw new Error("Sri Yantra registry is required");
  if (!colorRegistry) throw new Error("Brightfield color registry is required");

  const SVG_SIZE = 500;
  const SOURCE_CENTER = 150;
  const DISPLAY_CENTER = 250;
  const TRIANGLE_SCALE = 1.16;
  const PALETTES = Object.freeze({
    brightfield: Object.freeze({ up: "#54e9ff", down: "#ff5ab9", gold: "#ffd85a", white: "#fff8d8", field: "#14153d", teal: "#35f0c4" }),
    sunrise: Object.freeze({ up: "#71ddff", down: "#ff7c5c", gold: "#ffe779", white: "#fffaf0", field: "#23143f", teal: "#81f1b5" }),
    monochrome: Object.freeze({ up: "#f8fbff", down: "#aab8d5", gold: "#e6edf8", white: "#ffffff", field: "#101526", teal: "#d6e1f4" }),
  });
  const BASE_PRESENTATION_PRESETS = {
    "brightfield-center": Object.freeze({ label: "Brightfield Center", rays: { up: "ray-12", down: "ray-03", accent: "ray-02", field: "ray-06" }, strokeWidth: 1.6, diagramOpacity: 1, guides: false, glowStrength: 1, lotus8: { profile: "classic", scale: 1, rotation: 0 }, lotus16: { profile: "classic", scale: 1, rotation: 0 } }),
    "blue-alpha": Object.freeze({ label: "Blue Alpha", rays: { up: "ray-01", down: "ray-04", accent: "ray-08", field: "ray-01" }, strokeWidth: 1.45, diagramOpacity: 0.96, guides: false, glowStrength: 0.8, lotus8: { profile: "rounded", scale: 1.03, rotation: 0 }, lotus16: { profile: "vesica", scale: 1, rotation: 0 } }),
    "violet-flame": Object.freeze({ label: "Violet Flame", rays: { up: "ray-06", down: "ray-07", accent: "ray-08", field: "ray-06" }, strokeWidth: 1.9, diagramOpacity: 1, guides: false, glowStrength: 1.35, lotus8: { profile: "flame", scale: 1.08, rotation: 22.5 }, lotus16: { profile: "flame", scale: 1.04, rotation: 11.25 } }),
    "emerald-heart": Object.freeze({ label: "Emerald Heart", rays: { up: "ray-05", down: "ray-11", accent: "ray-02", field: "ray-05" }, strokeWidth: 1.75, diagramOpacity: 0.95, guides: false, glowStrength: 0.9, lotus8: { profile: "teardrop", scale: 1.04, rotation: 0 }, lotus16: { profile: "rounded", scale: 1.02, rotation: 0 } }),
    "traditional-red-gold": Object.freeze({ label: "Red & Gold Study", rays: { up: "ray-10", down: "ray-02", accent: "ray-09", field: "ray-09" }, strokeWidth: 1.7, diagramOpacity: 1, guides: false, glowStrength: 0.55, lotus8: { profile: "teardrop", scale: 1, rotation: 0 }, lotus16: { profile: "classic", scale: 1, rotation: 0 } }),
    "measured-lines": Object.freeze({ label: "Measured Lines", rays: { up: "ray-04", down: "ray-08", accent: "ray-11", field: "ray-01" }, strokeWidth: 1.2, diagramOpacity: 0.9, guides: true, glowStrength: 0.2, lotus8: { profile: "vesica", scale: 1, rotation: 0 }, lotus16: { profile: "vesica", scale: 1, rotation: 0 } }),
  };

  const RAY_PRESENTATION_PRESETS = Object.fromEntries(colorRegistry.rays.map((ray, index) => {
    const next = colorRegistry.rays[(index + 3) % colorRegistry.rays.length];
    const opposite = colorRegistry.rays[(index + 6) % colorRegistry.rays.length];
    return [`ray-center-${String(ray.displayOrder).padStart(2, "0")}`, Object.freeze({
      label: `${String(ray.displayOrder).padStart(2, "0")} ${ray.name}`,
      rays: { up: ray.id, down: next.id, accent: opposite.id, field: ray.id, bhupura: next.id },
      strokeWidth: 1.65,
      diagramOpacity: 1,
      guides: false,
      glowStrength: 1,
      lotus8: { profile: "temple", widthScale: 1, heightScale: 1, curvature: 1, rotation: 0 },
      lotus16: { profile: "pearl", widthScale: 1, heightScale: 1, curvature: 1, rotation: 0 },
    })];
  }));
  const PRESENTATION_PRESETS = Object.freeze({ ...BASE_PRESENTATION_PRESETS, ...RAY_PRESENTATION_PRESETS });

  const LOTUS_PROFILES = Object.freeze({
    classic: Object.freeze({ label: "Classical ellipse", top: 1, upper: 0.82, lower: 0.82, waist: 1 }),
    rounded: Object.freeze({ label: "Rounded bloom", top: 0.92, upper: 1.25, lower: 1.2, waist: 0.92 }),
    flame: Object.freeze({ label: "Flame point", top: 1.2, upper: 0.36, lower: 1.18, waist: 0.72 }),
    teardrop: Object.freeze({ label: "Teardrop", top: 1.1, upper: 1.12, lower: 0.84, waist: 0.74 }),
    vesica: Object.freeze({ label: "Vesica study", top: 1.08, upper: 0.92, lower: 0.92, waist: 0.62 }),
    broad: Object.freeze({ label: "Broad lotus", top: 0.9, upper: 1.4, lower: 1.32, waist: 1.08 }),
    narrow: Object.freeze({ label: "Narrow lotus", top: 1.14, upper: 0.62, lower: 0.7, waist: 0.55 }),
    long: Object.freeze({ label: "Long lotus", top: 1.28, upper: 0.78, lower: 0.82, waist: 0.68 }),
    softFlame: Object.freeze({ label: "Soft flame", top: 1.16, upper: 0.55, lower: 1.02, waist: 0.68 }),
    crystal: Object.freeze({ label: "Crystal spear", top: 1.3, upper: 0.42, lower: 0.76, waist: 0.5 }),
    tulip: Object.freeze({ label: "Tulip cup", top: 0.84, upper: 1.15, lower: 1.36, waist: 1.05 }),
    heart: Object.freeze({ label: "Heart petal", top: 0.78, upper: 1.32, lower: 0.88, waist: 1.12 }),
    bell: Object.freeze({ label: "Bell petal", top: 0.88, upper: 0.86, lower: 1.38, waist: 1.08 }),
    almond: Object.freeze({ label: "Almond", top: 1.05, upper: 0.9, lower: 0.9, waist: 0.58 }),
    feather: Object.freeze({ label: "Feather", top: 1.18, upper: 0.55, lower: 1.08, waist: 0.44 }),
    crescent: Object.freeze({ label: "Crescent leaf", top: 0.92, upper: 1.18, lower: 0.58, waist: 0.76 }),
    wave: Object.freeze({ label: "Wave petal", top: 1, upper: 1.3, lower: 0.66, waist: 0.9 }),
    star: Object.freeze({ label: "Star leaf", top: 1.35, upper: 0.48, lower: 0.64, waist: 0.45 }),
    temple: Object.freeze({ label: "Temple petal", top: 1.12, upper: 0.76, lower: 1.12, waist: 0.78 }),
    pearl: Object.freeze({ label: "Pearl petal", top: 0.82, upper: 1.08, lower: 1.08, waist: 1.02 }),
  });

  const DEFAULT_RAY_ADJUSTMENT = Object.freeze({ hue: 0, saturation: 0, lightness: 0, opacity: 1 });

  const defaultProject = Object.freeze({
    projectVersion: registry.version,
    constructionId: registry.constructionStandard.id,
    projectName: "White-Fire Sri Specimen",
    palette: "brightfield",
    rayAssignments: Object.freeze({ up: "ray-12", down: "ray-03", accent: "ray-02", field: "ray-06", bhupura: "ray-02" }),
    rayAdjustments: Object.freeze(Object.fromEntries(colorRegistry.rays.map((ray) => [ray.id, DEFAULT_RAY_ADJUSTMENT]))),
    strokeWidth: 1.6,
    diagramOpacity: 1,
    glowStrength: 1,
    diagramScale: 1,
    backgroundVisible: true,
    exportPixelSize: 1800,
    lotus8: Object.freeze({ profile: "classic", widthScale: 1, heightScale: 1, curvature: 1, rotation: 0 }),
    lotus16: Object.freeze({ profile: "classic", widthScale: 1, heightScale: 1, curvature: 1, rotation: 0 }),
    bindu: Object.freeze({ radius: 5.5, auraRadius: 23, brightness: 1, opacity: 1 }),
    bhupura: Object.freeze({ scale: 1, gateSize: 28, lineCount: 3, lineGap: 8, strokeScale: 1, shape: "stepped" }),
    effects: Object.freeze({ shimmer: false, sparkles: false, pulse: false, flameHalo: false }),
    constructionStage: registry.constructionStages.length,
    layers: Object.freeze(Object.fromEntries(registry.layers.map((layer) => [layer.id, layer.defaultVisible]))),
  });

  let currentProject = normalizeProject(defaultProject);
  let mountedHost = null;
  let guideTimer = null;
  let history = [];
  let historyIndex = -1;
  let inputHistoryTimer = null;
  let selectedAdjustmentRay = "ray-12";

  function clamp(value, min, max) {
    const numeric = Number(value);
    return Math.min(max, Math.max(min, Number.isFinite(numeric) ? numeric : min));
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function normalizeAdjustment(value = {}) {
    return {
      hue: clamp(value.hue ?? 0, -180, 180),
      saturation: clamp(value.saturation ?? 0, -100, 100),
      lightness: clamp(value.lightness ?? 0, -60, 60),
      opacity: clamp(value.opacity ?? 1, 0.15, 1),
    };
  }

  function normalizeLotus(value = {}, fallback = {}) {
    const profile = Object.prototype.hasOwnProperty.call(LOTUS_PROFILES, value.profile) ? value.profile : (fallback.profile || "classic");
    const legacyScale = value.scale ?? fallback.scale ?? 1;
    return {
      profile,
      widthScale: clamp(value.widthScale ?? fallback.widthScale ?? legacyScale, 0.45, 1.8),
      heightScale: clamp(value.heightScale ?? fallback.heightScale ?? legacyScale, 0.45, 1.8),
      curvature: clamp(value.curvature ?? fallback.curvature ?? 1, 0.35, 1.65),
      rotation: clamp(value.rotation ?? fallback.rotation ?? 0, -180, 180),
    };
  }

  function normalizeBindu(value = {}, fallback = {}) {
    return {
      radius: clamp(value.radius ?? fallback.radius ?? 5.5, 1, 24),
      auraRadius: clamp(value.auraRadius ?? fallback.auraRadius ?? 23, 0, 42),
      brightness: clamp(value.brightness ?? fallback.brightness ?? 1, 0.2, 1.8),
      opacity: clamp(value.opacity ?? fallback.opacity ?? 1, 0.1, 1),
    };
  }

  function normalizeBhupura(value = {}, fallback = {}) {
    const shapes = ["stepped", "open", "arched", "tapered"];
    return {
      scale: clamp(value.scale ?? fallback.scale ?? 1, 0.72, 1.38),
      gateSize: clamp(value.gateSize ?? fallback.gateSize ?? 28, 10, 76),
      lineCount: Math.round(clamp(value.lineCount ?? fallback.lineCount ?? 3, 1, 5)),
      lineGap: clamp(value.lineGap ?? fallback.lineGap ?? 8, 3, 16),
      strokeScale: clamp(value.strokeScale ?? fallback.strokeScale ?? 1, 0.4, 3),
      shape: shapes.includes(value.shape) ? value.shape : (shapes.includes(fallback.shape) ? fallback.shape : "stepped"),
    };
  }

  function validRayId(id, fallback) {
    return colorRegistry.rays.some((ray) => ray.id === id) ? id : fallback;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function safeFileName(value, fallback = "sri-yantra-specimen") {
    const normalized = String(value || fallback)
      .normalize("NFKD")
      .replace(/[^a-zA-Z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);
    return normalized || fallback;
  }

  function safeSvgIdPrefix(value, fallback = "sri-export") {
    const normalized = String(value || fallback)
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
    return normalized || fallback;
  }

  function normalizeProject(project = {}) {
    if (project.constructionId && project.constructionId !== registry.constructionStandard.id) {
      throw new Error("This project uses an unrecognized construction standard.");
    }
    const palette = Object.prototype.hasOwnProperty.call(PALETTES, project.palette) ? project.palette : defaultProject.palette;
    const sourceAssignments = project.rayAssignments && typeof project.rayAssignments === "object" ? project.rayAssignments : {};
    const rayAssignments = {
      up: validRayId(sourceAssignments.up, defaultProject.rayAssignments.up),
      down: validRayId(sourceAssignments.down, defaultProject.rayAssignments.down),
      accent: validRayId(sourceAssignments.accent, defaultProject.rayAssignments.accent),
      field: validRayId(sourceAssignments.field, defaultProject.rayAssignments.field),
      bhupura: validRayId(sourceAssignments.bhupura, defaultProject.rayAssignments.bhupura),
    };
    const sourceAdjustments = project.rayAdjustments && typeof project.rayAdjustments === "object" ? project.rayAdjustments : {};
    const rayAdjustments = Object.fromEntries(colorRegistry.rays.map((ray) => [ray.id, normalizeAdjustment(sourceAdjustments[ray.id])]));
    const requestedLayers = project.layers && typeof project.layers === "object" ? project.layers : {};
    const layers = Object.fromEntries(registry.layers.map((layer) => [
      layer.id,
      layer.locked ? true : requestedLayers[layer.id] === undefined ? layer.defaultVisible : Boolean(requestedLayers[layer.id]),
    ]));
    return {
      projectVersion: registry.version,
      constructionId: registry.constructionStandard.id,
      projectName: String(project.projectName || defaultProject.projectName).slice(0, 120),
      palette,
      rayAssignments,
      rayAdjustments,
      strokeWidth: clamp(project.strokeWidth ?? defaultProject.strokeWidth, 0.8, 3.2),
      diagramOpacity: clamp(project.diagramOpacity ?? defaultProject.diagramOpacity, 0.35, 1),
      glowStrength: clamp(project.glowStrength ?? defaultProject.glowStrength, 0, 1.8),
      diagramScale: clamp(project.diagramScale ?? defaultProject.diagramScale, 0.58, 1.32),
      backgroundVisible: project.backgroundVisible === undefined ? defaultProject.backgroundVisible : Boolean(project.backgroundVisible),
      exportPixelSize: Math.round(clamp(project.exportPixelSize ?? defaultProject.exportPixelSize, 800, 3200)),
      lotus8: normalizeLotus(project.lotus8, defaultProject.lotus8),
      lotus16: normalizeLotus(project.lotus16, defaultProject.lotus16),
      bindu: normalizeBindu(project.bindu, defaultProject.bindu),
      bhupura: normalizeBhupura(project.bhupura, defaultProject.bhupura),
      effects: {
        shimmer: Boolean(project.effects?.shimmer),
        sparkles: Boolean(project.effects?.sparkles),
        pulse: Boolean(project.effects?.pulse),
        flameHalo: Boolean(project.effects?.flameHalo),
      },
      constructionStage: Math.round(clamp(project.constructionStage ?? defaultProject.constructionStage, 1, registry.constructionStages.length)),
      layers,
    };
  }

  function sourceTriangleVertices(triangle) {
    return [
      { x: triangle.leftX, y: triangle.baseY },
      { x: triangle.rightX, y: triangle.baseY },
      { x: (triangle.leftX + triangle.rightX) / 2, y: triangle.apexY },
    ];
  }

  function toDisplay(point) {
    return {
      x: DISPLAY_CENTER + (point.x - SOURCE_CENTER) * TRIANGLE_SCALE,
      y: DISPLAY_CENTER + (point.y - SOURCE_CENTER) * TRIANGLE_SCALE,
    };
  }

  function cross(a, b) {
    return a.x * b.y - a.y * b.x;
  }

  function subtract(a, b) {
    return { x: a.x - b.x, y: a.y - b.y };
  }

  function polygonArea(points) {
    let area = 0;
    for (let index = 0; index < points.length; index += 1) {
      const point = points[index];
      const next = points[(index + 1) % points.length];
      area += point.x * next.y - next.x * point.y;
    }
    return area / 2;
  }

  function analyzeArrangement() {
    const segments = registry.primaryTriangles.flatMap((triangle) => {
      const [a, b, c] = sourceTriangleVertices(triangle);
      return [[a, b], [b, c], [c, a]];
    });
    const epsilon = 1e-7;
    const parameters = segments.map(() => [0, 1]);

    for (let first = 0; first < segments.length; first += 1) {
      for (let second = first + 1; second < segments.length; second += 1) {
        const [p, p2] = segments[first];
        const [q, q2] = segments[second];
        const r = subtract(p2, p);
        const s = subtract(q2, q);
        const denominator = cross(r, s);
        if (Math.abs(denominator) < epsilon) continue;
        const qMinusP = subtract(q, p);
        const t = cross(qMinusP, s) / denominator;
        const u = cross(qMinusP, r) / denominator;
        if (t >= -epsilon && t <= 1 + epsilon && u >= -epsilon && u <= 1 + epsilon) {
          parameters[first].push(clamp(t, 0, 1));
          parameters[second].push(clamp(u, 0, 1));
        }
      }
    }

    const vertices = [];
    function vertexId(point) {
      const existing = vertices.findIndex((candidate) => Math.hypot(candidate.x - point.x, candidate.y - point.y) < 1e-5);
      if (existing >= 0) return existing;
      vertices.push(point);
      return vertices.length - 1;
    }

    const edgeSet = new Set();
    segments.forEach(([start, end], segmentIndex) => {
      const values = [...parameters[segmentIndex]]
        .sort((a, b) => a - b)
        .filter((value, index, items) => index === 0 || Math.abs(value - items[index - 1]) > epsilon);
      for (let index = 1; index < values.length; index += 1) {
        const from = values[index - 1];
        const to = values[index];
        if (to - from < epsilon) continue;
        const firstId = vertexId({ x: start.x + (end.x - start.x) * from, y: start.y + (end.y - start.y) * from });
        const secondId = vertexId({ x: start.x + (end.x - start.x) * to, y: start.y + (end.y - start.y) * to });
        edgeSet.add(firstId < secondId ? `${firstId}-${secondId}` : `${secondId}-${firstId}`);
      }
    });

    const edges = [...edgeSet].map((edge) => edge.split("-").map(Number));
    const adjacency = vertices.map(() => []);
    edges.forEach(([a, b]) => {
      adjacency[a].push(b);
      adjacency[b].push(a);
    });
    adjacency.forEach((neighbors, vertexIndex) => neighbors.sort((a, b) => (
      Math.atan2(vertices[a].y - vertices[vertexIndex].y, vertices[a].x - vertices[vertexIndex].x)
      - Math.atan2(vertices[b].y - vertices[vertexIndex].y, vertices[b].x - vertices[vertexIndex].x)
    )));

    const usedDirectedEdges = new Set();
    const boundedFaces = [];
    edges.forEach(([a, b]) => {
      [[a, b], [b, a]].forEach(([startU, startV]) => {
        const startKey = `${startU}>${startV}`;
        if (usedDirectedEdges.has(startKey)) return;
        let u = startU;
        let v = startV;
        const face = [];
        for (let guard = 0; guard < 1000; guard += 1) {
          usedDirectedEdges.add(`${u}>${v}`);
          face.push(u);
          const neighbors = adjacency[v];
          const incomingIndex = neighbors.indexOf(u);
          const next = neighbors[(incomingIndex - 1 + neighbors.length) % neighbors.length];
          u = v;
          v = next;
          if (u === startU && v === startV) break;
        }
        const points = face.map((vertexIndex) => vertices[vertexIndex]);
        if (points.length >= 3 && polygonArea(points) > 1e-5) boundedFaces.push(points);
      });
    });

    return Object.freeze({
      sourceSegments: segments.length,
      vertices: vertices.length,
      splitEdges: edges.length,
      boundedFaces: boundedFaces.length,
      triangularFaces: boundedFaces.filter((face) => face.length === 3).length,
      quadrilateralFaces: boundedFaces.filter((face) => face.length === 4).length,
      otherFaces: boundedFaces.filter((face) => face.length > 4).length,
    });
  }

  const arrangement = analyzeArrangement();

  function validateConstruction() {
    const triangles = registry.primaryTriangles;
    const up = triangles.filter((triangle) => triangle.direction === "up").length;
    const down = triangles.filter((triangle) => triangle.direction === "down").length;
    const ids = triangles.map((triangle) => triangle.id);
    const zeroArea = triangles.filter((triangle) => Math.abs(polygonArea(sourceTriangleVertices(triangle))) < 1e-8).length;
    const symmetryDeviation = Math.max(...triangles.map((triangle) => Math.abs((triangle.leftX + triangle.rightX) / 2 - SOURCE_CENTER)));
    const traditionalTarget = registry.traditionalRegionTotal;
    return Object.freeze({
      constructionId: registry.constructionStandard.id,
      primaryTriangleCount: triangles.length,
      upwardTriangleCount: up,
      downwardTriangleCount: down,
      uniqueTriangleIds: new Set(ids).size === ids.length,
      zeroAreaTriangles: zeroArea,
      bindu: Object.freeze({ x: SOURCE_CENTER, y: SOURCE_CENTER, centered: true }),
      symmetryDeviation,
      arrangement,
      traditionalTarget,
      primaryGeometryPass: triangles.length === 9 && up === 4 && down === 5 && zeroArea === 0 && symmetryDeviation < 1e-6,
      topologyPass: arrangement.triangularFaces === traditionalTarget && arrangement.quadrilateralFaces === 0 && arrangement.otherFaces === 0,
      topologyStatus: arrangement.triangularFaces === traditionalTarget ? "pass" : "hold",
      topologyExplanation: arrangement.triangularFaces === traditionalTarget
        ? "The selected face graph independently resolves to the traditional target."
        : `Literal full-segment subdivision resolves to ${arrangement.triangularFaces} triangular and ${arrangement.quadrilateralFaces} quadrilateral elementary faces; this does not independently prove the traditional ${traditionalTarget}-region teaching count.`,
    });
  }

  const diagnostics = validateConstruction();

  function layerStyle(project, id, stage) {
    const stageAllowsLayer = id === "guides" || stage.layerIds.includes(id);
    return project.layers[id] && stageAllowsLayer ? "" : ' style="display:none"';
  }

  function hexToHsl(hex) {
    const value = String(hex).replace("#", "");
    const r = parseInt(value.slice(0, 2), 16) / 255;
    const g = parseInt(value.slice(2, 4), 16) / 255;
    const b = parseInt(value.slice(4, 6), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return { h, s: s * 100, l: l * 100 };
  }

  function hslToHex({ h, s, l }) {
    const hue = ((h % 360) + 360) % 360;
    const saturation = clamp(s, 0, 100) / 100;
    const lightness = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * lightness - 1)) * saturation;
    const x = c * (1 - Math.abs((hue / 60) % 2 - 1));
    const m = lightness - c / 2;
    let rgb = [0, 0, 0];
    if (hue < 60) rgb = [c, x, 0];
    else if (hue < 120) rgb = [x, c, 0];
    else if (hue < 180) rgb = [0, c, x];
    else if (hue < 240) rgb = [0, x, c];
    else if (hue < 300) rgb = [x, 0, c];
    else rgb = [c, 0, x];
    return `#${rgb.map((part) => Math.round((part + m) * 255).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
  }

  function adjustedColor(hex, adjustment) {
    const hsl = hexToHsl(hex);
    return hslToHex({
      h: hsl.h + adjustment.hue,
      s: hsl.s + adjustment.saturation,
      l: hsl.l + adjustment.lightness,
    });
  }

  function resolveRay(project, assignment) {
    const id = project.rayAssignments[assignment];
    const ray = colorRegistry.getRay(id);
    const adjustment = project.rayAdjustments[id] || DEFAULT_RAY_ADJUSTMENT;
    return {
      id,
      name: ray.name,
      opacity: adjustment.opacity,
      roles: Object.fromEntries(colorRegistry.roleOrder.map((role) => [role, adjustedColor(ray.roles[role], adjustment)])),
    };
  }

  function resolveVisualPalette(project) {
    return {
      up: resolveRay(project, "up"),
      down: resolveRay(project, "down"),
      accent: resolveRay(project, "accent"),
      field: resolveRay(project, "field"),
      bhupura: resolveRay(project, "bhupura"),
    };
  }

  function petalPath(width, height, profileId, curvature = 1) {
    const profile = LOTUS_PROFILES[profileId] || LOTUS_PROFILES.classic;
    const w = width * profile.waist;
    const h = height * profile.top;
    const upper = width * profile.upper * curvature;
    const lower = width * profile.lower * curvature;
    return `M 0 ${-h.toFixed(3)} C ${upper.toFixed(3)} ${(-height * 0.58).toFixed(3)}, ${lower.toFixed(3)} ${(height * 0.5).toFixed(3)}, 0 ${height.toFixed(3)} C ${(-lower).toFixed(3)} ${(height * 0.5).toFixed(3)}, ${(-upper).toFixed(3)} ${(-height * 0.58).toFixed(3)}, 0 ${-h.toFixed(3)} Z`;
  }

  function lotusMarkup(count, radius, width, height, className, settings) {
    const markup = [];
    for (let index = 0; index < count; index += 1) {
      const angle = -90 + settings.rotation + (360 / count) * index;
      const radians = angle * Math.PI / 180;
      const cx = DISPLAY_CENTER + Math.cos(radians) * radius;
      const cy = DISPLAY_CENTER + Math.sin(radians) * radius;
      markup.push(`<path class="${className}" d="${petalPath(width * settings.widthScale, height * settings.heightScale, settings.profile, settings.curvature)}" transform="translate(${cx.toFixed(3)} ${cy.toFixed(3)}) rotate(${(angle + 90).toFixed(3)})" data-lotus-profile="${settings.profile}" />`);
    }
    return markup.join("");
  }

  function bhupuraMarkup(settings) {
    const lines = [];
    Array.from({ length: settings.lineCount }, (_, index) => 28 + index * settings.lineGap).forEach((offset) => {
      const min = offset;
      const max = SVG_SIZE - offset;
      const gate = settings.gateSize;
      lines.push(
        `M ${min} ${min} H ${DISPLAY_CENTER - gate} M ${DISPLAY_CENTER + gate} ${min} H ${max}`,
        `M ${min} ${max} H ${DISPLAY_CENTER - gate} M ${DISPLAY_CENTER + gate} ${max} H ${max}`,
        `M ${min} ${min} V ${DISPLAY_CENTER - gate} M ${min} ${DISPLAY_CENTER + gate} V ${max}`,
        `M ${max} ${min} V ${DISPLAY_CENTER - gate} M ${max} ${DISPLAY_CENTER + gate} V ${max}`,
      );
    });
    const gate = settings.gateSize;
    const inner = 28 + (settings.lineCount - 1) * settings.lineGap;
    const outer = Math.max(8, 28 - settings.lineGap);
    const left = DISPLAY_CENTER - gate;
    const right = DISPLAY_CENTER + gate;
    const shallowLeft = DISPLAY_CENTER - gate * 0.58;
    const shallowRight = DISPLAY_CENTER + gate * 0.58;
    let gatePath = "";
    if (settings.shape === "stepped") {
      gatePath = `M ${left} ${inner} V ${outer} H ${right} V ${inner} M ${left} ${SVG_SIZE - inner} V ${SVG_SIZE - outer} H ${right} V ${SVG_SIZE - inner} M ${inner} ${left} H ${outer} V ${right} H ${inner} M ${SVG_SIZE - inner} ${left} H ${SVG_SIZE - outer} V ${right} H ${SVG_SIZE - inner}`;
    } else if (settings.shape === "arched") {
      gatePath = `M ${left} ${inner} Q ${left} ${outer} ${DISPLAY_CENTER} ${outer} Q ${right} ${outer} ${right} ${inner} M ${left} ${SVG_SIZE - inner} Q ${left} ${SVG_SIZE - outer} ${DISPLAY_CENTER} ${SVG_SIZE - outer} Q ${right} ${SVG_SIZE - outer} ${right} ${SVG_SIZE - inner} M ${inner} ${left} Q ${outer} ${left} ${outer} ${DISPLAY_CENTER} Q ${outer} ${right} ${inner} ${right} M ${SVG_SIZE - inner} ${left} Q ${SVG_SIZE - outer} ${left} ${SVG_SIZE - outer} ${DISPLAY_CENTER} Q ${SVG_SIZE - outer} ${right} ${SVG_SIZE - inner} ${right}`;
    } else if (settings.shape === "tapered") {
      gatePath = `M ${left} ${inner} L ${shallowLeft} ${outer} H ${shallowRight} L ${right} ${inner} M ${left} ${SVG_SIZE - inner} L ${shallowLeft} ${SVG_SIZE - outer} H ${shallowRight} L ${right} ${SVG_SIZE - inner} M ${inner} ${left} L ${outer} ${shallowLeft} V ${shallowRight} L ${inner} ${right} M ${SVG_SIZE - inner} ${left} L ${SVG_SIZE - outer} ${shallowLeft} V ${shallowRight} L ${SVG_SIZE - inner} ${right}`;
    }
    return `<path class="sri-bhupura-lines" d="${lines.join(" ")}" />${gatePath ? `<path class="sri-gates" data-gate-shape="${settings.shape}" d="${gatePath}" />` : ""}`;
  }

  function renderSvg(projectInput = currentProject, instanceId = "sri-export") {
    const project = normalizeProject(projectInput);
    const palette = resolveVisualPalette(project);
    const idPrefix = safeSvgIdPrefix(instanceId);
    const svgIds = {
      title: `${idPrefix}-title`,
      description: `${idPrefix}-description`,
      field: `${idPrefix}-field`,
      bindu: `${idPrefix}-bindu`,
      glow: `${idPrefix}-glow`,
      upStroke: `${idPrefix}-up-stroke`,
      downStroke: `${idPrefix}-down-stroke`,
      lotus8: `${idPrefix}-lotus-8`,
      lotus16: `${idPrefix}-lotus-16`,
    };
    const stage = registry.constructionStages[project.constructionStage - 1];
    const visibleTriangles = new Set(stage.triangleIds);
    const triangleMarkup = (direction) => registry.primaryTriangles.filter((triangle) => triangle.direction === direction && visibleTriangles.has(triangle.id)).map((triangle) => {
      const points = sourceTriangleVertices(triangle).map(toDisplay).map((point) => `${point.x.toFixed(3)},${point.y.toFixed(3)}`).join(" ");
      return `<polygon data-sri-primary="${triangle.id}" data-direction="${triangle.direction}" points="${points}" />`;
    }).join("");
    const guidePoints = registry.primaryTriangles.flatMap((triangle) => sourceTriangleVertices(triangle)).map(toDisplay);
    const guideMarkup = guidePoints.map((point, index) => `<circle cx="${point.x.toFixed(3)}" cy="${point.y.toFixed(3)}" r="2" data-guide-point="${index + 1}" />`).join("");
    const effectClasses = [project.effects.shimmer ? "is-shimmering" : "", project.effects.pulse ? "is-pulsing" : "", project.effects.flameHalo ? "has-flame-halo" : ""].filter(Boolean).join(" ");
    const sparkleMarkup = project.effects.sparkles ? Array.from({ length: 24 }, (_, index) => {
      const angle = index * 15 * Math.PI / 180;
      const radius = 105 + (index % 4) * 31;
      return `<circle class="sri-sparkle" cx="${(250 + Math.cos(angle) * radius).toFixed(2)}" cy="${(250 + Math.sin(angle) * radius).toFixed(2)}" r="${1.2 + (index % 3) * 0.65}" style="animation-delay:${(index % 8) * -0.22}s"/>`;
    }).join("") : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SVG_SIZE} ${SVG_SIZE}" role="img" aria-labelledby="${svgIds.title} ${svgIds.description}" data-sri-generated-version="${registry.version}" data-sri-construction-stage="${project.constructionStage}">
      <title id="${svgIds.title}">Locked Type III Sri Yantra construction specimen</title>
      <desc id="${svgIds.description}">Nine fixed primary triangles, lotus rings, three circles, four-gate Bhupura, and Bindu. The forty-three-region traditional count remains a separately labeled teaching layer pending independent polygon validation.</desc>
      <defs>
        <radialGradient id="${svgIds.field}" cx="50%" cy="48%" r="70%"><stop offset="0" stop-color="${palette.field.roles.structuralTone}"/><stop offset="0.55" stop-color="${palette.field.roles.cosmicDepth}"/><stop offset="1" stop-color="#02030B"/></radialGradient>
        <linearGradient id="${svgIds.upStroke}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${palette.up.roles.sacredEdge}"/><stop offset="0.5" stop-color="${palette.up.roles.livingSeed}"/><stop offset="1" stop-color="${palette.up.roles.whiteFireCore}"/></linearGradient>
        <linearGradient id="${svgIds.downStroke}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${palette.down.roles.whiteFireCore}"/><stop offset="0.5" stop-color="${palette.down.roles.livingSeed}"/><stop offset="1" stop-color="${palette.down.roles.sacredEdge}"/></linearGradient>
        <radialGradient id="${svgIds.lotus8}" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="${palette.up.roles.radiantBloom}"/><stop offset="1" stop-color="${palette.up.roles.livingSeed}"/></radialGradient>
        <radialGradient id="${svgIds.lotus16}" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="${palette.down.roles.radiantBloom}"/><stop offset="1" stop-color="${palette.down.roles.livingSeed}"/></radialGradient>
        <radialGradient id="${svgIds.bindu}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${palette.accent.roles.whiteFireCore}"/><stop offset="0.35" stop-color="${palette.accent.roles.radiantBloom}"/><stop offset="0.7" stop-color="${palette.down.roles.livingSeed}"/><stop offset="1" stop-color="${palette.up.roles.livingSeed}" stop-opacity="0"/></radialGradient>
        <filter id="${svgIds.glow}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${(1.2 + project.glowStrength * 3.2).toFixed(2)}" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <style>@keyframes sriShimmer{0%,100%{opacity:.78}50%{opacity:1}}@keyframes sriPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.018)}}@keyframes sriSparkle{0%,100%{opacity:.12}50%{opacity:1}}.is-shimmering [data-sri-layer="primary"]{animation:sriShimmer 2.6s ease-in-out infinite}.is-pulsing{transform-origin:250px 250px;animation:sriPulse 3.2s ease-in-out infinite}.sri-sparkle{fill:${palette.accent.roles.whiteFireCore};animation:sriSparkle 1.8s ease-in-out infinite}.has-flame-halo [data-sri-layer="lotus16"]{filter:url(#${svgIds.glow})}@media(prefers-reduced-motion:reduce){.is-shimmering [data-sri-layer="primary"],.is-pulsing,.sri-sparkle{animation:none!important}}</style>
      <rect width="500" height="500" rx="30" fill="${project.backgroundVisible ? `url(#${svgIds.field})` : "none"}" />
      <g data-sri-diagram="true" class="${effectClasses}" opacity="${project.diagramOpacity.toFixed(2)}" transform="translate(250 250) scale(${project.diagramScale.toFixed(3)}) translate(-250 -250)">
      <g data-sri-layer="guides"${layerStyle(project, "guides", stage)} stroke="${palette.accent.roles.livingSeed}" stroke-opacity="0.42" fill="${palette.accent.roles.livingSeed}">
        <path d="M 250 38 V 462 M 38 250 H 462" stroke-dasharray="4 8" />
        <circle cx="250" cy="250" r="116" fill="none" stroke-dasharray="3 7" />${guideMarkup}
      </g>
      <g data-sri-layer="bhupura"${layerStyle(project, "bhupura", stage)} transform="translate(250 250) scale(${project.bhupura.scale.toFixed(3)}) translate(-250 -250)" fill="none" stroke="${palette.bhupura.roles.livingSeed}" stroke-opacity="${palette.bhupura.opacity}" stroke-width="${(project.strokeWidth * project.bhupura.strokeScale).toFixed(2)}" stroke-linecap="round">${bhupuraMarkup(project.bhupura)}</g>
      <g data-sri-layer="lotus16"${layerStyle(project, "lotus16", stage)} fill="url(#${svgIds.lotus16})" fill-opacity="0.14" stroke="${palette.down.roles.sacredEdge}" stroke-opacity="${palette.down.opacity}" stroke-width="${Math.max(0.8, project.strokeWidth * 0.75)}">${lotusMarkup(16, 184, 14, 35, "sri-lotus-petal-16", project.lotus16)}</g>
      <g data-sri-layer="lotus8"${layerStyle(project, "lotus8", stage)} fill="url(#${svgIds.lotus8})" fill-opacity="0.16" stroke="${palette.up.roles.sacredEdge}" stroke-opacity="${palette.up.opacity}" stroke-width="${Math.max(0.8, project.strokeWidth * 0.8)}">${lotusMarkup(8, 145, 22, 44, "sri-lotus-petal-8", project.lotus8)}</g>
      <g data-sri-layer="circles"${layerStyle(project, "circles", stage)} fill="none" stroke="${palette.accent.roles.readableAccent}" stroke-opacity="0.66" stroke-width="${Math.max(0.7, project.strokeWidth * 0.65)}">
        <circle cx="250" cy="250" r="126"/><circle cx="250" cy="250" r="163"/><circle cx="250" cy="250" r="211"/>
      </g>
      <g data-sri-layer="primary"${layerStyle(project, "primary", stage)} fill="none" stroke-linejoin="round" stroke-width="${project.strokeWidth}" filter="url(#${svgIds.glow})">
        <g stroke="url(#${svgIds.upStroke})" stroke-opacity="${palette.up.opacity}">${triangleMarkup("up")}</g>
        <g stroke="url(#${svgIds.downStroke})" stroke-opacity="${palette.down.opacity}">${triangleMarkup("down")}</g>
      </g>
      <g data-sri-layer="bindu"${layerStyle(project, "bindu", stage)} opacity="${project.bindu.opacity.toFixed(2)}" filter="url(#${svgIds.glow})"><circle cx="250" cy="250" r="${project.bindu.auraRadius.toFixed(2)}" fill="url(#${svgIds.bindu})" opacity="${Math.min(1, project.bindu.brightness).toFixed(2)}"/><circle cx="250" cy="250" r="${project.bindu.radius.toFixed(2)}" fill="${palette.accent.roles.whiteFireCore}" stroke="${palette.accent.roles.livingSeed}" stroke-width="${Math.max(0.6, project.strokeWidth * 0.7).toFixed(2)}"/></g>
      <g data-sri-effects="sparkles">${sparkleMarkup}</g>
      </g>
    </svg>`;
  }

  function serializeProject(projectInput = currentProject) {
    return `${JSON.stringify(normalizeProject(projectInput), null, 2)}\n`;
  }

  function deserializeProject(text) {
    const parsed = JSON.parse(String(text));
    return normalizeProject(parsed);
  }

  function downloadBlob(blob, fileName) {
    if (!root.document || !root.URL) return false;
    const url = root.URL.createObjectURL(blob);
    const link = root.document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    root.setTimeout(() => root.URL.revokeObjectURL(url), 1000);
    return true;
  }

  async function renderProjectToPngBlob(projectInput = currentProject, pixelSize = 1400) {
    if (!root.document || !root.Image || !root.Blob) throw new Error("PNG export requires a browser canvas.");
    const project = normalizeProject(projectInput);
    const svgBlob = new root.Blob([renderSvg(project, "sri-png-export")], { type: "image/svg+xml;charset=utf-8" });
    const url = root.URL.createObjectURL(svgBlob);
    try {
      const image = await new Promise((resolve, reject) => {
        const candidate = new root.Image();
        candidate.addEventListener("load", () => resolve(candidate), { once: true });
        candidate.addEventListener("error", () => reject(new Error("The generated SVG could not be rendered to PNG.")), { once: true });
        candidate.src = url;
      });
      const canvas = root.document.createElement("canvas");
      canvas.width = pixelSize;
      canvas.height = pixelSize;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, pixelSize, pixelSize);
      return await new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("PNG encoding failed.")), "image/png"));
    } finally {
      root.URL.revokeObjectURL(url);
    }
  }

  function authorityLabel(authorityId) {
    return registry.authorityClasses.find((item) => item.id === authorityId)?.label || authorityId;
  }

  function diagnosticCard(pass, title, body, status = pass ? "PASS" : "HOLD") {
    return `<article class="sri-diagnostic ${pass ? "is-pass" : "is-hold"}"><span>${status}</span><strong>${escapeHtml(title)}</strong><p>${escapeHtml(body)}</p></article>`;
  }

  function fieldNavigation() {
    return registry.studyFields.map((field, index) => {
      const angle = index * 30;
      return `<button type="button" data-sri-field-target="${field.id}" style="--sri-field-position: rotate(${angle}deg) translateY(-10.2rem) rotate(${-angle}deg)"><small>${String(field.displayOrder).padStart(2, "0")}</small><span>${escapeHtml(field.title)}</span></button>`;
    }).join("");
  }

  function fieldCards() {
    return registry.studyFields.map((field) => {
      const reading = registry.fieldReadings[field.id];
      const sourceLinks = reading.sourceIds.map((sourceId) => {
        const source = registry.sources.find((item) => item.id === sourceId);
        if (!source) return "";
        return source.url
          ? `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)} ↗</a>`
          : `<span>${escapeHtml(source.title)} · local</span>`;
      }).join("");
      return `<details id="sri-field-${field.id}" class="sri-field-card" data-authority="${field.authorityId}">
        <summary><span class="sri-field-number">${String(field.displayOrder).padStart(2, "0")}</span><span class="sri-field-heading"><strong>${escapeHtml(field.title)}</strong><small>${escapeHtml(field.summary)}</small></span><span class="sri-authority-chip">${escapeHtml(authorityLabel(field.authorityId))}</span></summary>
        <div class="sri-field-reading">
          <p>${escapeHtml(reading.lead)}</p><p>${escapeHtml(reading.depth)}</p>
          <div><h4>Look for</h4><ul>${reading.lookFor.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
          <blockquote><strong>Reflection</strong><span>${escapeHtml(reading.reflection)}</span></blockquote>
          <footer><strong>Source trail</strong><div>${sourceLinks}</div></footer>
        </div>
      </details>`;
    }).join("");
  }

  function constructionStageButtons() {
    return registry.constructionStages.map((stage) => `<button type="button" data-sri-stage-target="${stage.displayOrder}" aria-label="Stage ${stage.displayOrder}: ${escapeHtml(stage.title)}"><span>${String(stage.displayOrder).padStart(2, "0")}</span><small>${escapeHtml(stage.title)}</small></button>`).join("");
  }

  function presetButtons() {
    return Object.entries(PRESENTATION_PRESETS).map(([id, preset]) => `<button type="button" data-sri-preset="${id}">${escapeHtml(preset.label)}</button>`).join("");
  }

  function rayOptions(selectedId) {
    return colorRegistry.rays.map((ray) => `<option value="${ray.id}" ${ray.id === selectedId ? "selected" : ""}>${String(ray.displayOrder).padStart(2, "0")} · ${escapeHtml(ray.name)}</option>`).join("");
  }

  function lotusProfileOptions(selected) {
    return Object.entries(LOTUS_PROFILES).map(([id, profile]) => `<option value="${id}" ${id === selected ? "selected" : ""}>${escapeHtml(profile.label)}</option>`).join("");
  }

  function rangeTicks(left, middle, right) {
    return `<small class="sri-range-ticks" aria-hidden="true"><span>${escapeHtml(left)}</span><span>${escapeHtml(middle)}</span><span>${escapeHtml(right)}</span></small>`;
  }

  function brightfieldSwatches() {
    return colorRegistry.rays.map((ray) => `<button type="button" class="sri-ray-swatch ${ray.id === selectedAdjustmentRay ? "is-active" : ""}" data-sri-select-adjust-ray="${ray.id}" style="--ray-seed:${ray.seed}" title="${escapeHtml(ray.name)}"><span>${String(ray.displayOrder).padStart(2, "0")}</span></button>`).join("");
  }

  function selectedRayAdjustmentMarkup() {
    const ray = colorRegistry.getRay(selectedAdjustmentRay);
    const adjustment = currentProject.rayAdjustments[selectedAdjustmentRay] || DEFAULT_RAY_ADJUSTMENT;
    const assignedRoles = Object.entries(currentProject.rayAssignments).filter(([, rayId]) => rayId === ray.id).map(([role]) => role);
    return `<div class="sri-ray-adjuster" data-sri-ray-adjuster>
      <header><div><small>Selected convergence</small><strong>${String(ray.displayOrder).padStart(2, "0")} · ${escapeHtml(ray.name)}</strong></div><button type="button" data-sri-reset-ray="${ray.id}">Reset ray</button></header>
      <div class="sri-role-strip">${colorRegistry.roleOrder.map((role) => `<span data-sri-role-color="${role}" style="--role-color:${adjustedColor(ray.roles[role], adjustment)}" title="${escapeHtml(colorRegistry.roleLabels[role])}"></span>`).join("")}</div>
      <div class="sri-adjustment-grid">
        <label><span>Hue · <b data-sri-adjust-value="hue">${Math.round(adjustment.hue)}°</b></span><input type="range" min="-180" max="180" step="1" value="${adjustment.hue}" data-sri-ray-adjust="hue"/>${rangeTicks("-180°", "0°", "+180°")}</label>
        <label><span>Saturation · <b data-sri-adjust-value="saturation">${Math.round(adjustment.saturation)}</b></span><input type="range" min="-100" max="100" step="1" value="${adjustment.saturation}" data-sri-ray-adjust="saturation"/>${rangeTicks("-100", "0", "+100")}</label>
        <label><span>Lightness · <b data-sri-adjust-value="lightness">${Math.round(adjustment.lightness)}</b></span><input type="range" min="-60" max="60" step="1" value="${adjustment.lightness}" data-sri-ray-adjust="lightness"/>${rangeTicks("-60", "0", "+60")}</label>
        <label><span>Opacity · <b data-sri-adjust-value="opacity">${Math.round(adjustment.opacity * 100)}%</b></span><input type="range" min="0.15" max="1" step="0.05" value="${adjustment.opacity}" data-sri-ray-adjust="opacity"/>${rangeTicks("15", "55", "100")}</label>
      </div>
      <div class="sri-ray-use"><span>${assignedRoles.length ? `Visible in: ${assignedRoles.join(", ")}` : "Not currently assigned; choose a destination to see adjustments."}</span>${["up", "down", "accent", "field", "bhupura"].map((role) => `<button type="button" data-sri-use-ray="${role}">Use for ${role}</button>`).join("")}</div>
      <p>These adjustments live only in this project. The canonical seven-role convergence remains unchanged.</p>
    </div>`;
  }

  function lotusEditorFieldset(lotusId, title) {
    const lotus = currentProject[lotusId];
    return `<fieldset><legend>${escapeHtml(title)}</legend><label><span>Profile</span><select data-sri-lotus-profile="${lotusId}">${lotusProfileOptions(lotus.profile)}</select></label>
      <label><span>Width</span><input type="range" min="0.45" max="1.8" step="0.01" value="${lotus.widthScale}" data-sri-lotus-width="${lotusId}"/>${rangeTicks("45", "100", "180")}</label>
      <label><span>Height</span><input type="range" min="0.45" max="1.8" step="0.01" value="${lotus.heightScale}" data-sri-lotus-height="${lotusId}"/>${rangeTicks("45", "100", "180")}</label>
      <label><span>Curvature</span><input type="range" min="0.35" max="1.65" step="0.01" value="${lotus.curvature}" data-sri-lotus-curvature="${lotusId}"/>${rangeTicks("35", "100", "165")}</label>
      <label><span>Rotation</span><input type="range" min="-180" max="180" step="1" value="${lotus.rotation}" data-sri-lotus-rotation="${lotusId}"/>${rangeTicks("-180Â°", "0Â°", "+180Â°")}</label></fieldset>`;
  }

  function shapeControlMarkup() {
    return `<section class="sri-form-editor"><header><strong>Scale, Bindu, and Bhupura</strong><small>All controls change presentation only; center and parent coordinates remain fixed.</small></header>
      <label><span>Whole Sri presentation scale</span><input type="range" min="0.58" max="1.32" step="0.01" value="${currentProject.diagramScale}" data-sri-diagram-scale/>${rangeTicks("58", "100", "132")}</label>
      <div class="sri-form-grid"><fieldset><legend>Bindu light</legend>
        <label><span>Center dot</span><input type="range" min="1" max="24" step="0.5" value="${currentProject.bindu.radius}" data-sri-bindu="radius"/>${rangeTicks("1", "12", "24")}</label>
        <label><span>Aura diameter</span><input type="range" min="0" max="42" step="1" value="${currentProject.bindu.auraRadius}" data-sri-bindu="auraRadius"/>${rangeTicks("0", "21", "42")}</label>
        <label><span>Brightness</span><input type="range" min="0.2" max="1.8" step="0.05" value="${currentProject.bindu.brightness}" data-sri-bindu="brightness"/>${rangeTicks("20", "100", "180")}</label>
        <label><span>Opacity</span><input type="range" min="0.1" max="1" step="0.05" value="${currentProject.bindu.opacity}" data-sri-bindu="opacity"/>${rangeTicks("10", "55", "100")}</label></fieldset>
        <fieldset><legend>Bhupura gates</legend>
        <label><span>Gate shape</span><select data-sri-bhupura="shape"><option value="stepped">Stepped</option><option value="open">Open threshold</option><option value="arched">Arched study</option><option value="tapered">Tapered study</option></select></label>
        <label><span>Outer distance</span><input type="range" min="0.72" max="1.38" step="0.01" value="${currentProject.bhupura.scale}" data-sri-bhupura="scale"/>${rangeTicks("72", "100", "138")}</label>
        <label><span>Gate opening</span><input type="range" min="10" max="76" step="1" value="${currentProject.bhupura.gateSize}" data-sri-bhupura="gateSize"/>${rangeTicks("10", "43", "76")}</label>
        <label><span>Line count</span><input type="range" min="1" max="5" step="1" value="${currentProject.bhupura.lineCount}" data-sri-bhupura="lineCount"/>${rangeTicks("1", "3", "5")}</label>
        <label><span>Line gap</span><input type="range" min="3" max="16" step="1" value="${currentProject.bhupura.lineGap}" data-sri-bhupura="lineGap"/>${rangeTicks("3", "9", "16")}</label>
        <label><span>Line weight</span><input type="range" min="0.4" max="3" step="0.1" value="${currentProject.bhupura.strokeScale}" data-sri-bhupura="strokeScale"/>${rangeTicks("40", "170", "300")}</label></fieldset></div></section>`;
  }

  function effectsMarkup() {
    return `<fieldset class="sri-effects"><legend>Live Brightfield effects</legend><div>${[["shimmer", "Shimmer"], ["sparkles", "Stardust"], ["pulse", "Breathing pulse"], ["flameHalo", "Flame halo"]].map(([id, label]) => `<label><input type="checkbox" data-sri-effect="${id}" ${currentProject.effects[id] ? "checked" : ""}/><span>${label}</span></label>`).join("")}</div><small>Animated only in compatible previews; reduced-motion settings suppress movement. Static PNG export captures one frame.</small></fieldset>`;
  }

  function sourceCards() {
    return registry.sources.map((source) => `<article class="sri-source-card" data-authority="${source.authorityId}">
      <span>${escapeHtml(authorityLabel(source.authorityId))} · ${escapeHtml(source.status)}</span>
      <h3>${escapeHtml(source.title)}</h3><p>${escapeHtml(source.author)} · ${source.year}</p><small>${escapeHtml(source.use)}</small>
      ${source.url ? `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">Open source trail ↗</a>` : `<em>Local working source; no public link.</em>`}
    </article>`).join("");
  }

  function layerControls() {
    return registry.layers.map((layer) => `<label class="sri-layer-control ${layer.locked ? "is-locked" : ""}">
      <input type="checkbox" data-sri-layer-toggle="${layer.id}" ${currentProject.layers[layer.id] ? "checked" : ""} ${layer.locked ? "disabled" : ""}/>
      <span>${escapeHtml(layer.label)}</span><small>${layer.locked ? "locked" : "presentation only"}</small>
    </label>`).join("");
  }

  function resetHistory() {
    history = [serializeProject(currentProject)];
    historyIndex = 0;
    updateHistoryButtons();
  }

  function recordHistory() {
    const serialized = serializeProject(currentProject);
    if (history[historyIndex] === serialized) return;
    history = history.slice(0, historyIndex + 1);
    history.push(serialized);
    if (history.length > 80) history.shift();
    historyIndex = history.length - 1;
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    const undo = mountedHost?.querySelector('[data-sri-history="undo"]');
    const redo = mountedHost?.querySelector('[data-sri-history="redo"]');
    if (undo) undo.disabled = historyIndex <= 0;
    if (redo) redo.disabled = historyIndex < 0 || historyIndex >= history.length - 1;
  }

  function restoreHistory(nextIndex) {
    if (nextIndex < 0 || nextIndex >= history.length) return;
    historyIndex = nextIndex;
    currentProject = deserializeProject(history[historyIndex]);
    replaceSelectedRayAdjuster();
    syncControls();
    renderProject();
    updateHistoryButtons();
    setStatus(historyIndex === nextIndex ? "Reversible project step restored. Protected geometry did not change." : "Project restored.", "success");
  }

  function scheduleHistory() {
    if (inputHistoryTimer) root.clearTimeout(inputHistoryTimer);
    inputHistoryTimer = root.setTimeout(() => {
      inputHistoryTimer = null;
      recordHistory();
    }, 180);
  }

  function renderProject() {
    mountedHost?.querySelectorAll("[data-sri-specimen-output]").forEach((output, index) => {
      output.innerHTML = renderSvg(currentProject, `sri-live-${index + 1}`);
    });
    mountedHost?.querySelectorAll("[data-sri-stroke-value]").forEach((node) => { node.textContent = currentProject.strokeWidth.toFixed(1); });
    mountedHost?.querySelectorAll("[data-sri-opacity-value]").forEach((node) => { node.textContent = `${Math.round(currentProject.diagramOpacity * 100)}%`; });
    mountedHost?.querySelectorAll("[data-sri-glow-value]").forEach((node) => { node.textContent = `${Math.round(currentProject.glowStrength * 100)}%`; });
    updateSelectedRayAdjuster();
    mountedHost?.querySelectorAll("[data-sri-select-adjust-ray]").forEach((button) => button.classList.toggle("is-active", button.dataset.sriSelectAdjustRay === selectedAdjustmentRay));
    renderConstructionStage();
    updateHistoryButtons();
  }

  function replaceSelectedRayAdjuster() {
    const adjuster = mountedHost?.querySelector("[data-sri-ray-adjuster]");
    if (adjuster) adjuster.outerHTML = selectedRayAdjustmentMarkup();
  }

  function updateSelectedRayAdjuster() {
    if (!mountedHost) return;
    const ray = colorRegistry.getRay(selectedAdjustmentRay);
    const adjustment = currentProject.rayAdjustments[selectedAdjustmentRay] || DEFAULT_RAY_ADJUSTMENT;
    mountedHost.querySelectorAll("[data-sri-role-color]").forEach((swatch) => {
      const role = swatch.dataset.sriRoleColor;
      if (ray.roles[role]) swatch.style.setProperty("--role-color", adjustedColor(ray.roles[role], adjustment));
    });
    ["hue", "saturation", "lightness", "opacity"].forEach((property) => {
      const value = mountedHost.querySelector(`[data-sri-adjust-value="${property}"]`);
      if (!value) return;
      value.textContent = property === "hue" ? `${Math.round(adjustment[property])}°` : property === "opacity" ? `${Math.round(adjustment[property] * 100)}%` : String(Math.round(adjustment[property]));
    });
  }

  function renderConstructionStage() {
    if (!mountedHost) return;
    const stage = registry.constructionStages[currentProject.constructionStage - 1];
    mountedHost.querySelectorAll("[data-sri-stage-target]").forEach((button) => {
      const active = Number(button.dataset.sriStageTarget) === currentProject.constructionStage;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-current", active ? "step" : "false");
    });
    const number = mountedHost.querySelector("[data-sri-stage-number]");
    const title = mountedHost.querySelector("[data-sri-stage-title]");
    const explanation = mountedHost.querySelector("[data-sri-stage-explanation]");
    if (number) number.textContent = `${String(stage.displayOrder).padStart(2, "0")} / ${registry.constructionStages.length}`;
    if (title) title.textContent = stage.title;
    if (explanation) explanation.textContent = stage.explanation;
    const previous = mountedHost.querySelector('[data-sri-stage-action="previous"]');
    const next = mountedHost.querySelector('[data-sri-stage-action="next"]');
    if (previous) previous.disabled = currentProject.constructionStage <= 1;
    if (next) next.disabled = currentProject.constructionStage >= registry.constructionStages.length;
  }

  function setStatus(message, tone = "neutral") {
    const status = mountedHost?.querySelector("[data-sri-project-status]");
    if (!status) return;
    status.textContent = message;
    status.dataset.tone = tone;
  }

  function syncControls() {
    if (!mountedHost) return;
    const name = mountedHost.querySelector("[data-sri-project-name]");
    if (name) name.value = currentProject.projectName;
    const palette = mountedHost.querySelector("[data-sri-palette]");
    if (palette) palette.value = currentProject.palette;
    const stroke = mountedHost.querySelector("[data-sri-stroke]");
    if (stroke) stroke.value = String(currentProject.strokeWidth);
    const opacity = mountedHost.querySelector("[data-sri-opacity]");
    if (opacity) opacity.value = String(currentProject.diagramOpacity);
    const glow = mountedHost.querySelector("[data-sri-glow]");
    if (glow) glow.value = String(currentProject.glowStrength);
    const diagramScale = mountedHost.querySelector("[data-sri-diagram-scale]");
    if (diagramScale) diagramScale.value = String(currentProject.diagramScale);
    const background = mountedHost.querySelector("[data-sri-background]");
    if (background) background.checked = currentProject.backgroundVisible;
    const pixelSize = mountedHost.querySelector("[data-sri-export-size]");
    if (pixelSize) pixelSize.value = String(currentProject.exportPixelSize);
    Object.entries(currentProject.rayAssignments).forEach(([assignment, rayId]) => {
      const select = mountedHost.querySelector(`[data-sri-ray-assignment="${assignment}"]`);
      if (select) select.value = rayId;
    });
    ["lotus8", "lotus16"].forEach((lotusId) => {
      const settings = currentProject[lotusId];
      const profile = mountedHost.querySelector(`[data-sri-lotus-profile="${lotusId}"]`);
      const width = mountedHost.querySelector(`[data-sri-lotus-width="${lotusId}"]`);
      const height = mountedHost.querySelector(`[data-sri-lotus-height="${lotusId}"]`);
      const curvature = mountedHost.querySelector(`[data-sri-lotus-curvature="${lotusId}"]`);
      const rotation = mountedHost.querySelector(`[data-sri-lotus-rotation="${lotusId}"]`);
      if (profile) profile.value = settings.profile;
      if (width) width.value = String(settings.widthScale);
      if (height) height.value = String(settings.heightScale);
      if (curvature) curvature.value = String(settings.curvature);
      if (rotation) rotation.value = String(settings.rotation);
    });
    ["radius", "auraRadius", "brightness", "opacity"].forEach((property) => {
      const control = mountedHost.querySelector(`[data-sri-bindu="${property}"]`);
      if (control) control.value = String(currentProject.bindu[property]);
    });
    ["scale", "gateSize", "lineCount", "lineGap", "strokeScale", "shape"].forEach((property) => {
      const control = mountedHost.querySelector(`[data-sri-bhupura="${property}"]`);
      if (control) control.value = String(currentProject.bhupura[property]);
    });
    Object.entries(currentProject.effects).forEach(([effect, enabled]) => {
      const control = mountedHost.querySelector(`[data-sri-effect="${effect}"]`);
      if (control) control.checked = enabled;
    });
    registry.layers.forEach((layer) => {
      const control = mountedHost.querySelector(`[data-sri-layer-toggle="${layer.id}"]`);
      if (control) control.checked = currentProject.layers[layer.id];
    });
    renderConstructionStage();
  }

  function stopGuide(message = "Guided construction paused.") {
    if (guideTimer) root.clearInterval(guideTimer);
    guideTimer = null;
    const play = mountedHost?.querySelector('[data-sri-stage-action="play"]');
    const pause = mountedHost?.querySelector('[data-sri-stage-action="pause"]');
    if (play) play.disabled = false;
    if (pause) pause.disabled = true;
    if (message) setStatus(message);
  }

  function setConstructionStage(stageNumber, announce = true) {
    currentProject.constructionStage = Math.round(clamp(stageNumber, 1, registry.constructionStages.length));
    renderProject();
    if (announce) {
      const stage = registry.constructionStages[currentProject.constructionStage - 1];
      setStatus(`Stage ${stage.displayOrder}: ${stage.title}.`, "success");
    }
  }

  function playGuide() {
    if (root.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      setStatus("Automatic construction is off because reduced motion is enabled. Previous and Next remain available.");
      return;
    }
    stopGuide("");
    if (currentProject.constructionStage >= registry.constructionStages.length) setConstructionStage(1, false);
    const play = mountedHost?.querySelector('[data-sri-stage-action="play"]');
    const pause = mountedHost?.querySelector('[data-sri-stage-action="pause"]');
    if (play) play.disabled = true;
    if (pause) pause.disabled = false;
    setStatus("Guided construction is playing. Pause or Stop remains available.", "success");
    guideTimer = root.setInterval(() => {
      if (currentProject.constructionStage >= registry.constructionStages.length) {
        stopGuide("Guided construction completed and returned to the full specimen.");
        return;
      }
      setConstructionStage(currentProject.constructionStage + 1, false);
    }, 1250);
  }

  function applyPreset(presetId) {
    const preset = PRESENTATION_PRESETS[presetId];
    if (!preset) return;
    currentProject.rayAssignments = { ...currentProject.rayAssignments, ...clone(preset.rays), bhupura: preset.rays.bhupura || preset.rays.accent };
    currentProject.strokeWidth = preset.strokeWidth;
    currentProject.diagramOpacity = preset.diagramOpacity;
    currentProject.glowStrength = preset.glowStrength;
    currentProject.lotus8 = normalizeLotus(preset.lotus8, defaultProject.lotus8);
    currentProject.lotus16 = normalizeLotus(preset.lotus16, defaultProject.lotus16);
    currentProject.layers.guides = preset.guides;
    recordHistory();
    syncControls();
    renderProject();
    setStatus(`${preset.label} presentation applied. Protected geometry did not change.`, "success");
  }

  function mount(host, chamber) {
    if (!host || !chamber) return false;
    mountedHost = host;
    const authorityLegend = registry.authorityClasses.map((item) => `<span data-authority="${item.id}" title="${escapeHtml(item.boundary)}">${escapeHtml(item.label)}</span>`).join("");
    host.innerHTML = `<div class="sri-yantra-chamber">
      <button type="button" class="classroom-return" data-classroom-return>← Return to all ${root.SVOBODAVERSE_CLASSROOM?.counts?.chambers || 23} chambers</button>
      <header class="sri-hero">
        <div><p class="classroom-kicker">Sacred Geometry / Chamber 23 / Dynamic Studio V0.3A</p><h1 id="classroom-title">${escapeHtml(registry.canonicalName)}</h1><p>Sri Yantra remains the primary form: one sourced foundation, one guided locked construction, and one honest boundary between mathematics, tradition, and Svobodaverse adaptation.</p></div>
        <aside><strong>9</strong><span>fixed parent triangles</span><small>4 upward · 5 downward · local deterministic output</small></aside>
      </header>
      <section class="sri-authority-legend" aria-label="Knowledge authority labels"><strong>Keep the kinds of knowing visible</strong><div>${authorityLegend}</div></section>
      <section class="sri-foundation-grid">
        <div class="sri-wheel-panel"><div class="sri-field-wheel" aria-label="Twelvefold Sri Chamber navigation"><div data-sri-specimen-output>${renderSvg(currentProject, "sri-live-1")}</div>${fieldNavigation()}</div><p>Choose a numbered field or continue through the readable twelve-card path below.</p></div>
        <div class="sri-foundation-copy"><p class="classroom-panel-label">The first complete breath</p><h2>Center, construction, context, return</h2><p>The diagram is not treated as decoration alone. Its parent geometry is reproducible; its cultural and contemplative meanings remain source-labeled; and Boda's Center Stack is named as a Svobodaverse adaptation rather than historical Sri tradition.</p>
          <div class="sri-count-map"><strong>Traditional teaching count</strong>${registry.traditionalRegionTeachingCount.map((item) => `<span>${item.count}</span>`).join("<b>+</b>")}<b>=</b><span>${registry.traditionalRegionTotal}</span><small>14 + 10 + 10 + 8 + 1 is registered as a traditional avarana count. Individual 43-region coloring remains on HOLD pending verified face enumeration.</small></div>
          <article class="sri-center-stack"><span>Svobodaverse adaptation</span><h3>Bindu ↔ White-Fire Center</h3><p>First Breath enters through the center; HeartStone offers context; the Cosmic Clock and Ascension Spiral remain future linked lenses. This crosswalk belongs to Boda's architecture.</p></article>
        </div>
      </section>
      <section class="sri-guided-construction" aria-labelledby="sri-guide-title">
        <header><div><p class="classroom-panel-label">Guided construction · twelve stages</p><h2 id="sri-guide-title">Build from Bindu, one reviewed relationship at a time</h2><p>The sequence changes only what is revealed. It never rewrites the nine protected parent triangles.</p></div><span>LOCAL · REVERSIBLE · STOPPABLE</span></header>
        <div class="sri-guide-layout">
          <div class="sri-guide-preview" data-sri-specimen-output>${renderSvg(currentProject, "sri-live-2")}</div>
          <div class="sri-guide-console">
            <div class="sri-stage-readout" aria-live="polite"><span data-sri-stage-number>12 / 12</span><h3 data-sri-stage-title>Complete the enclosure and return</h3><p data-sri-stage-explanation>The three-line Bhupura and four gates complete the bounded visual specimen.</p></div>
            <div class="sri-stage-actions"><button type="button" data-sri-stage-action="previous">Previous</button><button type="button" data-sri-stage-action="play">Play sequence</button><button type="button" data-sri-stage-action="pause" disabled>Pause</button><button type="button" data-sri-stage-action="next">Next</button><button type="button" data-sri-stage-action="complete">Show complete</button></div>
            <div class="sri-stage-rail" aria-label="Choose a construction stage">${constructionStageButtons()}</div>
          </div>
        </div>
      </section>
      <section class="sri-twelvefold"><header><p class="classroom-panel-label">Twelvefold Chamber atlas</p><h2>Twelve expandable study fields, one primary form</h2><p>Open any field for its deeper reading, observation guide, reflection, and source trail.</p></header><div>${fieldCards()}</div></section>
      <section class="sri-construction-lab" aria-labelledby="sri-lab-title">
        <header><div><p class="classroom-panel-label">Sri Yantra Dynamic Studio V0.3A</p><h2 id="sri-lab-title">See every presentation change before saving</h2><p>Twelve seven-role Brightfield convergences, twenty lotus profiles, Bindu light, gates, scale, and bounded motion change presentation only. The nine source triangles and exact center cannot be edited.</p></div><div class="sri-lab-header-actions"><button type="button" data-sri-fullscreen>Full-screen studio</button><span>LOCAL · REVERSIBLE · NO AI</span></div></header>
        <div class="sri-lab-layout">
          <div class="sri-lab-controls">
            <label class="sri-project-name"><span>Project name</span><input type="text" data-sri-project-name maxlength="120" value="${escapeHtml(currentProject.projectName)}"/></label>
            <div class="sri-history-actions"><button type="button" data-sri-history="undo" disabled>Undo</button><button type="button" data-sri-history="redo" disabled>Redo</button><span>Project edits only · geometry stays locked</span></div>
            <div class="sri-presets"><strong>Named presentation centers</strong><div>${presetButtons()}</div></div>
            <fieldset class="sri-ray-assignments"><legend>Brightfield convergence assignments</legend><div><label><span>Upward triangles</span><select data-sri-ray-assignment="up">${rayOptions(currentProject.rayAssignments.up)}</select></label><label><span>Downward triangles</span><select data-sri-ray-assignment="down">${rayOptions(currentProject.rayAssignments.down)}</select></label><label><span>Bindu</span><select data-sri-ray-assignment="accent">${rayOptions(currentProject.rayAssignments.accent)}</select></label><label><span>Cosmic field</span><select data-sri-ray-assignment="field">${rayOptions(currentProject.rayAssignments.field)}</select></label><label><span>Bhupura & gates</span><select data-sri-ray-assignment="bhupura">${rayOptions(currentProject.rayAssignments.bhupura)}</select></label></div></fieldset>
            <section class="sri-convergence-editor"><header><div><strong>Twelve-ray convergence editor</strong><small>Choose a ray, then adjust its project copy.</small></div><span>7 roles each</span></header><div class="sri-ray-swatches">${brightfieldSwatches()}</div>${selectedRayAdjustmentMarkup()}</section>
            <section class="sri-lotus-editor"><header><strong>Lotus presentation profiles</strong><small>Twenty shapes with independent width, height, curvature, and rotation</small></header><div>${lotusEditorFieldset("lotus8", "Eight-petal ring")}${lotusEditorFieldset("lotus16", "Sixteen-petal ring")}</div></section>
            ${shapeControlMarkup()}
            ${effectsMarkup()}
            <div class="sri-presentation-controls"><label><span>Line weight · <b data-sri-stroke-value>${currentProject.strokeWidth.toFixed(1)}</b></span><input type="range" min="0.8" max="3.2" step="0.1" value="${currentProject.strokeWidth}" data-sri-stroke/>${rangeTicks("0.8", "2.0", "3.2")}</label><label><span>Diagram opacity · <b data-sri-opacity-value>${Math.round(currentProject.diagramOpacity * 100)}%</b></span><input type="range" min="0.35" max="1" step="0.05" value="${currentProject.diagramOpacity}" data-sri-opacity/>${rangeTicks("35", "70", "100")}</label><label><span>Radiant glow · <b data-sri-glow-value>${Math.round(currentProject.glowStrength * 100)}%</b></span><input type="range" min="0" max="1.8" step="0.05" value="${currentProject.glowStrength}" data-sri-glow/>${rangeTicks("0", "90", "180")}</label></div>
            <label class="sri-background-toggle"><input type="checkbox" data-sri-background ${currentProject.backgroundVisible ? "checked" : ""}/><span>Include cosmic field background</span><small>Turn off for a transparent SVG or PNG.</small></label>
            <fieldset><legend>Separate visual layers</legend><div>${layerControls()}</div></fieldset>
            <div class="sri-export-settings"><label><span>PNG size</span><select data-sri-export-size><option value="1000">1000 × 1000</option><option value="1800">1800 × 1800</option><option value="2400">2400 × 2400</option><option value="3200">3200 × 3200</option></select></label><small>All exports are created locally only after you press a save button.</small></div>
            <div class="sri-export-actions"><button type="button" data-sri-export="svg">Save local SVG</button><button type="button" data-sri-export="png">Save local PNG</button><button type="button" data-sri-export="json">Save project JSON</button><button type="button" data-sri-export="palette">Save palette JSON</button><label class="sri-open-project"><span>Open project JSON</span><input type="file" accept="application/json,.json" data-sri-open-project/></label><button type="button" data-sri-reset-project>Reset specimen</button></div>
            <p class="sri-project-status" data-sri-project-status data-tone="neutral">Ready. No file is created until you choose an export action.</p>
          </div>
          <div class="sri-studio-side"><section class="sri-live-preview"><header><div><small>Dedicated live preview</small><strong>Review before export</strong></div><button type="button" data-sri-fullscreen>Full screen</button><span>LIVE · LOCAL</span></header><div data-sri-specimen-output>${renderSvg(currentProject, "sri-live-studio")}</div></section><div class="sri-diagnostics"><h3>Construction diagnostics</h3>${diagnosticCard(diagnostics.primaryTriangleCount === 9, "Nine intended parent triangles", `${diagnostics.primaryTriangleCount} fixed coordinate triangles are registered.`)}${diagnosticCard(diagnostics.upwardTriangleCount === 4 && diagnostics.downwardTriangleCount === 5, "Four-up / five-down orientation", `${diagnostics.upwardTriangleCount} upward and ${diagnostics.downwardTriangleCount} downward triangles.`)}${diagnosticCard(diagnostics.primaryGeometryPass, "Degeneracy, identity, center, and symmetry", `Zero-area triangles: ${diagnostics.zeroAreaTriangles}. Maximum center-line deviation: ${diagnostics.symmetryDeviation.toExponential(2)}.`)}${diagnosticCard(diagnostics.topologyPass, "Forty-three-region topology gate", diagnostics.topologyExplanation)}<p>The HOLD is protective: individual 43-region coloring is not enabled until the face graph is independently verified.</p></div></div>
        </div>
      </section>
      <section class="sri-sources"><header><p class="classroom-panel-label">Source cabinet</p><h2>Open the construction and context trail</h2></header><div>${sourceCards()}</div></section>
      <section class="classroom-boundary-grid sri-boundaries"><article><strong>Knowledge boundary</strong><p>${escapeHtml(registry.boundaries.knowledge)}</p></article><article><strong>Construction boundary</strong><p>${escapeHtml(registry.boundaries.construction)}</p></article><article><strong>Action boundary</strong><p>${escapeHtml(registry.boundaries.action)}</p></article><article><strong>Parked work</strong><p>${escapeHtml(registry.boundaries.future)}</p></article></section>
      <button type="button" class="classroom-return classroom-return-bottom" data-classroom-return>Return to the Classroom Gateway</button>
    </div>`;
    syncControls();
    renderProject();
    resetHistory();
    return true;
  }

  function unmount() {
    stopGuide("");
    mountedHost = null;
  }

  async function handleExport(kind) {
    currentProject.projectName = mountedHost?.querySelector("[data-sri-project-name]")?.value?.trim() || defaultProject.projectName;
    const baseName = safeFileName(currentProject.projectName);
    try {
      if (kind === "svg") downloadBlob(new root.Blob([renderSvg(currentProject, "sri-svg-export")], { type: "image/svg+xml;charset=utf-8" }), `${baseName}.svg`);
      else if (kind === "json") downloadBlob(new root.Blob([serializeProject(currentProject)], { type: "application/json;charset=utf-8" }), `${baseName}.json`);
      else if (kind === "png") downloadBlob(await renderProjectToPngBlob(currentProject, currentProject.exportPixelSize), `${baseName}-${currentProject.exportPixelSize}px.png`);
      else if (kind === "palette") {
        const paletteExport = {
          format: "svobodaverse-brightfield-project-palette",
          version: colorRegistry.version,
          source: colorRegistry.sourceLabel,
          assignments: currentProject.rayAssignments,
          reversibleAdjustments: currentProject.rayAdjustments,
          canonicalRays: colorRegistry.rays,
        };
        downloadBlob(new root.Blob([`${JSON.stringify(paletteExport, null, 2)}\n`], { type: "application/json;charset=utf-8" }), `${baseName}-brightfield-palette.json`);
      }
      else return;
      setStatus(`${kind.toUpperCase()} prepared locally. Your browser's save/download path now controls the file.`, "success");
    } catch (error) {
      setStatus(error.message || String(error), "error");
    }
  }

  if (root.document) {
    root.document.addEventListener("click", (event) => {
      const fieldTarget = event.target.closest("[data-sri-field-target]");
      if (fieldTarget) {
        const field = root.document.querySelector(`#sri-field-${fieldTarget.dataset.sriFieldTarget}`);
        if (field) field.open = true;
        field?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      const stageTarget = event.target.closest("[data-sri-stage-target]");
      if (stageTarget) {
        stopGuide("");
        setConstructionStage(Number(stageTarget.dataset.sriStageTarget));
        return;
      }
      const stageAction = event.target.closest("[data-sri-stage-action]");
      if (stageAction) {
        const action = stageAction.dataset.sriStageAction;
        if (action === "play") playGuide();
        else if (action === "pause") stopGuide();
        else if (action === "previous") { stopGuide(""); setConstructionStage(currentProject.constructionStage - 1); }
        else if (action === "next") { stopGuide(""); setConstructionStage(currentProject.constructionStage + 1); }
        else if (action === "complete") { stopGuide(""); setConstructionStage(registry.constructionStages.length); }
        return;
      }
      const presetTarget = event.target.closest("[data-sri-preset]");
      if (presetTarget) {
        stopGuide("");
        applyPreset(presetTarget.dataset.sriPreset);
        return;
      }
      const selectRay = event.target.closest("[data-sri-select-adjust-ray]");
      if (selectRay) {
        selectedAdjustmentRay = validRayId(selectRay.dataset.sriSelectAdjustRay, defaultProject.rayAssignments.up);
        replaceSelectedRayAdjuster();
        renderProject();
        return;
      }
      const resetRay = event.target.closest("[data-sri-reset-ray]");
      if (resetRay) {
        const rayId = validRayId(resetRay.dataset.sriResetRay, defaultProject.rayAssignments.up);
        currentProject.rayAdjustments[rayId] = normalizeAdjustment(DEFAULT_RAY_ADJUSTMENT);
        recordHistory();
        replaceSelectedRayAdjuster();
        renderProject();
        setStatus(`${colorRegistry.getRay(rayId).name} returned to its canonical convergence.`, "success");
        return;
      }
      const useRay = event.target.closest("[data-sri-use-ray]");
      if (useRay) {
        const role = useRay.dataset.sriUseRay;
        if (["up", "down", "accent", "field", "bhupura"].includes(role)) currentProject.rayAssignments[role] = selectedAdjustmentRay;
        recordHistory();
        syncControls();
        replaceSelectedRayAdjuster();
        renderProject();
        setStatus(`${colorRegistry.getRay(selectedAdjustmentRay).name} is now visible in ${role}.`, "success");
        return;
      }
      if (event.target.closest("[data-sri-fullscreen]")) {
        const lab = mountedHost?.querySelector(".sri-construction-lab");
        if (root.document.fullscreenElement) root.document.exitFullscreen?.();
        else lab?.requestFullscreen?.();
        return;
      }
      const historyButton = event.target.closest("[data-sri-history]");
      if (historyButton) {
        restoreHistory(historyIndex + (historyButton.dataset.sriHistory === "undo" ? -1 : 1));
        return;
      }
      const exportButton = event.target.closest("[data-sri-export]");
      if (exportButton) {
        handleExport(exportButton.dataset.sriExport);
        return;
      }
      if (event.target.closest("[data-sri-reset-project]")) {
        currentProject = normalizeProject(defaultProject);
        selectedAdjustmentRay = defaultProject.rayAssignments.up;
        recordHistory();
        replaceSelectedRayAdjuster();
        syncControls();
        renderProject();
        setStatus("The locked specimen returned to its reviewed center.", "success");
      }
    });
    root.document.addEventListener("input", (event) => {
      if (!mountedHost?.contains(event.target)) return;
      if (event.target.matches("[data-sri-stroke]")) {
        currentProject.strokeWidth = clamp(event.target.value, 0.8, 3.2);
        renderProject();
        scheduleHistory();
        return;
      }
      if (event.target.matches("[data-sri-opacity]")) {
        currentProject.diagramOpacity = clamp(event.target.value, 0.35, 1);
        renderProject();
        scheduleHistory();
        return;
      }
      if (event.target.matches("[data-sri-glow]")) {
        currentProject.glowStrength = clamp(event.target.value, 0, 1.8);
        renderProject();
        scheduleHistory();
        return;
      }
      if (event.target.matches("[data-sri-diagram-scale]")) {
        currentProject.diagramScale = clamp(event.target.value, 0.58, 1.32);
        renderProject();
        scheduleHistory();
        return;
      }
      if (event.target.matches("[data-sri-ray-adjust]")) {
        const property = event.target.dataset.sriRayAdjust;
        const adjustment = currentProject.rayAdjustments[selectedAdjustmentRay];
        if (property === "opacity") adjustment[property] = clamp(event.target.value, 0.15, 1);
        else if (property === "hue") adjustment[property] = clamp(event.target.value, -180, 180);
        else if (property === "saturation") adjustment[property] = clamp(event.target.value, -100, 100);
        else if (property === "lightness") adjustment[property] = clamp(event.target.value, -60, 60);
        renderProject();
        scheduleHistory();
        return;
      }
      const lotusWidth = event.target.dataset.sriLotusWidth;
      const lotusHeight = event.target.dataset.sriLotusHeight;
      const lotusCurvature = event.target.dataset.sriLotusCurvature;
      const lotusRotation = event.target.dataset.sriLotusRotation;
      if (lotusWidth && currentProject[lotusWidth]) {
        currentProject[lotusWidth].widthScale = clamp(event.target.value, 0.45, 1.8);
        renderProject();
        scheduleHistory();
        return;
      }
      if (lotusHeight && currentProject[lotusHeight]) {
        currentProject[lotusHeight].heightScale = clamp(event.target.value, 0.45, 1.8);
        renderProject();
        scheduleHistory();
        return;
      }
      if (lotusCurvature && currentProject[lotusCurvature]) {
        currentProject[lotusCurvature].curvature = clamp(event.target.value, 0.35, 1.65);
        renderProject();
        scheduleHistory();
        return;
      }
      if (lotusRotation && currentProject[lotusRotation]) {
        currentProject[lotusRotation].rotation = clamp(event.target.value, -180, 180);
        renderProject();
        scheduleHistory();
        return;
      }
      const binduProperty = event.target.dataset.sriBindu;
      if (binduProperty && Object.prototype.hasOwnProperty.call(currentProject.bindu, binduProperty)) {
        currentProject.bindu = normalizeBindu({ ...currentProject.bindu, [binduProperty]: event.target.value }, defaultProject.bindu);
        renderProject();
        scheduleHistory();
        return;
      }
      const bhupuraProperty = event.target.dataset.sriBhupura;
      if (bhupuraProperty && bhupuraProperty !== "shape" && Object.prototype.hasOwnProperty.call(currentProject.bhupura, bhupuraProperty)) {
        currentProject.bhupura = normalizeBhupura({ ...currentProject.bhupura, [bhupuraProperty]: event.target.value }, defaultProject.bhupura);
        renderProject();
        scheduleHistory();
      }
    });
    root.document.addEventListener("change", async (event) => {
      if (!mountedHost?.contains(event.target)) return;
      if (event.target.matches("[data-sri-layer-toggle]")) {
        const layer = registry.layers.find((item) => item.id === event.target.dataset.sriLayerToggle);
        if (layer && !layer.locked) currentProject.layers[layer.id] = Boolean(event.target.checked);
        recordHistory();
        renderProject();
        return;
      }
      if (event.target.matches("[data-sri-ray-assignment]")) {
        const assignment = event.target.dataset.sriRayAssignment;
        if (["up", "down", "accent", "field", "bhupura"].includes(assignment)) currentProject.rayAssignments[assignment] = validRayId(event.target.value, defaultProject.rayAssignments[assignment]);
        recordHistory();
        renderProject();
        return;
      }
      if (event.target.matches("[data-sri-lotus-profile]")) {
        const lotusId = event.target.dataset.sriLotusProfile;
        if (currentProject[lotusId] && Object.prototype.hasOwnProperty.call(LOTUS_PROFILES, event.target.value)) currentProject[lotusId].profile = event.target.value;
        recordHistory();
        renderProject();
        return;
      }
      if (event.target.matches("[data-sri-background]")) {
        currentProject.backgroundVisible = Boolean(event.target.checked);
        recordHistory();
        renderProject();
        return;
      }
      if (event.target.matches("[data-sri-bhupura=\"shape\"]")) {
        currentProject.bhupura = normalizeBhupura({ ...currentProject.bhupura, shape: event.target.value }, defaultProject.bhupura);
        recordHistory();
        renderProject();
        return;
      }
      if (event.target.matches("[data-sri-effect]")) {
        const effect = event.target.dataset.sriEffect;
        if (Object.prototype.hasOwnProperty.call(currentProject.effects, effect)) currentProject.effects[effect] = Boolean(event.target.checked);
        recordHistory();
        renderProject();
        return;
      }
      if (event.target.matches("[data-sri-export-size]")) {
        currentProject.exportPixelSize = Math.round(clamp(event.target.value, 800, 3200));
        recordHistory();
        renderProject();
        return;
      }
      if (event.target.matches("[data-sri-open-project]") && event.target.files?.[0]) {
        try {
          currentProject = deserializeProject(await event.target.files[0].text());
          selectedAdjustmentRay = currentProject.rayAssignments.up;
          replaceSelectedRayAdjuster();
          syncControls();
          renderProject();
          resetHistory();
          setStatus("Project JSON opened. Locked geometry remained unchanged.", "success");
        } catch (error) {
          setStatus(`Project not opened: ${error.message || String(error)}`, "error");
        } finally {
          event.target.value = "";
        }
      }
    });
  }

  return Object.freeze({
    version: registry.version,
    registry,
    palettes: PALETTES,
    colorRegistry,
    lotusProfiles: LOTUS_PROFILES,
    presentationPresets: PRESENTATION_PRESETS,
    defaultProject,
    diagnostics,
    analyzeArrangement,
    validateConstruction,
    normalizeProject,
    serializeProject,
    deserializeProject,
    renderSvg,
    renderProjectToPngBlob,
    mount,
    unmount,
    pauseGuide: stopGuide,
    guideState: () => ({playing: Boolean(guideTimer)}),
    getState() { return Object.freeze({ mounted: Boolean(mountedHost), project: normalizeProject(currentProject), diagnostics }); },
  });
});
