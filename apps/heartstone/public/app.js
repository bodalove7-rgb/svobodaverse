const atlas = window.ATLAS_DATA;

const UI_SCALE_LEVELS = new Set(["50", "60", "70", "80", "90", "100"]);
const LEGACY_UI_SCALE = { compact: "80", balanced: "90", full: "100" };
const JOURNEY_LEDGER_CANONICAL_ENDPOINT = "/api/journey-ledger/canonical";
const JOURNEY_LEDGER_COMPLETIONS_ENDPOINT = "/api/journey-ledger/first-breath-completions";
const JOURNEY_LEDGER_SESSION_ENDPOINT = "/api/journey-ledger/first-breath-session";
const JOURNEY_LEDGER_TRANSCRIPT_ENDPOINT = "/api/journey-ledger/guide-transcripts";
const JOURNEY_LEDGER_GUIDE_CONTEXT_ENDPOINT = "/api/journey-ledger/guide-context";
let lastJourneyLedgerCanonicalSignature = "";
const MASTER_INDEX_FILTERS = [
  {id:"journey",label:"Realms / First Breath"},
  {id:"structures",label:"Structures"},{id:"color-science",label:"Color Science"},{id:"guide",label:"Rooms & Guide"},
  { id: "all", label: "All" },
  { id: "minerals", label: "Minerals" },
  { id: "elements", label: "Elements / Chemistry" },
  { id: "meridians", label: "Meridians" },
  { id: "oils", label: "Oils" },
  { id: "plants", label: "Plants" },
  { id: "temple", label: "Temple Principles" },
  { id: "body", label: "Body/Reflexology" },
  { id: "heartfield", label: "HeartField" },
  { id: "project", label: "Project Language" },
  { id: "classrooms", label: "Classroom Glossaries" },
  { id: "sources", label: "Sources" }
];
const MASTER_INDEX_PROJECT_CATEGORIES = new Set([
  "Bridge Concept",
  "Cosmic Time Study",
  "Build Principle",
  "Color Language",
  "Core Field",
  "Correspondence System",
  "Future Realm",
  "Home Realm",
  "Number Chamber",
  "Parked Future Layer",
  "Project Language",
  "Realm",
  "Spiritual Correspondence",
  "TriLens",
  "Visual North Star"
]);

function readStoredJson(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (_error) {
    return fallback;
  }
}

function writeStoredJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (_error) {
    // The atlas remains fully usable when local file storage is unavailable.
  }
}

const rawStoredUiScale = readStoredJson("heartstone-ui-scale", "80");
const storedUiScale = LEGACY_UI_SCALE[rawStoredUiScale] || String(rawStoredUiScale);
const storedArizonaPilot = readStoredJson("heartstone-arizona-twelve", []);
const storedAlexandriteJourney = readStoredJson("heartstone-alexandrite-journey", []);
const storedSuitChoices = readStoredJson("heartstone-crystal-suit-v11", { hand: "quartz", foot: "hematite" });
const storedSpecimenLadder = readStoredJson("heartstone-alexandrite-specimen-ladder", []);
const storedBodyMineralDensity = readStoredJson("heartstone-body-mineral-density", "balanced");

const state = {
  view: "home",
  selectedElement: "Wood",
  selectedElementBridge: null,
  selectedCycle: "sheng",
  selectedMeridian: "Lung",
  selectedMineral: "Malachite",
  selectedLapidisMineral: "quartz",
  selectedPeriodicElement: "Si",
  periodicFormulaFocus: "sio2",
  selectedHeartSection: "connection-32",
  heartPulseDepth: "fieldPortrait",
  bodyStudyPreset: "quiet",
  bodyStudyIndexTab: "meridians",
  selectedBodyMeridian: "Lung",
  selectedBodyMineral: "quartz",
  selectedBodyVessel: "conception",
  bodyFocusType: "preset",
  bodyActiveMeridians: new Set(),
  bodyMineralsVisible: false,
  bodyMineralDensity: ["focused", "balanced", "full"].includes(storedBodyMineralDensity) ? storedBodyMineralDensity : "balanced",
  bodyView: "front",
  bodyZoomLevel: 0,
  bodyZoomCenter: { x: 200, y: 350 },
  bodyPointLayers: new Set(),
  bodyCentralVessels: new Set(),
  meridianClockMode: "analog",
  lapidisView: "library",
  reflexDomain: "feet",
  reflexDisplay: "split",
  selectedReflexPoint: "foot-brain",
  reflexPathMode: "dotted",
  reflexProfileDepth: "extended",
  memoryCeremonyActive: false,
  twinkleMode: "random",
  heartMatrixMode: "all",
  heartMatrixCategories: new Set(),
  heartCellNames: false,
  heartMatrixFocus: false,
  mineralDescriptionDepth: "portrait",
  mineralImmersionMode: "tile",
  mineralFieldZoom: "macro",
  mineralFieldOrder: "spectrum",
  mineralFieldQuery: "",
  mineralFieldFamilies: new Set(),
  globeSelectedMineral: "alexandrite",
  alexandriteJourney: new Set(Array.isArray(storedAlexandriteJourney) ? storedAlexandriteJourney : []),
  alexandriteSpecimenStage: "host-rock",
  alexandriteSpecimenLadder: new Set(Array.isArray(storedSpecimenLadder) ? storedSpecimenLadder : []),
  suitChoices: { hand: storedSuitChoices?.hand || "quartz", foot: storedSuitChoices?.foot || "hematite" },
  selectedOilProfile: "bergamot",
  oilProfileQuery: "",
  firstBreathMode: "standard",
  firstBreathState: "resting",
  firstBreathDailyOpen: false,
  firstBreathDailyMessage: "",
  firstBreathDailyLastEntry: null,
  firstBreathDailySaving: false,
  firstBreathAutoStatus: "",
  firstBreathAutoResponse: "",
  firstBreathAutoJobId: "",
  firstBreathGuideEnabled: false,
  firstBreathGuideMode: "simple",
  firstBreathGuideIncludeBody: true,
  firstBreathGuideIncludeMeridian: false,
  firstBreathGuideIncludePulse: false,
  firstBreathGuideIncludePatterns: false,
  firstBreathGuideIncludeHistory: true,
  firstBreathGuideIncludeCorrespondence: true,
  firstBreathGuideIncludeBodyStudy: true,
  firstBreathGuideIncludePersonalMemory: true,
  firstBreathGuideIncludePulseStudy: false,
  firstBreathGuideAtlasContext: null,
  firstBreathGuideStatus: "The manual Guide is off. The local Triune Blessing is complete; any chosen after-save Svobo-Guide response is shown separately.",
  firstBreathGuideResponse: "",
  firstBreathGuideUsage: "",
  firstBreathGuideStreaming: false,
  firstBreathGuideEntryId: "",
  firstBreathGuideRequestToken: 0,
  uiScaleMode: UI_SCALE_LEVELS.has(storedUiScale) ? storedUiScale : "80",
  arizonaPilotIds: new Set(Array.isArray(storedArizonaPilot) ? storedArizonaPilot.slice(0, 12) : []),
  arizonaPilotMessage: "",
  masterIndexQuery: "",
  masterIndexLetter: "all",
  masterIndexCategory: "all",
  selectedMasterIndexTerm: "",
  imageResonanceFilter: "all",
  selectedImageResonance: "ray-day-perfected-preview",
  selectedChakra: "heart",
  heartFilters: {
    category: "all",
    trinity: "all",
    ray: "all",
    rank: "all",
    oddball: "all"
  },
  lapidisFilters: {
    classGroup: "all",
    crystalSystem: "all",
    element: "all",
    hardness: "all",
    color: ""
  },
  query: "",
  layers: new Set(Object.keys(atlas.evidenceLabels))
};

// Brightfield Skin Pilot: explicit trusted view-to-ray mapping, never DOM order.
// This clockwise mapping anchors Blue Alpha at the Twelvefold Hearth's true north.
const BRIGHTFIELD_VIEW_TOKENS = Object.freeze({
  home: "var(--svo-white-fire)",
  firstbreath: "var(--svo-white-fire)",
  field: "var(--svo-ray-02-seed)",
  heartfield: "var(--svo-ray-03-seed)",
  meridians: "var(--svo-ray-04-seed)",
  body: "var(--svo-ray-05-seed)",
  reflexology: "var(--svo-ray-06-seed)",
  lapidis: "var(--svo-ray-07-seed)",
  arizona: "var(--svo-ray-08-seed)",
  oils: "var(--svo-ray-09-seed)",
  twelve: "var(--svo-ray-10-seed)",
  "master-index": "var(--svo-ray-11-seed)",
  explorer: "var(--svo-ray-12-seed)",
  northstar: "var(--svo-ray-01-seed)",
  globe: "var(--svo-ray-01-seed)",
  chakras: "var(--svo-ray-07-seed)",
  periodic: "var(--svo-ray-12-seed)",
  classroom: "var(--svo-white-fire)",
  matrix: "var(--svo-ray-12-seed)"
});

const HOME_REALMS = [
  { number: 1, name: "5-Elements", subtitle: "Cycles and correspondences", view: "field", color: BRIGHTFIELD_VIEW_TOKENS.field },
  { number: 2, name: "144 Heart-Field", subtitle: "Everything meets everything", view: "heartfield", color: BRIGHTFIELD_VIEW_TOKENS.heartfield },
  { number: 3, name: "Meridian Clock", subtitle: "Twelve channels in time", view: "meridians", color: BRIGHTFIELD_VIEW_TOKENS.meridians },
  { number: 4, name: "HeartStone Body", subtitle: "The embodied instrument", view: "body", color: BRIGHTFIELD_VIEW_TOKENS.body },
  { number: 5, name: "Reflexology", subtitle: "Feet, hands, ears, face", view: "reflexology", color: BRIGHTFIELD_VIEW_TOKENS.reflexology },
  { number: 6, name: "LAPIDIS", subtitle: "Mineral Earth realm", view: "lapidis", color: BRIGHTFIELD_VIEW_TOKENS.lapidis },
  { number: 7, name: "Arizona Room", subtitle: "Home-ground field cabinet", view: "arizona", color: BRIGHTFIELD_VIEW_TOKENS.arizona },
  { number: 8, name: "Holy Oil Room", subtitle: "The Anointing Mist", view: "oils", color: BRIGHTFIELD_VIEW_TOKENS.oils },
  { number: 9, name: "Twelve & 144", subtitle: "The number chamber", view: "twelve", color: BRIGHTFIELD_VIEW_TOKENS.twelve },
  { number: 10, name: "Master Index", subtitle: "Living word bank", view: "master-index", color: BRIGHTFIELD_VIEW_TOKENS["master-index"] },
  { number: 11, name: "Rainbow Bridge", subtitle: "Follow connected studies", view: "explorer", color: BRIGHTFIELD_VIEW_TOKENS.explorer },
  { number: 12, name: "North Star", subtitle: "Visual and method memory", view: "northstar", color: BRIGHTFIELD_VIEW_TOKENS.northstar }
];


// Home and First Breath are integration doorways, so they remain White-Fire rather than creating a thirteenth ray.
const EXPLORER_WORLD_MAP_NODES = [
  { id: "home", label: "Home", subtitle: "Svobodaverse center", view: "home", color: BRIGHTFIELD_VIEW_TOKENS.home, x: 50, y: 8, scale: "core" },
  { id: "firstbreath", label: "First Breath", subtitle: "Living doorway", view: "firstbreath", color: BRIGHTFIELD_VIEW_TOKENS.firstbreath, x: 50, y: 20, scale: "primary" },
  { id: "heartfield", label: "144 Heart-Field", subtitle: "Atlas of living sections", view: "heartfield", color: BRIGHTFIELD_VIEW_TOKENS.heartfield, x: 50, y: 34, scale: "primary" },
  { id: "field", label: "5-Elements", subtitle: "Cycles and correspondences", view: "field", color: BRIGHTFIELD_VIEW_TOKENS.field, x: 38, y: 47, scale: "primary" },
  { id: "body", label: "HeartStone Body", subtitle: "Meridians and study lenses", view: "body", color: BRIGHTFIELD_VIEW_TOKENS.body, x: 50, y: 59, scale: "primary" },
  { id: "lapidis", label: "LAPIDIS", subtitle: "Mineral library", view: "lapidis", color: BRIGHTFIELD_VIEW_TOKENS.lapidis, x: 38, y: 73, scale: "primary" },
  { id: "globe", label: "Globe", subtitle: "Earth locality field", view: "lapidis", lapidisView: "globe", color: BRIGHTFIELD_VIEW_TOKENS.globe, x: 26, y: 84, scale: "secondary" },
  { id: "oils", label: "Holy Oil Room", subtitle: "Anointing Mist", view: "oils", color: BRIGHTFIELD_VIEW_TOKENS.oils, x: 62, y: 73, scale: "primary" },
  { id: "northstar", label: "North Star", subtitle: "Image Resonance library", view: "northstar", color: BRIGHTFIELD_VIEW_TOKENS.northstar, x: 72, y: 25, scale: "primary" },
  { id: "chakras", label: "Chakra Room", subtitle: "Twelve centers · I AM source map", view: "chakras", color: BRIGHTFIELD_VIEW_TOKENS.chakras, x: 76, y: 43, scale: "primary" },
  { id: "master-index", label: "Master Index", subtitle: "Reference hub", view: "master-index", color: BRIGHTFIELD_VIEW_TOKENS["master-index"], x: 74, y: 84, scale: "primary" },
  { id: "reflexology", label: "Reflexology", subtitle: "Bodywork microsystems", view: "reflexology", color: BRIGHTFIELD_VIEW_TOKENS.reflexology, x: 62, y: 58, scale: "secondary" },
  { id: "periodic", label: "Mineral Temple", subtitle: "Elements, minerals & geometry", view: "periodic", color: BRIGHTFIELD_VIEW_TOKENS.periodic, x: 28, y: 47, scale: "secondary" }
];

const EXPLORER_WORLD_MAP_LINKS = [
  ["home", "firstbreath"],
  ["firstbreath", "heartfield", "first-path"],
  ["heartfield", "field", "first-path"],
  ["field", "body", "first-path"],
  ["field", "periodic"],
  ["body", "lapidis", "first-path"],
  ["body", "oils"],
  ["body", "reflexology"],
  ["lapidis", "globe"],
  ["northstar", "chakras"],
  ["northstar", "home"],
  ["master-index", "home"],
  ["master-index", "heartfield"],
  ["master-index", "lapidis"]
];
const IMAGE_RESONANCE_VIEW_TARGETS = new Set(["home", "firstbreath", "heartfield", "lapidis", "northstar"]);

const QI_CLOCK_ORDER = [
  "Gallbladder", "Liver", "Lung", "Large Intestine", "Stomach", "Spleen",
  "Heart", "Small Intestine", "Bladder", "Kidney", "Pericardium", "Triple Burner"
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function imageResonanceRegistry() {
  return window.IMAGE_RESONANCE_REGISTRY || { records: [], filters: [], chakraDoorway: null };
}

function chakraRoomData() {
  return window.CHAKRA_ROOM_SOURCE_MAP || { profiles: [], sourceLabels: [], sourceRegistry: [], bodyOverlayParking: null };
}

function chakraById(id) {
  const room = chakraRoomData();
  return room.profiles.find((profile) => profile.id === id) || room.profiles[0] || null;
}

const BODY_MERIDIAN_GEOMETRY = {
  Lung: {
    abbr: "LU",
    d: "M188 151 C170 158 157 184 146 214 C132 248 117 274 101 287",
    anchors: [[187, 153], [164, 181], [146, 216], [124, 258], [102, 286]]
  },
  "Large Intestine": {
    abbr: "LI",
    d: "M99 283 C119 249 135 204 149 158 C161 126 180 104 194 83",
    anchors: [[100, 282], [126, 236], [146, 169], [170, 118], [194, 84]]
  },
  Stomach: {
    abbr: "ST",
    d: "M186 72 C177 112 174 153 178 197 L172 283 C171 338 162 391 158 446 L153 636",
    anchors: [[186, 76], [177, 155], [173, 277], [160, 420], [153, 632]]
  },
  Spleen: {
    abbr: "SP",
    d: "M183 637 C181 552 179 478 185 416 C191 351 180 286 183 226 C185 187 190 148 194 119",
    anchors: [[183, 633], [181, 524], [185, 414], [182, 274], [193, 126]]
  },
  Heart: {
    abbr: "HT",
    d: "M199 184 C181 188 164 207 149 231 C133 255 116 276 101 286",
    anchors: [[199, 184], [173, 202], [149, 231], [123, 266], [101, 286]]
  },
  "Small Intestine": {
    abbr: "SI",
    d: "M101 279 C118 239 132 190 151 143 C166 112 188 94 207 76",
    anchors: [[102, 279], [124, 221], [151, 145], [177, 105], [206, 77]]
  },
  Bladder: {
    abbr: "BL",
    d: "M211 73 C220 126 226 192 229 270 L239 362 L248 447 L248 638 M219 75 C229 130 236 201 238 282 L249 370 L258 451 L257 635",
    anchors: [[215, 78], [229, 188], [238, 290], [249, 433], [253, 634]]
  },
  Kidney: {
    abbr: "KD",
    d: "M221 638 C220 551 218 471 213 401 C207 330 210 258 207 202 C205 172 204 148 205 128",
    anchors: [[221, 633], [219, 529], [213, 401], [209, 275], [205, 132]]
  },
  Pericardium: {
    abbr: "PC",
    d: "M201 193 C181 201 160 222 143 247 C128 267 113 280 103 287",
    anchors: [[201, 193], [174, 210], [144, 247], [120, 273], [103, 287]]
  },
  "Triple Burner": {
    abbr: "TB",
    d: "M300 284 C281 246 267 202 252 156 C241 122 225 96 215 75",
    anchors: [[299, 283], [276, 233], [253, 158], [233, 111], [216, 77]]
  },
  Gallbladder: {
    abbr: "GB",
    d: "M221 70 C243 105 249 157 246 216 L259 304 L265 397 L257 638",
    anchors: [[221, 72], [246, 146], [254, 282], [264, 397], [257, 633]]
  },
  Liver: {
    abbr: "LV",
    d: "M188 638 C190 551 192 477 193 407 C195 337 190 277 187 226 C185 191 186 161 189 139",
    anchors: [[188, 633], [191, 527], [193, 405], [189, 269], [189, 143]]
  }
};

const BODY_CENTRAL_VESSEL_GEOMETRY = {
  conception: { d: "M200 362 C200 315 200 265 200 218 C200 170 200 124 200 92", color: "#ff4fb3", surface: "front", abbr: "CV" },
  governing: { d: "M200 390 C200 330 200 270 200 210 C200 145 198 103 200 78 C225 56 226 31 200 19", color: "#22d3ee", surface: "back", abbr: "GV" }
};

const BODY_VIEW_META = {
  front: { label: "Front", position: "Anterior", transform: "" },
  back: { label: "Back", position: "Posterior", transform: "translate(400 0) scale(-1 1)" },
  left: { label: "Left Side", position: "Left lateral", transform: "translate(80 0) scale(.6 1)" },
  right: { label: "Right Side", position: "Right lateral", transform: "translate(320 0) scale(-.6 1)" }
};

const BODY_STUDY_PRESET_ORDER = ["quiet", "meridian", "yuanSource", "reflexology", "mineral", "full"];
const BODY_STUDY_PRESETS = {
  quiet: {
    label: "Quiet Body",
    shortLabel: "Quiet",
    layer: "Starting lens",
    tone: "Readable default, minimal layers.",
    truth: "Quiet Body is the starting view. It shows the body as a calm study surface before meridians, points, minerals, or vessels are deliberately invited in.",
    accent: "#fff6a8"
  },
  meridian: {
    label: "Meridian Study",
    shortLabel: "Meridians",
    layer: "Traditional TCM schematic",
    tone: "All twelve primary meridian routes, without minerals or point layers.",
    truth: "Meridian Study shows channel flow and Yin/Yang polarity as an educational schematic. It is not diagnosis and not a complete acupuncture standards map.",
    accent: "#22d3ee"
  },
  yuanSource: {
    label: "Yuan-Source TCM",
    shortLabel: "Yuan-Source",
    layer: "Traditional TCM point-study",
    tone: "Yuan-Source points with meridian context, separated from reflexology.",
    truth: "Yuan-Source points belong to traditional channel theory. They may be viewed beside meridians, but they are not reflexology points and not clinical instruction.",
    accent: "#00bf68"
  },
  reflexology: {
    label: "Reflexology Microsystem",
    shortLabel: "Reflexology",
    layer: "Bodywork/reflexology correspondence",
    tone: "Feet, hands, and ears as bodywork microsystem study layers.",
    truth: "Reflexology Microsystem shows correspondence territories for touch study. It does not include Yuan-Source points and does not turn tenderness into diagnosis.",
    accent: "#ff35a8"
  },
  mineral: {
    label: "Mineral Constellation",
    shortLabel: "Minerals",
    layer: "Symbolic correspondence stars",
    tone: "Mineral stars with meridian context, clearly separated from acupoint claims.",
    truth: "Mineral Constellation stars are symbolic/correspondence markers, not TCM acupoint locations and not claims that minerals treat organs.",
    accent: "#ffc928"
  },
  full: {
    label: "Full Overlay",
    shortLabel: "Full",
    layer: "Advanced dense view",
    tone: "All major Body layers visible for comparison after the simpler lenses are understood.",
    truth: "Full Overlay is intentionally dense. It is available for whole-field comparison, but it is not the default reading state.",
    accent: "#8d45ff"
  }
};

const BODY_STUDY_INDEX_TABS = [
  ["meridians", "Meridians"],
  ["points", "Point Records"],
  ["minerals", "Mineral Stars"],
  ["reflexology", "Reflexology"],
  ["oils", "Related Oils"],
  ["active", "Active Lens"]
];

const BODY_SOURCE_POINT_MERIDIANS = {
  "source-lu9": "Lung",
  "source-li4": "Large Intestine",
  "source-st42": "Stomach",
  "source-sp3": "Spleen",
  "source-ht7": "Heart",
  "source-si4": "Small Intestine",
  "source-bl64": "Bladder",
  "source-ki3": "Kidney",
  "source-pc7": "Pericardium",
  "source-tb4": "Triple Burner",
  "source-gb40": "Gallbladder",
  "source-lv3": "Liver"
};

const BODY_POINT_CODE_MERIDIANS = {
  LU: "Lung",
  LI: "Large Intestine",
  ST: "Stomach",
  SP: "Spleen",
  HT: "Heart",
  SI: "Small Intestine",
  BL: "Bladder",
  KD: "Kidney",
  KI: "Kidney",
  PC: "Pericardium",
  TB: "Triple Burner",
  TW: "Triple Burner",
  GB: "Gallbladder",
  LV: "Liver"
};

function elementByName(name) {
  return atlas.elements.find((element) => element.name === name);
}

function mineralByName(name) {
  return atlas.minerals.find((mineral) => mineral.name === name);
}

function meridianByName(name) {
  return atlas.meridians.find((meridian) => meridian.name === name);
}

function lapidisMineralById(id) {
  return atlas.lapidis.minerals.find((mineral) => mineral.id === id);
}

function heartCategoryById(id) {
  return atlas.heartField144.categories.find((category) => category.id === id);
}

function heartSectionById(id) {
  return atlas.heartField144.sections.find((section) => section.id === id);
}

function heartSelfPortraitByCategory(categoryId) {
  return atlas.heartField144.selfPortraits.find((section) => section.categoryIds.includes(categoryId));
}

function heartConnectionByPair(firstId, secondId) {
  return atlas.heartField144.connections.find((connection) =>
    connection.categoryIds.includes(firstId) && connection.categoryIds.includes(secondId)
  );
}

function heartMatrixSectionId(rowCategoryId, columnCategoryId) {
  if (rowCategoryId === columnCategoryId) return heartSelfPortraitByCategory(rowCategoryId)?.id;
  return heartConnectionByPair(rowCategoryId, columnCategoryId)?.id;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeSearch(value) {
  return String(value)
    .toLowerCase()
    .replaceAll("\u00d7", "x")
    .replaceAll("\u2082", "2")
    .replaceAll("\u2014", "-")
    .replaceAll("\u2013", "-");
}
function matchesQuery(item, query = state.query) {
  if (!query.trim()) return true;
  return normalizeSearch(JSON.stringify(item)).includes(normalizeSearch(query.trim()));
}

function firstHardnessValue(hardness) {
  const match = String(hardness).match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

function hardnessBucketMatches(mineral) {
  const bucket = state.lapidisFilters.hardness;
  if (bucket === "all") return true;
  const value = firstHardnessValue(mineral.hardness);
  if (bucket === "soft") return value > 0 && value < 4;
  if (bucket === "medium") return value >= 4 && value < 7;
  if (bucket === "hard") return value >= 7;
  return true;
}

function matchesLapidisFilters(mineral) {
  const filters = state.lapidisFilters;
  const classMatch = filters.classGroup === "all" || mineral.classGroup === filters.classGroup;
  const systemMatch = filters.crystalSystem === "all" || mineral.crystalSystem === filters.crystalSystem;
  const elementMatch = filters.element === "all" || mineral.correspondences.element === filters.element;
  const colorMatch = !filters.color.trim() || mineral.colors.join(" ").toLowerCase().includes(filters.color.trim().toLowerCase()) || JSON.stringify(mineral).toLowerCase().includes(filters.color.trim().toLowerCase());
  return classMatch && systemMatch && elementMatch && colorMatch && hardnessBucketMatches(mineral);
}

function visibleBlocks(blocks) {
  return blocks.filter((block) => state.layers.has(block.layer));
}

function getElementColor(name) {
  return elementByName(name)?.color || "#6f3bd8";
}

function setView(view) {
  window.SVO_CLASSROOM_EXPANSION?.beforeView(view);
  if (view !== "heartfield" && state.heartMatrixFocus) {
    state.heartMatrixFocus = false;
    document.body.classList.remove("heart-matrix-focus");
  }
  state.view = view;
  $$(".tab-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === view));
  $$("[data-view-panel]").forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === view));
  if (!window.SVO_NAV?.restoring) window.location.hash = view;
  render();
  window.SVOBODAVERSE_FIELD_LIGHTNING?.notifyRoute(view);
  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function renderHomeHub() {
  window.SVO_HEARTH_RECORDS?.mount();
  const hub = $("#home-hub");
  if (!hub) return;
  const radius = 42;
  const nodes = HOME_REALMS.map((realm, index) => {
    const angle = (-60 + index * 30) * (Math.PI / 180);
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);
    return `<button type="button" class="home-realm-node" data-home-realm="${realm.view}" style="left:${x}%;top:${y}%;--realm:${realm.color}">
      <span>${String(realm.number).padStart(2, "0")}</span><strong>${escapeHtml(realm.name)}</strong><small>${escapeHtml(realm.subtitle)}</small>
    </button>`;
  }).join("");
  hub.innerHTML = `${nodes}<button type="button" class="home-hub-center" data-view="firstbreath" aria-label="Enter the First Breath gateway through Svobodaverse"><strong>Svobodaverse</strong><span>First Breath Gateway + 144 Heart-Field Atlas</span><small>Enter through First Breath</small></button>`;
  window.SVO_HOME_NAV?.mount(HOME_REALMS);
  window.SVO_REALM_OBSERVATORY?.home();
  $("#home-realm-key").innerHTML = HOME_REALMS.map((realm) => `<button type="button" data-home-realm="${realm.view}" style="--realm:${realm.color}"><span>${String(realm.number).padStart(2, "0")}</span><strong>${escapeHtml(realm.name)}</strong><small>${escapeHtml(realm.subtitle)}</small></button>`).join("");
}

function phoenixTimeParts(now = new Date()) {
  return Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Phoenix",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "long",
    month: "short",
    day: "numeric"
  }).formatToParts(now).filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
}

function currentQiMeridian(hour) {
  if (hour >= 23 || hour < 1) return "Gallbladder";
  return QI_CLOCK_ORDER[Math.floor((hour + 1) / 2) % 12];
}

function rayDayParticleLayer(ray, rayIndex, celebration = false) {
  const fleckCount = celebration ? 52 : 36;
  const twinkleCount = celebration ? 44 : 28;
  const flecks = Array.from({ length: fleckCount }, (_, index) => {
    const left = 4 + ((index * 37 + rayIndex * 19) % 92);
    const top = 4 + ((index * 53 + rayIndex * 23) % 92);
    const size = 1 + ((index + rayIndex) % 3) * 0.55;
    const delay = -((index * 17 + rayIndex * 11) % 80) / 10;
    return `<i style="--x:${left}%;--y:${top}%;--size:${size.toFixed(2)}px;--delay:${delay.toFixed(1)}s"></i>`;
  }).join("");
  const twinkles = Array.from({ length: twinkleCount }, (_, index) => {
    const inward = celebration && index >= Math.round(twinkleCount * 0.62);
    let left;
    let top;
    if (inward) {
      left = 16 + ((index * 31 + rayIndex * 13) % 68);
      top = 15 + ((index * 47 + rayIndex * 17) % 70);
    } else {
      const side = index % 4;
      const along = 2 + ((index * 29 + rayIndex * 7) % 96);
      left = side === 0 ? 1.4 : side === 1 ? 98.6 : along;
      top = side === 2 ? 1.4 : side === 3 ? 98.6 : along;
    }
    const size = 3.2 + ((index + rayIndex) % 4) * 1.05;
    const delay = -((index * 13 + rayIndex * 7) % 24) / 10;
    return `<i style="--x:${left}%;--y:${top}%;--size:${size.toFixed(2)}px;--delay:${delay.toFixed(1)}s"></i>`;
  }).join("");
  return `<div class="ray-day-flecks" aria-hidden="true">${flecks}</div><div class="ray-day-twinkles" aria-hidden="true">${twinkles}</div>`;
}

function rayDayCrystal(ray, id) {
  const gradientId = `ray-crystal-${id}`;
  return `<svg class="ray-day-crystal" viewBox="0 0 80 80" aria-hidden="true">
    <defs><radialGradient id="${gradientId}" cx="48%" cy="42%" r="64%"><stop offset="0" stop-color="#fff"></stop><stop offset=".3" stop-color="${ray.c1}"></stop><stop offset=".68" stop-color="${ray.c2}"></stop><stop offset="1" stop-color="${ray.c3}"></stop></radialGradient></defs>
    <polygon class="ray-crystal-body" points="40,4 68,22 68,58 40,76 12,58 12,22" fill="url(#${gradientId})"></polygon>
    <path class="ray-crystal-facets" d="M40 4 L40 76 M12 22 L68 58 M68 22 L12 58 M12 22 L40 40 L68 22 M12 58 L40 40 L68 58"></path>
    <circle class="white-fire-bloom" cx="40" cy="40" r="17"></circle><circle class="white-fire-mid" cx="40" cy="40" r="10"></circle><circle class="white-fire-inner" cx="40" cy="40" r="6"></circle><circle class="white-fire-core" cx="40" cy="40" r="3"></circle><circle class="white-fire-anchor" cx="40" cy="40" r="1.5"></circle>
  </svg>`;
}

function triBodasCrystal() {
  return `<svg class="tribodas-crystal" viewBox="0 0 120 120" aria-hidden="true">
    <defs><radialGradient id="tribodas-white-fire" cx="50%" cy="48%" r="58%"><stop offset="0" stop-color="#fff"></stop><stop offset=".25" stop-color="#fffdf4"></stop><stop offset=".58" stop-color="#ffd84d"></stop><stop offset="1" stop-color="#8f5bff"></stop></radialGradient></defs>
    <polygon class="tribodas-crystal-shell" points="60,5 102,32 102,88 60,115 18,88 18,32"></polygon>
    <path class="tribodas-facet power" d="M60 60 L18 32 L60 5 Z"></path><path class="tribodas-facet wisdom" d="M60 60 L60 5 L102 32 Z"></path><path class="tribodas-facet love" d="M60 60 L102 32 L102 88 L60 115 L18 88 L18 32 Z"></path>
    <path class="tribodas-lines" d="M60 5 L60 115 M18 32 L102 88 M102 32 L18 88"></path>
    <circle class="white-fire-bloom" cx="60" cy="60" r="25"></circle><circle class="white-fire-mid" cx="60" cy="60" r="15"></circle><circle class="white-fire-inner" cx="60" cy="60" r="9"></circle><circle class="white-fire-core" cx="60" cy="60" r="4.5"></circle><circle class="white-fire-anchor" cx="60" cy="60" r="2"></circle>
  </svg>`;
}

function renderFirstBreathGateway() {
  const gateway = window.FIRST_BREATH_GATEWAY;
  if (!gateway) return;
  const now = phoenixTimeParts();
  const currentRay = gateway.dayRays.find((ray) => ray.day === now.weekday) || gateway.dayRays[0];
  const mode = gateway.modes[state.firstBreathMode] || gateway.modes.standard;
  const celebration = state.firstBreathMode === "celebration";
  $("#first-breath-subtitle").textContent = gateway.subtitle;
  $$('[data-first-breath-mode]').forEach((button) => {
    const active = button.dataset.firstBreathMode === state.firstBreathMode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  $("#firstbreath").dataset.rayMode = state.firstBreathMode;
  $("#first-breath-stars").innerHTML = heartSparkfield(celebration ? 288 : 144, ["#fffdf4", currentRay.primary, currentRay.secondary, "#8d45ff", "#22d3ee"], celebration ? "ripple" : "random");
  $("#first-breath-current-ray").style.setProperty("--ray-primary", currentRay.primary);
  $("#first-breath-current-ray").style.setProperty("--ray-secondary", currentRay.secondary);
  $("#first-breath-current-ray").innerHTML = `<span>${escapeHtml(now.weekday)} / Phoenix</span><strong>${escapeHtml(currentRay.ray)} Ray</strong><p>${escapeHtml(currentRay.energy)} / ${escapeHtml(currentRay.field)}</p><small>${escapeHtml(mode.note)}</small>`;
  $("#first-breath-rays").innerHTML = gateway.dayRays.map((ray, index) => `<article class="first-breath-ray-card ${ray.day === currentRay.day ? "is-current" : ""} ${celebration ? "is-celebration" : "is-standard"}" style="--ray-primary:${ray.primary};--ray-secondary:${ray.secondary};--ray-deep:${ray.c3};--ray-index:${index}">
    <div class="ray-day-glow" aria-hidden="true"></div>${rayDayParticleLayer(ray, index, celebration)}
    <div class="ray-day-content">${rayDayCrystal(ray, `${state.firstBreathMode}-${index}`)}<p class="ray-day-witness">I witness this moment</p><p class="ray-day-blessing">${escapeHtml(ray.blessing)}</p><div class="ray-day-name"><strong>${escapeHtml(ray.day)}</strong><span>${escapeHtml(ray.ray)} / ${escapeHtml(ray.energy)}</span></div>${celebration ? `<b class="ray-day-celebration">Celebration</b>` : ""}</div>
  </article>`).join("");
  $("#first-breath-phases").innerHTML = gateway.phases.map((phase) => `<article><span>${String(phase.number).padStart(2, "0")}</span><div><strong>${escapeHtml(phase.name)}</strong><p>${escapeHtml(phase.note)}</p></div></article>`).join("");
  $("#first-breath-states").innerHTML = `<strong>Five arrival states</strong>${gateway.states.map((item) => `<button type="button" data-first-breath-state="${item.id}" class="${state.firstBreathState === item.id ? "is-active" : ""}"><span>${escapeHtml(item.name)}</span></button>`).join("")}`;
  const activeState = gateway.states.find((item) => item.id === state.firstBreathState) || gateway.states[0];
  $("#first-breath-seal").innerHTML = `<div class="tribodas-seal-field">${heartSparkfield(72, ["#fffdf4", "#2f6bff", "#ffd84d", "#ff8fb7"], "ripple")}<div class="tribodas-seal-center"><p class="ray-day-witness">${escapeHtml(gateway.seal.witness)}</p>${triBodasCrystal()}<strong>TriBodas Crystal Center</strong><span>${escapeHtml(activeState.name)} state</span></div></div><div class="triune-blessings">${gateway.seal.facets.map((facet) => `<article style="--facet:${facet.color}"><p class="eyebrow">${escapeHtml(facet.name)} / ${escapeHtml(facet.seat)}</p><p>${escapeHtml(activeState.blessings[facet.id])}</p></article>`).join("")}<small>${escapeHtml(gateway.seal.crystalMeaning)}</small></div>`;
  $("#first-breath-boundary-copy").textContent = gateway.boundary;
  $("#first-breath-source-trail").innerHTML = gateway.sourceTrail.map((source, index) => `<span><i>${String(index + 1).padStart(2, "0")}</i>${escapeHtml(source)}</span>`).join("");
  renderFirstBreathDailyPractice(currentRay);
  const ledgerDailyState = window.FIRST_BREATH_DAILY?.stateById(state.firstBreathState);
  syncJourneyLedgerCanonicalContext(currentRay, ledgerDailyState);
}

function syncJourneyLedgerCanonicalContext(currentRay, dailyState) {
  const canonical_context = {
    ray_day: { name: currentRay.ray || "", quality: currentRay.energy || "", color: currentRay.primary || "", day: currentRay.day || "" },
    cosmic_clock_position: "",
    current_global_state: dailyState?.code || "",
    current_global_state_label: dailyState?.name || "",
    ascension_spiral_position: "",
    current_pulse_recommendations: [],
    atlas_context: buildAtlasContextForGuide()
  };
  const signature = JSON.stringify(canonical_context);
  if (signature === lastJourneyLedgerCanonicalSignature) return;
  lastJourneyLedgerCanonicalSignature = signature;
  fetch(JOURNEY_LEDGER_CANONICAL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ canonical_context })
  }).catch(() => {
    // The Atlas remains usable if the optional local bridge is offline.
    lastJourneyLedgerCanonicalSignature = "";
  });
}

function buildAtlasContextForGuide() {
  const hour = Number(phoenixTimeParts().hour) % 24;
  const currentMeridian = meridianByName(currentQiMeridian(hour));
  const pulse = Array.isArray(window.HEARTFIELD_PULSES?.pulses) ? window.HEARTFIELD_PULSES.pulses[0] : null;
  const portrait = pulse?.tiers?.fieldPortrait || {};
  const meridianBoundary = "Traditional correspondence and reflective study only; not medical diagnosis or treatment.";
  return {
    meridian: currentMeridian ? {
      name: currentMeridian.name || "",
      time_window: currentMeridian.time || "",
      element: currentMeridian.element || "",
      pair: currentMeridian.pair || "",
      reflection: currentMeridian.emotion ? `Traditional correspondence: ${currentMeridian.emotion}.` : "",
      boundary: meridianBoundary
    } : null,
    selected_pulse: pulse ? {
      id: pulse.id || "",
      title: pulse.title || "HeartStone study card",
      short_portrait: Array.isArray(portrait.paragraphs) ? portrait.paragraphs[0] || "" : "",
      status: pulse.contentStatus || "candidate_canon_reviewed",
      source_label: [portrait.layer, portrait.verificationStatus].filter(Boolean).join(" / "),
      boundary: pulse.boundaryNote || "Source status is preserved for reflective study.",
      open_path: "#heartfield"
    } : null,
    boundary: "Atlas context is an optional reflective study lens, not medical diagnosis or treatment."
  };
}

function syncFullFirstBreathJourneyEntry(entry) {
  return fetch(JOURNEY_LEDGER_SESSION_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ entry })
  }).then((response) => {
    if (!response.ok) throw new Error("The local shared Journey Ledger is unavailable.");
    return response.json();
  });
}

function prepareFirstBreathGuideContext(entry) {
  return fetch(JOURNEY_LEDGER_GUIDE_CONTEXT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source_entry_id: entry?.id || "",
      selection: {
        include_meridian: Boolean(state.firstBreathGuideIncludeMeridian),
        include_pulse: Boolean(state.firstBreathGuideIncludePulse),
        include_patterns: Boolean(state.firstBreathGuideIncludePatterns)
      }
    })
  }).then((response) => {
    if (!response.ok) throw new Error("The local Atlas Context Adapter is unavailable.");
    return response.json();
  }).then((payload) => payload.atlas_context || null);
}

function archiveFirstBreathGuideTranscript(entry, assistantResponse, responseMeta = {}) {
  if (!assistantResponse) return Promise.resolve(null);
  return fetch(JOURNEY_LEDGER_TRANSCRIPT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source_entry_id: entry?.id || "",
      mode: state.firstBreathGuideMode === "deep" ? "deep" : "simple",
      body_signal_included: Boolean(state.firstBreathGuideIncludeBody),
      assistant_response: assistantResponse,
      responseCompletion: responseMeta.responseCompletion || null,
      methodContext: responseMeta.methodContext || null,
      sourceContext: responseMeta.sourceContext || null
    })
  }).then((response) => {
    if (!response.ok) throw new Error("The local Guide transcript archive is unavailable.");
    return response.json();
  });
}

function renderFirstBreathDailyPractice(currentRay) {
  const mount = $("#first-breath-daily-practice");
  const daily = window.FIRST_BREATH_DAILY;
  if (!mount) return;
  if (!daily) {
    mount.innerHTML = `<section class="daily-practice-card"><p class="eyebrow">Daily Practice</p><p>Layer 1 is waiting for its local data module.</p></section>`;
    return;
  }
  const dailyState = daily.stateById(state.firstBreathState);
  const lastEntry = state.firstBreathDailyLastEntry;
  mount.style.setProperty("--daily-state", dailyState.color);
  mount.style.setProperty("--daily-accent", dailyState.accent);
  const subStateOptions = dailyState.subStates.map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`).join("");
  const spiralOptions = daily.spiralPositions.map(([id, label]) => `<option value="${escapeHtml(id)}">${escapeHtml(label)}</option>`).join("");
  const resonanceOptions = daily.resonanceCategories.map((item) => `<option value="${escapeHtml(item.id)}" ${lastEntry?.resonanceFeedback?.category === item.id ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("");
  const resonanceScore = lastEntry?.resonanceFeedback?.score ?? 8;
  const mentionsArm = /\b(?:arm|arms|forearm|forearms)\b/i.test([lastEntry?.mainEvent, lastEntry?.needPrayer, lastEntry?.freeReflection, lastEntry?.bodySignal].filter(Boolean).join(" "));
  const intro = !state.firstBreathDailyOpen
    ? `<div class="daily-practice-intro"><p>Choose one arrival state to open today's Daily Breath Entry. Your defined journey fields are saved locally here and synchronized to the local shared Journey Ledger for First Breath.</p><button type="button" data-first-breath-daily-open>Open ${escapeHtml(dailyState.name)} Entry</button></div>`
    : "";
  const form = state.firstBreathDailyOpen ? `
    <form id="first-breath-daily-form" class="daily-practice-form">
      <div class="daily-form-grid">
        <label><span>Sub-State</span><select name="subState">${subStateOptions}</select></label>
        <label><span>Energy Level <b id="daily-energy-readout">5</b></span><input type="range" name="energyLevel" min="1" max="10" value="5"></label>
      </div>
      <label>Realm <select name="realmId">${window.SVO_JOURNAL_FIELDS.realmOptions()}</select></label>
      <journal-tag-picker></journal-tag-picker>
      <label><span>Main Event</span><input name="mainEvent" placeholder="What is the main thing in the field today?"></label>
      <label><span>Need / Prayer</span><input name="needPrayer" placeholder="What do you need from the field right now?"></label>
      <label><span>Free Reflection</span><textarea name="freeReflection" rows="4" placeholder="Let the breath speak in your own words."></textarea></label>
      <details class="daily-advanced">
        <summary>Advanced Fields</summary>
        <label><span>Body Signal</span><input name="bodySignal" placeholder="What is the body saying?"></label>
        <label><span>Cosmic Clock Position</span><input name="cosmicClockPosition" placeholder="Optional: season, ray, meridian, or timing note"></label>

      </details>
      <ascension-journal-fields></ascension-journal-fields>
      <details class="daily-advanced"><summary>Optional Svobo-Guide response after saving</summary>
        <p>Choose this for one paid Svobo-Guide response after this entry is saved to the cloud. Closing or reopening the page never starts another request.</p>
        <label><input type="checkbox" name="autoTerra"> Ask Svobo-Guide automatically after this cloud save</label>
        <label><input type="checkbox" name="autoTerraHistory" checked> Search all accessible saved cloud journals</label>
        <label><input type="checkbox" name="autoTerraCorrespondence" checked> Let Svobo-Guide retrieve relevant sourced rows from the correspondence table</label>
        <label><input type="checkbox" name="autoTerraPersonalMemory" checked> Include confirmed personal notes &amp; kept studies</label>
        <label><input type="checkbox" name="autoTerraBodyStudy" checked> Include named body and symbolic study references beside Svobo-Guide’s response</label>
        <label><input type="checkbox" name="autoTerraPulseStudy"> Let Svobo-Guide use matching Pulse study titles, my saved Pulse choices and recent offers for this response</label>
        <label><input type="checkbox" name="autoTerraBody" checked> Include this entry's and selected history's body-signal notes</label>
      </details>
      <button type="submit" class="daily-receive-button">Receive the Field's Response</button>
    </form>` : "";
  const autoPanel = state.firstBreathAutoStatus ? `<section class="first-breath-guide" aria-label="Svobo-Guide response after saving"><h3>Svobo-Guide response · after saving</h3><p role="status" data-auto-terra-status>${escapeHtml(state.firstBreathAutoStatus)}</p><article data-auto-terra-response>${escapeHtml(state.firstBreathAutoResponse)}</article>${state.firstBreathAutoJobId ? '<a target="_blank" rel="noopener" href="/terra-chat/?sourceJob=' + escapeHtml(state.firstBreathAutoJobId) + '">Continue with Svobo-Guide</a><button type="button" data-auto-terra-recover>Check saved response status</button><terra-study-links job-id="' + escapeHtml(state.firstBreathAutoJobId) + '"></terra-study-links><personal-memory-receipt job-id="' + escapeHtml(state.firstBreathAutoJobId) + '"></personal-memory-receipt><div data-guide-feedback-host></div>' : ''}</section>` : "";
  const blessing = lastEntry ? `
    <article class="daily-blessing-card" style="--daily-state:${escapeHtml(daily.stateById(lastEntry.globalStateId).color)}">
      <p class="eyebrow">${escapeHtml(lastEntry.globalStateCode)} / ${escapeHtml(lastEntry.globalStateName)} / ${escapeHtml(lastEntry.subStateName)}${lastEntry.realmName ? " / " + escapeHtml(lastEntry.realmName) : ""}</p>
      <h3>Triune Blessing</h3>
      ${mentionsArm ? `<div class="daily-body-bridge" aria-label="Explore a body area">
        <p>Would you like to explore your arm in HeartStone Body?</p>
        <button type="button" data-daily-body-arm="right">Explore right arm in 3D</button>
        <button type="button" data-daily-body-arm="left">Explore left arm in 3D</button>
        <small>Your journal words stay here; this opens a general study region without diagnosing or choosing treatment.</small>
      </div>` : ""}
      <div class="daily-blessing-lines">
        <p><strong>Power</strong>${escapeHtml(lastEntry.generatedBlessing.power)}</p>
        <p><strong>Wisdom</strong>${escapeHtml(lastEntry.generatedBlessing.wisdom)}</p>
        <p><strong>Love</strong>${escapeHtml(lastEntry.generatedBlessing.love)}</p>
      </div>
      <div class="daily-resonance">
        <label><span>Resonance Score <b id="daily-resonance-readout">${escapeHtml(String(resonanceScore))}</b></span><input type="range" id="daily-resonance-score" min="0" max="10" value="${escapeHtml(String(resonanceScore))}"></label>
        <label><span>Felt Category</span><select id="daily-resonance-category">${resonanceOptions}</select></label>
        <label><span>Optional Note</span><textarea id="daily-resonance-note" rows="2">${escapeHtml(lastEntry.resonanceFeedback?.note || "")}</textarea></label>
        <button type="button" data-first-breath-save-resonance="${escapeHtml(lastEntry.id)}">Save Resonance</button>
      </div>
    </article>` : "";
  const guide = lastEntry ? renderFirstBreathGuide(lastEntry) : "";
  mount.innerHTML = `
    <section class="daily-practice-card">
      <div class="daily-practice-heading">
        <p class="eyebrow">Layer 1 / Local Daily Breath Entry + Shared Journey Ledger</p>
        <h2>${escapeHtml(dailyState.code)} - ${escapeHtml(dailyState.name)}</h2>
        <p>${escapeHtml(dailyState.phrase)}</p>
        <small>${escapeHtml(currentRay.day || currentRay.weekday || "")} / ${escapeHtml(currentRay.ray || currentRay.name || "")} Ray / browser-local IndexedDB + local shared Journey Ledger</small>
      </div>
      ${intro}
      ${form}
      ${blessing}
      ${autoPanel}
      ${guide}
      <div class="daily-storage-panel">
        <div>
          <p class="eyebrow">Local Data Reminder</p>
          <p>Entries stay local to this computer: a browser copy remains here and the defined journey fields synchronize to the local shared Journey Ledger used by First Breath. Exporting JSON is optional and creates a separate unencrypted copy.</p>
        </div>
        <div class="daily-transfer-actions">
          <button type="button" data-first-breath-export>Export JSON</button>
          <button type="button" data-first-breath-import>Import Merge</button>
        </div>
        <textarea id="first-breath-daily-transfer" rows="5" placeholder="Export appears here. Paste a previous export here to merge by id."></textarea>
      </div>
      <div id="first-breath-daily-message" class="daily-practice-message">${escapeHtml(state.firstBreathDailyMessage || "")}</div>
      <section class="daily-recent-panel">
        <div class="section-heading"><p class="eyebrow">Recent Entries</p><h3>Recent Daily Breath entries remain local and can be read by the standalone First Breath app.</h3></div>
        <div id="first-breath-daily-recent" class="daily-recent-list"><p>Loading local entries...</p></div>
      </section>
    </section>`;
  refreshFirstBreathDailyRecent();
  const feedbackHost = mount.querySelector("[data-guide-feedback-host]");
  if (feedbackHost && state.firstBreathAutoResponse) window.SVO_GUIDE_FEEDBACK?.mount(feedbackHost, state.firstBreathAutoJobId);
}

function renderFirstBreathGuide(lastEntry) {
  const moduleReady = Boolean(window.FIRST_BREATH_AI);
  const enabled = state.firstBreathGuideEnabled;
  const streaming = state.firstBreathGuideStreaming;
  const hasBodySignal = Boolean(lastEntry?.bodySignal?.trim());
  const response = state.firstBreathGuideResponse || "No manual Guide reflection has been requested. The blessing is complete; any after-save Svobo-Guide response is shown separately.";
  const bodyNote = hasBodySignal
    ? "Share the Body Signal for this request only. It remains temporary and is not remembered."
    : "No Body Signal was entered for this breath.";

  return `
    <section class="first-breath-guide-card" aria-busy="${String(streaming)}">
      <div class="first-breath-guide-heading">
        <div>
          <p class="eyebrow">Optional Companion / After the Triune Blessing</p>
          <h3>First Breath Guide · manual request</h3>
          <p>Witness, one tentative pattern, one gentle next breath, and one reflective question.</p>
        </div>
        <span>Offline preview / optional online Svobo-Guide</span>
      </div>
      ${!enabled ? `
        <details class="first-breath-guide-practice">
          <summary>Open offline practice preview (scripted / no AI / no credits)</summary>
          <div class="first-breath-guide-practice-body">
            <p class="eyebrow">Offline Practice Preview / Scripted Example / Not Svobo-Guide</p>
            <p>This generic example shows the four-part response shape. It does not read or interpret this Daily Breath entry.</p>
            <ol>
              <li><strong>Witness</strong>You paused to name what is present.</li>
              <li><strong>Tentative pattern</strong>There may be value in staying with one clear need before doing more.</li>
              <li><strong>Next breath</strong>Take one slow breath, then choose one kind action small enough to do now.</li>
              <li><strong>Reflection</strong>What feels most honest and manageable in the next ten minutes?</li>
            </ol>
            <small>No request sent. No model run. No credits used. Nothing saved.</small>
          </div>
        </details>
        <div class="first-breath-guide-off">
          <p>This manual Svobo-Guide panel is off by default. Enabling it sends nothing; <strong>Ask the Guide</strong> sends a manual request that may use API credits. The separate after-save choice can also request Svobo-Guide when you save an entry.</p>
          <button type="button" data-first-breath-guide-enable ${moduleReady ? "" : "disabled"}>Enable online Svobo-Guide pilot</button>
        </div>` : `
        <div class="first-breath-guide-controls">
          <div class="first-breath-guide-modes" role="group" aria-label="First Breath Guide depth">
            <button type="button" data-first-breath-guide-mode="simple" aria-pressed="${String(state.firstBreathGuideMode === "simple")}" class="${state.firstBreathGuideMode === "simple" ? "is-active" : ""}" ${streaming ? "disabled" : ""}>Simple</button>
            <button type="button" data-first-breath-guide-mode="deep" aria-pressed="${String(state.firstBreathGuideMode === "deep")}" class="${state.firstBreathGuideMode === "deep" ? "is-active" : ""}" ${streaming ? "disabled" : ""}>Deep</button>
          </div>
          <label class="first-breath-guide-body">
            <input type="checkbox" data-first-breath-guide-body ${state.firstBreathGuideIncludeBody ? "checked" : ""} ${streaming ? "disabled" : ""}>
            <span>${escapeHtml(bodyNote)}</span>
          </label>
          <label class="first-breath-guide-body"><input type="checkbox" data-first-breath-guide-meridian ${state.firstBreathGuideIncludeMeridian ? "checked" : ""} ${streaming ? "disabled" : ""}><span>Include the current Meridian study lens for this request.</span></label>
          <label class="first-breath-guide-body"><input type="checkbox" data-first-breath-guide-pulse ${state.firstBreathGuideIncludePulse ? "checked" : ""} ${streaming ? "disabled" : ""}><span>Include one available HeartStone Pulse card for this request.</span></label>
          <label class="first-breath-guide-body"><input type="checkbox" data-first-breath-guide-patterns ${state.firstBreathGuideIncludePatterns ? "checked" : ""} ${streaming ? "disabled" : ""}><span>Include 3, 7, 30, and 90-day recorded-entry patterns.</span></label>
          <label class="first-breath-guide-body"><input type="checkbox" data-first-breath-guide-history ${state.firstBreathGuideIncludeHistory ? "checked" : ""} ${streaming ? "disabled" : ""}><span>Search all accessible saved cloud journals; share up to five relevant excerpts and descriptive counts.</span></label>
          <label class="first-breath-guide-body"><input type="checkbox" data-first-breath-guide-pulse-study ${state.firstBreathGuideIncludePulseStudy ? "checked" : ""} ${streaming ? "disabled" : ""}><span>Let Svobo-Guide use matching Pulse study titles, my saved Pulse choices and recent offers for this response.</span></label>
          <label class="first-breath-guide-body"><input type="checkbox" data-first-breath-guide-body-study ${state.firstBreathGuideIncludeBodyStudy ? "checked" : ""}><span>Include named body and symbolic study references</span></label><terra-study-links manual></terra-study-links><label class="first-breath-guide-body"><input type="checkbox" data-first-breath-guide-personal-memory ${state.firstBreathGuideIncludePersonalMemory ? "checked" : ""}><span>Include confirmed personal notes &amp; kept studies</span></label><personal-memory-receipt manual></personal-memory-receipt><label class="first-breath-guide-body"><input type="checkbox" data-first-breath-guide-correspondence ${state.firstBreathGuideIncludeCorrespondence ? "checked" : ""} ${streaming ? "disabled" : ""}><span>Let Svobo-Guide retrieve relevant sourced rows from the correspondence table for this response.</span></label>
          <div class="first-breath-guide-actions">
            <button type="button" data-first-breath-guide-ask ${streaming || !moduleReady ? "disabled" : ""}>Ask the Guide</button>
            <button type="button" class="is-stop" data-first-breath-guide-stop ${streaming ? "" : "disabled"}>Stop</button>
            <button type="button" class="is-quiet" data-first-breath-guide-disable>Turn Guide off</button>
          </div>
        </div>`}
      <div id="first-breath-guide-status" class="first-breath-guide-status" role="status" aria-live="polite">${escapeHtml(state.firstBreathGuideStatus)}</div>
      <article class="first-breath-guide-output">
        <p id="first-breath-guide-response" aria-live="off">${escapeHtml(response)}</p>
        <small id="first-breath-guide-usage">${escapeHtml(state.firstBreathGuideUsage)}</small>
      </article>
      ${renderFirstBreathAtlasContext()}
      <p class="first-breath-guide-boundary"><strong>The local ritual remains primary.</strong> The scripted preview is not AI and makes no request. Manual and after-save requests use their selected context. Saved ledger records and response jobs remain separate from model training. This Guide does not search the public web, diagnose, or change the Triune Blessing. OpenAI may retain API abuse-monitoring data under its account data controls even though a live request uses <code>store: false</code>.</p>
    </section>`;
}

function renderFirstBreathAtlasContext() {
  const context = state.firstBreathGuideAtlasContext;
  if (!context) return "";
  const meridian = context.meridian_context;
  const pulse = context.pulse_context;
  const windows = Object.entries(context.pattern_windows || {});
  if (!meridian && !pulse && !windows.length) return "";
  return `<article class="first-breath-guide-output first-breath-atlas-context"><strong>Atlas Context · selected study lenses</strong>
    ${meridian ? `<p><b>Current Meridian:</b> ${escapeHtml(meridian.name || "")} ${meridian.time_window ? `· ${escapeHtml(meridian.time_window)}` : ""}<br><small>${escapeHtml([meridian.element, meridian.pair].filter(Boolean).join(" · "))}</small></p>` : ""}
    ${pulse ? `<p><b>Selected Pulse:</b> ${escapeHtml(pulse.title || "HeartStone study card")}<br><small>${escapeHtml([pulse.status, pulse.source_label].filter(Boolean).join(" · "))}</small></p>` : ""}
    ${windows.length ? `<p><b>Pattern windows:</b> ${windows.map(([days, item]) => `${escapeHtml(days.replace("days_", ""))}d: ${Number(item?.entry_count || 0)} entries`).join(" · ")}<br><small>Recorded-entry context only; no clinical conclusion is made.</small></p>` : ""}
  </article>`;
}

function syncFirstBreathGuideDom() {
  const panel = document.querySelector(".first-breath-guide-card");
  const status = $("#first-breath-guide-status");
  const response = $("#first-breath-guide-response");
  const usage = $("#first-breath-guide-usage");
  const bodyConsent = document.querySelector("[data-first-breath-guide-body]");
  if (panel) panel.setAttribute("aria-busy", String(state.firstBreathGuideStreaming));
  if (status?.isConnected) status.textContent = state.firstBreathGuideStatus;
  if (response?.isConnected) {
    response.textContent = state.firstBreathGuideResponse || "No manual Guide reflection has been requested. The blessing is complete; any after-save Svobo-Guide response is shown separately.";
  }
  if (usage?.isConnected) usage.textContent = state.firstBreathGuideUsage;
  if (bodyConsent) bodyConsent.checked = state.firstBreathGuideIncludeBody;
  const ask = document.querySelector("[data-first-breath-guide-ask]");
  const stop = document.querySelector("[data-first-breath-guide-stop]");
  if (ask) ask.disabled = state.firstBreathGuideStreaming;
  if (stop) stop.disabled = !state.firstBreathGuideStreaming;
}

function resetFirstBreathGuideReflection(message = "") {
  window.FIRST_BREATH_AI?.stop();
  state.firstBreathGuideRequestToken += 1;
  state.firstBreathGuideStreaming = false;
  state.firstBreathGuideEntryId = "";
  state.firstBreathGuideIncludeBody = true;
  state.firstBreathGuideIncludeMeridian = false;
  state.firstBreathGuideIncludePulse = false;
  state.firstBreathGuideIncludePatterns = false;
  state.firstBreathGuideIncludeHistory = true;
  state.firstBreathGuideIncludeCorrespondence = true;
  state.firstBreathGuideIncludeBodyStudy = true;
  state.firstBreathGuideIncludePersonalMemory = true;
  state.firstBreathGuideIncludePulseStudy = false;
  state.firstBreathGuideAtlasContext = null;
  state.firstBreathGuideResponse = "";
  state.firstBreathGuideUsage = "";
  state.firstBreathGuideStatus = message || (state.firstBreathGuideEnabled
    ? "Manual Guide ready. Ask the Guide sends this panel’s request. The after-save choice is separate."
    : "The manual Guide is off. The local Triune Blessing is complete; any chosen after-save Svobo-Guide response is shown separately.");
}

function updateAutomaticTerraJob(job) {
  state.firstBreathAutoJobId = job.id || state.firstBreathAutoJobId;
  const messages = {queued:"Svobo-Guide response queued. Starting one request…",running:"Svobo-Guide is composing this saved entry's response.",complete:"Svobo-Guide response complete and saved with this journal entry.",partial:"Svobo-Guide partial reply saved. No automatic retry will run; ask a deliberate follow-up to continue.",uncertain:"The response outcome is uncertain. Check saved status; no automatic retry will run.",failed:"The response failed. Your journal remains saved."};
  state.firstBreathAutoStatus = messages[job.state] || job.error || "Response status is available in the private ledger.";
  if (job.pulseStudy?.enabled) state.firstBreathAutoStatus += ` Pulse study context: ${job.pulseStudy.count} matching titles; saved choices and recent offers considered.`;
  if (job.correspondenceContext?.enabled) state.firstBreathAutoStatus += ` Correspondence references: ${job.correspondenceContext.count} matched rows from ${job.correspondenceContext.catalogRowCount} published rows.`;
  if (job.error) state.firstBreathAutoStatus += " " + job.error;
  if (typeof job.text === "string") state.firstBreathAutoResponse = job.text;
  renderFirstBreathDailyPractice(window.FIRST_BREATH_DAILY.currentRay(window.FIRST_BREATH_GATEWAY));
}
async function startAutomaticTerraJob(entry, choices) {
  state.firstBreathAutoStatus = "Journal saved to cloud. Preparing one Svobo-Guide response…";
  state.firstBreathAutoResponse = "";
  state.firstBreathAutoJobId = "";
  renderFirstBreathDailyPractice(window.FIRST_BREATH_DAILY.currentRay(window.FIRST_BREATH_GATEWAY));
  try { await window.FIRST_BREATH_AUTO.start(entry, choices, updateAutomaticTerraJob); }
  catch (error) { state.firstBreathAutoStatus = error.message || "Response could not be confirmed; your journal is saved."; renderFirstBreathDailyPractice(window.FIRST_BREATH_DAILY.currentRay(window.FIRST_BREATH_GATEWAY)); }
}

async function askFirstBreathGuide() {
  const guide = window.FIRST_BREATH_AI;
  const entry = state.firstBreathDailyLastEntry;
  if (!guide || !entry || state.firstBreathGuideStreaming) return;
  const entryId = String(entry.id || "current-entry");
  const token = state.firstBreathGuideRequestToken + 1;
  state.firstBreathGuideRequestToken = token;
  state.firstBreathGuideEntryId = entryId;
  state.firstBreathGuideResponse = "";
  state.firstBreathGuideUsage = "";
  state.firstBreathGuideStreaming = true;
  state.firstBreathGuideStatus = "Preparing selected local Atlas context...";
  renderFirstBreathDailyPractice(window.FIRST_BREATH_DAILY.currentRay(window.FIRST_BREATH_GATEWAY));
  try {
    state.firstBreathGuideAtlasContext = await prepareFirstBreathGuideContext(entry);
  } catch {
    state.firstBreathGuideAtlasContext = null;
  }
  state.firstBreathGuideStatus = "Opening the trusted local Guide connection...";
  renderFirstBreathDailyPractice(window.FIRST_BREATH_DAILY.currentRay(window.FIRST_BREATH_GATEWAY));
  let finished = false;
  let failed = false;

  guide.ask({
    entry,
    mode: state.firstBreathGuideMode,
    includeBodySignal: state.firstBreathGuideIncludeBody,
    includeJournalHistory: state.firstBreathGuideIncludeHistory,
    includeCorrespondence: state.firstBreathGuideIncludeCorrespondence,
    includeBodyStudy: state.firstBreathGuideIncludeBodyStudy,
    includePersonalMemory: state.firstBreathGuideIncludePersonalMemory,
    includePulseStudy: state.firstBreathGuideIncludePulseStudy,
    atlasContext: state.firstBreathGuideAtlasContext,
    onEvent(event) {
      const currentEntryId = String(state.firstBreathDailyLastEntry?.id || "current-entry");
      if (state.firstBreathGuideRequestToken !== token || currentEntryId !== entryId) return;
      if (event.type === "meta") {
        state.firstBreathGuideStatus = `${event.modelLabel || "Svobo-Guide"} is reflecting in ${event.mode || state.firstBreathGuideMode} mode. ${event.journalHistory?.enabled ? `Selected journal history: ${event.journalHistory.count} entries.` : "Saved journal history is off."} ${event.pulseStudy?.enabled ? `Pulse study context: ${event.pulseStudy.count} matching titles; saved choices and recent offers considered.` : "Pulse study context is off."} ${event.correspondenceContext?.enabled ? `Correspondence references: ${event.correspondenceContext.count} matched rows.` : "Correspondence retrieval is off."} Public web search is off.`;
      } else if (event.type === "text" && typeof event.delta === "string") {
        state.firstBreathGuideResponse += event.delta;
      } else if (event.type === "usage") {
        state.firstBreathGuideUsage = `This reflection used ${Number(event.inputTokens || 0).toLocaleString()} input and ${Number(event.outputTokens || 0).toLocaleString()} output tokens.`;
      } else if (event.type === "error") {
        failed = true;
        state.firstBreathGuideStreaming = false;
        state.firstBreathGuideStatus = event.message || "The Guide connection stopped safely.";
      } else if (event.type === "done") {
        finished = true;
        state.firstBreathGuideStreaming = false;
        const partial = event.responseCompletion?.status === "incomplete";
        state.firstBreathGuideStatus = partial ? "Partial reflection received. Saving its completion receipt; no automatic retry will run." : "Reflection complete. Saving the verbatim response to the separate local transcript archive...";
        archiveFirstBreathGuideTranscript(entry, state.firstBreathGuideResponse, event)
          .then(() => {
            if (state.firstBreathGuideRequestToken !== token) return;
            state.firstBreathGuideStatus = partial ? "Partial reflection saved with its completion receipt. Ask a deliberate follow-up if you want to continue; no automatic retry ran." : "Reflection complete. The verbatim response is in the local transcript archive; future shared AI context uses a linked summary, not the full transcript.";
            syncFirstBreathGuideDom();
          })
          .catch(() => {
            if (state.firstBreathGuideRequestToken !== token) return;
            state.firstBreathGuideStatus = partial ? "Partial reflection remains on this screen; the transcript archive is unavailable. No automatic retry ran." : "Reflection complete. The transcript archive is unavailable, so this response remains only on the current screen.";
            syncFirstBreathGuideDom();
          });
      }
      syncFirstBreathGuideDom();
    }
  }).catch((error) => {
    if (state.firstBreathGuideRequestToken !== token) return;
    failed = true;
    state.firstBreathGuideStreaming = false;
    if (error?.name === "AbortError") {
      state.firstBreathGuideStatus = "Reflection stopped. Any partial text remains temporary on this screen.";
    } else {
      state.firstBreathGuideStatus = error?.message || "The Guide connection stopped safely. The local ritual remains fully available.";
    }
    syncFirstBreathGuideDom();
  }).finally(() => {
    if (state.firstBreathGuideRequestToken !== token) return;
    state.firstBreathGuideStreaming = false;
    state.firstBreathGuideIncludeBody = true;
    if (!finished && !failed && !state.firstBreathGuideStatus.includes("stopped")) {
      state.firstBreathGuideStatus = "The reflection stream closed safely. Nothing was remembered.";
    }
    syncFirstBreathGuideDom();
  });
}

function renderFirstBreathDailyRecent(entries, sharedCompletions = []) {
  const localEntries = entries.map((entry) => `
    <article>
      <span>${escapeHtml(entry.localDate)} / ${escapeHtml(entry.globalStateCode)}</span>
      <strong>${escapeHtml(entry.globalStateName)} - ${escapeHtml(entry.subStateName || entry.subState)}</strong>
      <p>${escapeHtml(entry.needPrayer || entry.mainEvent || "One breath recorded.")}</p>
      <small>${escapeHtml(entry.resonanceFeedback?.category || "resonance not scored yet")}</small>
    </article>`).join("");
  const sharedEntries = sharedCompletions.map((entry) => `
    <article>
      <span>${escapeHtml(entry.completed_breath_date)} / ${escapeHtml(entry.selected_state)}</span>
      <strong>Shared First Breath record</strong>
      <p>Complete local journey fields are available through the local ledger.</p>
      <small>Shared Journey Ledger</small>
    </article>`).join("");
  return localEntries || sharedEntries || `<p>No local Daily Breath entries or shared First Breath completions yet.</p>`;
}

function refreshFirstBreathDailyRecent() {
  const daily = window.FIRST_BREATH_DAILY;
  const node = $("#first-breath-daily-recent");
  if (!daily || !node) return;
  Promise.all([
    daily.listEntries(8),
    fetch(JOURNEY_LEDGER_COMPLETIONS_ENDPOINT)
      .then((response) => response.ok ? response.json() : { entries: [] })
      .then((payload) => Array.isArray(payload.entries) ? payload.entries : [])
      .catch(() => [])
  ])
    .then(([entries, sharedCompletions]) => { if (node.isConnected) node.innerHTML = renderFirstBreathDailyRecent(entries, sharedCompletions); })
    .catch((error) => { if (node.isConnected) node.innerHTML = `<p>${escapeHtml(error.message)}</p>`; });
}

function collectFirstBreathDailyForm(form) {
  const daily = window.FIRST_BREATH_DAILY;
  const gateway = window.FIRST_BREATH_GATEWAY;
  const data = new FormData(form);
  return daily.normalizeEntry({
    globalStateId: state.firstBreathState,
    subState: data.get("subState"),
    energyLevel: data.get("energyLevel"),
    realmId: data.get("realmId"),
    journalTermIds: data.getAll("journalTermIds"),
    moodTags: data.getAll("moodTags"),
    bodySignal: data.get("bodySignal"),
    mainEvent: data.get("mainEvent"),
    needPrayer: data.get("needPrayer"),
    cosmicClockPosition: data.get("cosmicClockPosition"),
    spiralPosition: data.get("spiralPosition"),
    freeReflection: data.get("freeReflection"),
    ascensionSpiralNote: data.get("ascensionSpiralNote"),
    rayDay: daily.currentRay(gateway),
    ...window.SVO_ASCENSION_JOURNAL?.read(form)
  }, gateway);
}

function updateFirstBreathDailyMessage(message) {
  state.firstBreathDailyMessage = message;
  const node = $("#first-breath-daily-message");
  if (node) node.textContent = message;
}

function downloadFirstBreathDailyJson(payload) {
  const blob = new Blob([payload], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `first-breath-daily-practice-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 800);
}

function formatFirstBreathMemoryTime(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "unknown local time";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Phoenix",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

function updateFirstBreathMemoryStatus(message) {
  const node = $("#first-breath-memory-status");
  if (node) node.textContent = message;
}

let firstBreathMemoryEditReturnFocus = null;

function resetFirstBreathMemoryForm() {
  const form = $("#first-breath-memory-form");
  if (!form) return;
  form.reset();
  const id = $("#first-breath-memory-id");
  const save = form.querySelector("[data-first-breath-memory-save]");
  const cancel = form.querySelector("[data-first-breath-memory-cancel]");
  if (id) id.value = "";
  if (save) save.textContent = "Save memory locally";
  if (cancel) cancel.hidden = true;
}

function renderFirstBreathMemoryList(memories) {
  if (!memories.length) return `<li class="first-breath-memory-empty">No memories saved. Nothing is hidden or automatic.</li>`;
  return memories.map((memory) => {
    const id = escapeHtml(memory.id);
    const title = escapeHtml(memory.title);
    return `
      <li>
        <article class="first-breath-memory-item">
          <div>
            <h4>${title}</h4>
            <p>${escapeHtml(memory.text)}</p>
            <time datetime="${escapeHtml(memory.updatedAt)}">Updated ${escapeHtml(formatFirstBreathMemoryTime(memory.updatedAt))} Phoenix time</time>
          </div>
          <div class="first-breath-memory-item-actions">
            <button type="button" data-first-breath-memory-edit="${id}" aria-label="Edit ${title}">Edit</button>
            <details class="first-breath-memory-delete">
              <summary aria-label="Delete ${title}">Delete</summary>
              <div>
                <p>Delete <strong>${title}</strong> from this browser? This cannot be undone unless Boda exported a copy.</p>
                <button type="button" class="is-danger" data-first-breath-memory-delete="${id}">Delete permanently</button>
                <button type="button" class="is-quiet" data-first-breath-memory-delete-cancel>Cancel</button>
              </div>
            </details>
          </div>
        </article>
      </li>`;
  }).join("");
}

function refreshFirstBreathMemoryList() {
  const memory = window.FIRST_BREATH_MEMORY;
  const list = $("#first-breath-memory-list");
  const count = $("#first-breath-memory-count");
  if (!memory || !list) {
    updateFirstBreathMemoryStatus("Guide Memory module is unavailable. Nothing was saved.");
    return Promise.resolve([]);
  }
  return memory.listMemories()
    .then((memories) => {
      if (list.isConnected) list.innerHTML = renderFirstBreathMemoryList(memories);
      if (count?.isConnected) count.textContent = `${memories.length} saved locally`;
      return memories;
    })
    .catch((error) => {
      if (list.isConnected) list.innerHTML = `<li class="first-breath-memory-empty">Cabinet stopped: ${escapeHtml(error.message)}</li>`;
      if (count?.isConnected) count.textContent = "unavailable";
      updateFirstBreathMemoryStatus(`Cabinet stopped: ${error.message} Nothing was changed.`);
      return [];
    });
}

function downloadFirstBreathMemoryJson(payload) {
  const text = JSON.stringify(payload, null, 2);
  const blob = new Blob([text], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `first-breath-manual-memory-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 800);
}

function renderTwelveStudy() {
  const wheel = $("#twelve-study-wheel");
  if (!wheel) return;
  const categories = atlas.heartField144.categories;
  const nodes = categories.map((category, index) => {
    const angle = (-60 + index * 30) * (Math.PI / 180);
    const x = 50 + 42 * Math.cos(angle);
    const y = 50 + 42 * Math.sin(angle);
    return `<button type="button" data-heart-section="${heartSelfPortraitByCategory(category.id).id}" data-jump="heartfield" style="left:${x}%;top:${y}%;--twelve:${category.color}"><span>${category.number}</span><strong>${escapeHtml(category.name)}</strong></button>`;
  }).join("");
  wheel.innerHTML = `${nodes}<div><strong>12</strong><span>becomes</span><b>144</b></div>`;
}

function renderMemoryHearth() {
  window.SVO_HEARTH_RECORDS?.mount();
  const seal = $("#memory-hearth-seal");
  if (!seal) return;
  const stations = ["Ground", "Breath", "Source", "Data", "Body", "Earth", "Color", "Motion", "Voice", "Evidence", "Reflection", "Future"];
  const flames = ["Canonical", "Mineral", "TCM", "Crystal", "Spiritual", "Bodywork", "Science", "Bridge", "Reflection"];
  const stationMarkup = stations.map((name, index) => {
    const angle = (-60 + index * 30) * (Math.PI / 180);
    const x = 50 + 43 * Math.cos(angle);
    const y = 50 + 43 * Math.sin(angle);
    return `<span class="memory-station" style="left:${x}%;top:${y}%;--station-index:${index}"><i>${String(index + 1).padStart(2, "0")}</i><strong>${escapeHtml(name)}</strong></span>`;
  }).join("");
  const flameMarkup = flames.map((name, index) => `<span class="memory-flame" style="--flame-index:${index}"><i></i><strong>${escapeHtml(name)}</strong></span>`).join("");
  seal.classList.toggle("is-awake", state.memoryCeremonyActive);
  seal.innerHTML = `${heartSparkfield(96, ["#fffdf4", "#22d3ee", "#ff35a8", "#ffc928", "#8d45ff", "#00bf68"], state.memoryCeremonyActive ? "spiral" : "random")}${stationMarkup}<div class="memory-flame-grid">${flameMarkup}</div><div class="memory-white-fire"><strong>REMEMBER</strong><span>12 stations</span><span>9 flames</span><b>144 field</b></div>`;
  $("#memory-hearth-status").innerHTML = state.memoryCeremonyActive
    ? `<strong>The Hearth is awake.</strong><span>The visual ceremony is active. It does not run checks or certify a checkpoint.</span>`
    : `<strong>The Hearth is resting.</strong><span>Ceremony is a visual remembrance; actual checks and their limits belong in the record cabinet.</span>`;
  const button = $("[data-memory-ceremony]");
  if (button) button.textContent = state.memoryCeremonyActive ? "Ceremony Awakened" : "Begin Ceremony";
}

function imageResonanceRecordMatches(record, filterId) {
  if (filterId === "all") return true;
  const normalizedTags = (record.tags || []).map((tag) => String(tag).toLowerCase().replace(/\s+/g, ""));
  if (filterId === "canon") return ["canon", "treat_as_canon"].includes(record.canonStatus) || record.assetStatus === "canon_governing_reference";
  if (filterId === "candidate") return record.canonStatus === "candidate" || record.assetStatus === "candidate_artifact";
  return record.relatedRealm === filterId || normalizedTags.includes(String(filterId).toLowerCase().replace(/\s+/g, ""));
}

function renderImageResonanceLibrary() {
  const mount = $("#image-resonance-library");
  if (!mount) return;
  const registry = imageResonanceRegistry();
  const records = registry.records || [];
  const filters = registry.filters || [];
  const visibleRecords = records.filter((record) => imageResonanceRecordMatches(record, state.imageResonanceFilter));
  if (!records.some((record) => record.id === state.selectedImageResonance)) {
    state.selectedImageResonance = records[0]?.id || "";
  }
  if (visibleRecords.length && !visibleRecords.some((record) => record.id === state.selectedImageResonance)) {
    state.selectedImageResonance = visibleRecords[0].id;
  }
  const selected = records.find((record) => record.id === state.selectedImageResonance) || visibleRecords[0] || records[0];
  const filterMarkup = filters.map((filter) => {
    const active = filter.id === state.imageResonanceFilter;
    return `<button type="button" data-image-resonance-filter="${escapeHtml(filter.id)}" class="${active ? "is-active" : ""}" aria-pressed="${String(active)}">${escapeHtml(filter.label)}</button>`;
  }).join("");
  const recordMarkup = visibleRecords.map((record) => {
    const active = selected?.id === record.id;
    return `<button type="button" class="image-resonance-card ${active ? "is-active" : ""}" data-image-resonance-record="${escapeHtml(record.id)}">
      <span>${escapeHtml(record.assetStatus.replaceAll("_", " "))}</span>
      <strong>${escapeHtml(record.title)}</strong>
      <small>${escapeHtml(record.visualRole)}</small>
    </button>`;
  }).join("");
  const selectedTags = (selected?.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
  const realmButton = selected && IMAGE_RESONANCE_VIEW_TARGETS.has(selected.relatedRealm)
    ? `<button type="button" data-image-resonance-realm="${escapeHtml(selected.relatedRealm)}">Open ${escapeHtml(selected.relatedRealm === "firstbreath" ? "First Breath" : selected.relatedRealm)}</button>`
    : "";
  const selectedDetail = selected ? `
    <article class="image-resonance-detail">
      <div class="image-resonance-detail-head">
        <div>
          <p class="eyebrow">${escapeHtml(selected.canonStatus.replaceAll("_", " "))} / ${escapeHtml(selected.relatedRealm)}</p>
          <h3>${escapeHtml(selected.title)}</h3>
        </div>
        <div class="image-resonance-tags">${selectedTags}</div>
      </div>
      <p>${escapeHtml(selected.resonanceNotes)}</p>
      <dl>
        <div><dt>File</dt><dd>${escapeHtml(selected.fileName)}</dd></div>
        <div><dt>Status</dt><dd>${escapeHtml(selected.assetStatus.replaceAll("_", " "))}</dd></div>
        <div><dt>Role</dt><dd>${escapeHtml(selected.visualRole)}</dd></div>
        <div><dt>Size</dt><dd>${escapeHtml(selected.fileSize || "not recorded yet")}</dd></div>
        <div><dt>Source</dt><dd>${escapeHtml(selected.sourcePath)}</dd></div>
      </dl>
      <div class="image-resonance-boundary">
        <strong>${selected.importedToApp ? "Rendered app asset" : "External metadata only"}</strong>
        <span>${selected.importedToApp ? "This record is approved for app rendering." : "This asset remains outside the app bundle until a later curated import packet approves it."}</span>
      </div>
      ${realmButton}
    </article>` : `<article class="image-resonance-detail"><p>No image resonance records match this filter yet.</p></article>`;
  mount.innerHTML = `
    <div class="image-resonance-heading">
      <div>
        <p class="eyebrow">Image Resonance Library / V0.1</p>
        <h2 id="image-resonance-title">Image Resonance Library</h2>
        <p>${escapeHtml(registry.boundary || "Metadata-first visual memory registry.")}</p>
      </div>
      <span>${records.length} records</span>
    </div>
    <div class="image-resonance-filters">${filterMarkup}</div>
    <div class="image-resonance-layout">
      <div class="image-resonance-list">${recordMarkup}</div>
      ${selectedDetail}
    </div>`;
}

function renderChakraDoorway() {
  const mount = $("#chakra-doorway");
  if (!mount) return;
  const doorway = imageResonanceRegistry().chakraDoorway;
  if (!doorway) {
    mount.innerHTML = "";
    return;
  }
  mount.innerHTML = `
    <div class="chakra-doorway-copy">
      <p class="eyebrow">Twelve Centers / Source Map Doorway</p>
      <h2 id="chakra-doorway-title">${escapeHtml(doorway.title)}</h2>
      <p>${escapeHtml(doorway.description)}</p>
      <strong>${escapeHtml(doorway.status.replaceAll("_", " "))}</strong>
      <button type="button" class="chakra-doorway-open" data-view="chakras">Open Chakra Room</button>
    </div>
    <div class="chakra-doorway-grid">
      <section>
        <h3>Boundary</h3>
        <ul>${doorway.boundaryNotes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
      </section>
      <section>
        <h3>Future Schema Seeds</h3>
        <div>${doorway.futureSchema.map((field) => `<span>${escapeHtml(field)}</span>`).join("")}</div>
      </section>
    </div>`;
}

function chakraColor(profile) {
  if (profile?.paletteSlot) return `var(--svo-ray-${String(profile.paletteSlot).padStart(2,"0")}-seed)`;
  const colors = {
    root: "#ff2f4f",
    sacral: "#ff7a1a",
    "solar-plexus": "#ffc928",
    heart: "#00bf68",
    throat: "#22d3ee",
    "third-eye": "#176bff",
    crown: "#8d45ff"
  };
  return colors[profile?.id] || "#ff35a8";
}

function renderChakraLabeledValues(values = []) {
  return values.map((entry) => `
    <div class="chakra-labeled-value">
      <strong>${escapeHtml(entry.value)}</strong>
      <span>${escapeHtml(entry.evidenceLabel.replaceAll("_", " "))}</span>
      <p>${escapeHtml(entry.note)}</p>
    </div>
  `).join("");
}

function renderChakraSourceBlocks(blocks = []) {
  return blocks.map((block) => `
    <article class="chakra-source-block">
      <span>${escapeHtml(block.evidenceLabel.replaceAll("_", " "))}</span>
      <h4>${escapeHtml(block.label)}</h4>
      <p>${escapeHtml(block.text)}</p>
    </article>
  `).join("");
}

function renderChakraRoom() {
  const mount = $("#chakra-room");
  if (!mount) return;
  const room = chakraRoomData();
  const profiles = room.profiles || [];
  const selected = chakraById(state.selectedChakra);
  if (!profiles.length || !selected) {
    mount.innerHTML = `<section class="notice-band"><strong>Chakra Room.</strong><span>Source map data is not loaded yet.</span></section>`;
    return;
  }
  state.selectedChakra = selected.id;
  const gates = profiles.map((profile) => {
    const active = profile.id === selected.id;
    return `<button type="button" class="chakra-gate-button ${active ? "is-active" : ""}" data-chakra-id="${escapeHtml(profile.id)}" style="--chakra-color:${chakraColor(profile)}" aria-pressed="${String(active)}">
      <span>${profile.number}</span>
      <strong>${escapeHtml(profile.commonName)}</strong>
      <small>${escapeHtml(profile.sanskritName)}</small>
    </button>`;
  }).join("");
  const pendingSystems = selected.correspondencesPending.map((link) => `<span>${escapeHtml(link.system)}</span>`).join("");
  const sourceLabels = room.sourceLabels.map((label) => `<span>${escapeHtml(label.replaceAll("_", " "))}</span>`).join("");
  const sourceRegistry = room.sourceRegistry.map((source) => `
    <article>
      <span>${escapeHtml(source.evidenceLabel.replaceAll("_", " "))}</span>
      <strong>${escapeHtml(source.label)}</strong>
      <p>${escapeHtml(source.text)}</p>
    </article>
  `).join("");

  mount.innerHTML = `
    <div class="chakra-room-hero">
      <div>
        <p class="eyebrow">${escapeHtml(room.status.replaceAll("_", " "))}</p>
        <h1 id="chakra-room-title">${escapeHtml(room.title)}: ${escapeHtml(room.subtitle)}</h1>
        <p>${escapeHtml(room.boundary)}</p>
      </div>
      <div class="chakra-white-column" aria-hidden="true">
        ${[...profiles].reverse().map((profile) => `<i title="${escapeHtml(profile.commonName)}" style="--chakra-color:${chakraColor(profile)}"></i>`).join("")}
      </div>
    </div>
    <section class="chakra-boundary-banner" role="note">
      <strong>Layer boundary.</strong>
      <span>Twelve embodied centers: seven major centers, secret heart/thymus, two palms, and two soles. I AM teaching, project placements, and comparison traditions stay labeled.</span>
    </section>
    <div id="chakra-radiance-controls"></div>
    ${window.SVO_CHAKRA_STUDY?.diagram(selected.id) || ""}
    <div class="chakra-room-layout">
      <aside class="chakra-gate-column" aria-label="Twelve chakra centers">${gates}</aside>
      <article class="chakra-detail-panel" style="--chakra-color:${chakraColor(selected)}">
        <div class="chakra-detail-heading">
          <p class="eyebrow">Gate ${selected.number} / ${escapeHtml(selected.sanskritName)}</p>
          <h2>${escapeHtml(selected.commonName)}</h2>
          ${window.SVO_CHAKRA_STUDY?.coordinates(selected) || ""}
          <p>${escapeHtml(selected.meaning)}</p>
        </div>
        <div class="chakra-field-grid">
          <section><h3>Symbolic Body Zone</h3><p>${escapeHtml(selected.bodyZoneSymbolic)}</p></section>
          <section><h3>Core Themes</h3><p>${escapeHtml(selected.coreThemes.join(", "))}</p></section>
          <section><h3>Shadow Themes</h3><p>${escapeHtml(selected.shadowThemes.join(", "))}</p></section>
          <section><h3>Boundary Note</h3><p>${escapeHtml(selected.boundaryNote)}</p></section>
        </div>
        <div class="chakra-tradition-grid">
          <section><h3>Color Tradition</h3>${renderChakraLabeledValues(selected.colorTradition)}</section>
          <section><h3>Element Tradition</h3>${renderChakraLabeledValues(selected.elementTradition)}</section>
          <section><h3>Sound / Seed Syllable</h3>${renderChakraLabeledValues(selected.soundOrSeedSyllable)}</section>
        </div>
        <section class="chakra-svobodaverse-reflection">
          <h3>Svobodaverse Reflection</h3>
          <p>${escapeHtml(selected.svobodaverseReflection)}</p>
          <strong>${escapeHtml(selected.reflectionPrompt)}</strong>
        </section>
        <section>
          <div class="section-heading compact-heading">
            <p class="eyebrow">Source Blocks</p>
            <h3>Each layer stays visible.</h3>
          </div>
          <div class="chakra-source-grid">${renderChakraSourceBlocks(selected.sourceBlocks)}</div>
        </section>
        <section class="chakra-pending-links">
          ${window.SVO_CHAKRA_STUDY?.links(selected.id) || ""}
          <h3>Everything Goes With Everything / Parked Links</h3>
          <p>These links are prepared as correspondence_pending only. They are not active oil, mineral, body, meridian, or care instructions.</p>
          <div>${pendingSystems}</div>
        </section>
      </article>
    </div>
    <section class="chakra-source-map">
      <div>
        <p class="eyebrow">Evidence / Source Labels</p>
        <h2>The room begins by keeping its claim layers visible.</h2>
        <div class="chakra-chip-row">${sourceLabels}</div>
      </div>
      <div class="chakra-source-registry">${sourceRegistry}</div>
      <div class="chakra-overlay-parking">
        <strong>${escapeHtml(room.bodyOverlayParking.status.replaceAll("_", " "))}</strong>
        <span>${escapeHtml(room.bodyOverlayParking.note)}</span>
      </div>
    </section>`;
  window.SVO_CHAKRA_RADIANCE?.mount();
}

function elementWheelPoints(radius = 38) {
  const center = 50;
  return atlas.elements.map((element, index) => {
    const angle = (-90 + index * 72) * (Math.PI / 180);
    return {
      element,
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle)
    };
  });
}

function cycleConnections(cycleKey) {
  const path = atlas.cycles[cycleKey].path;
  if (cycleKey === "sheng" || cycleKey === "ke") {
    return path.slice(0, -1).map((name, index) => [name, path[index + 1]]);
  }
  const separator = cycleKey === "cheng" ? " overacts on " : " insults ";
  return path.map((entry) => entry.split(separator));
}

function shortenBeam(from, to, startOffset = 9, endOffset = 10) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.hypot(dx, dy) || 1;
  const ux = dx / distance;
  const uy = dy / distance;
  return {
    x1: from.x + ux * startOffset,
    y1: from.y + uy * startOffset,
    x2: to.x - ux * endOffset,
    y2: to.y - uy * endOffset
  };
}

function renderCycleBeams(points) {
  const pointByName = Object.fromEntries(points.map((point) => [point.element.name, point]));
  const accentByCycle = {
    sheng: "#21d98f",
    ke: "#22d3ee",
    cheng: "#ff3158",
    wu: "#a855f7"
  };
  const beams = cycleConnections(state.selectedCycle).map(([fromName, toName], index) => {
    const from = pointByName[fromName];
    const to = pointByName[toName];
    if (!from || !to) return "";
    const line = shortenBeam(from, to);
    const fromColor = getElementColor(fromName);
    const toColor = getElementColor(toName);
    const markerId = `cycle-arrow-${state.selectedCycle}-${index}`;
    return `
      <defs>
        <marker id="${markerId}" viewBox="0 0 14 14" refX="11" refY="7" markerWidth="7" markerHeight="7" orient="auto" markerUnits="strokeWidth">
          <path d="M1,1 L12,7 L1,13 L4,7 Z" fill="${toColor}" stroke="#fffdf4" stroke-width="0.8" />
          <path d="M4,4 L10,7 L4,10 L6,7 Z" fill="${fromColor}" />
        </marker>
      </defs>
      <path class="cycle-beam-halo" style="stroke:${toColor};--beam-destination:${toColor};" d="M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}" />
      <path class="cycle-beam-color" style="stroke:${fromColor};--beam-source:${fromColor};" d="M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}" />
      <path class="cycle-beam-pulse" style="--beam-delay:${(-index * 0.22).toFixed(2)}s;--cycle-accent:${accentByCycle[state.selectedCycle]};" d="M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}" marker-end="url(#${markerId})" />`;
  }).join("");
  return `<svg class="cycle-beams cycle-${state.selectedCycle}" style="--cycle-accent:${accentByCycle[state.selectedCycle]};" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${beams}</svg>`;
}

function nodeReadingInk(hex) {
  const values=hex.replace("#","").match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
  const luminance=values.reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
  return (luminance+.05)/.05 >=1.05/(luminance+.05)?"#000000":"#ffffff";
}

function renderWheel() {
  const wheel = $("#element-wheel");
  const points = elementWheelPoints();
  const nodes = points.map(({ element, x, y }) => {
    return `
      <button class="element-node ${state.selectedElement === element.name ? "is-selected" : ""}"
        type="button"
        style="left:${x}%;top:${y}%;background:${element.color};--node-reading-ink:${nodeReadingInk(element.color)};"
        data-element="${escapeHtml(element.name)}">
        <strong>${escapeHtml(element.name)}</strong>
        <small>${escapeHtml(element.yinOrgan)} / ${escapeHtml(element.yangOrgan)}</small>
      </button>`;
  }).join("");
  const cycle = atlas.cycles[state.selectedCycle];
  wheel.innerHTML = `
    ${renderCycleBeams(points)}
    ${nodes}
    <div class="wheel-center">
      <span>
        <strong>${escapeHtml(cycle.name)}</strong>
        <small>${escapeHtml(cycle.path.join(" -> "))}</small>
      </span>
    </div>`;
}

function renderSummary() {
  const selected = elementByName(state.selectedElement);
  const summary = $("#summary-grid");
  const cards = [
    {
      title: `${selected.name} Element`,
      text: `${selected.season}, ${selected.direction}. ${selected.emotionImbalanced} becomes ${selected.emotionBalanced}.`,
      tags: [selected.yinOrgan, selected.yangOrgan, selected.spirit, selected.sense]
    },
    {
      title: "Cycle Teaching",
      text: atlas.cycles[state.selectedCycle].summary,
      tags: atlas.cycles[state.selectedCycle].path.slice(0, 5)
    },
    {
      title: "Field Bridge",
      text: "The atlas keeps one radiant voice while labeling the kind of knowledge: mineral fact, tradition, science, bridge, and reflection.",
      tags: ["Layered Unified", "Educational", "Non-diagnostic"]
    }
  ];
  if (state.selectedElementBridge === "quartz-metal") {
    cards.unshift({
      title: "Quartz / SiO2 Bridge Active",
      text: "You arrived here from Quartz chemistry. The longer Quartz/Metal bridge panel is open below the wheel, keeping SiO2 chemistry separate from the reflective Metal correspondence.",
      tags: ["Quartz", "SiO2", "Metal", "Reflective Bridge"]
    });
  }
  summary.innerHTML = cards.map((item) => `
    <article class="info-card">
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
      <div class="tag-row">${item.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
    </article>
  `).join("");
}

function renderElements() {
  const bridgeContext = renderElementBridgeContext();
  $("#element-detail-grid").innerHTML = (bridgeContext ? bridgeContext : "") + atlas.elements
    .map((element) => `
      <article class="element-card" style="--accent:${element.color}">
        <p class="eyebrow">${escapeHtml(element.season)} / ${escapeHtml(element.direction)}</p>
        <h3>${escapeHtml(element.name)}: ${escapeHtml(element.emotionBalanced)}</h3>
        <p>${escapeHtml(element.reflection)}</p>
        <div class="correspondence-list">
          ${fact("Yin organ", element.yinOrgan)}
          ${fact("Yang organ", element.yangOrgan)}
          ${fact("Spirit", element.spirit)}
          ${fact("Tissue", element.tissue)}
          ${fact("Sense", element.sense)}
          ${fact("Taste", element.taste)}
          ${fact("Minerals", element.minerals.join(", "))}
          ${fact("Oils", element.oils.join(", "))}
        </div>
        <button class="secondary-action body-lens-action" type="button" data-body-element="${escapeHtml(element.name)}">Open ${escapeHtml(element.name)} Body Lens</button>
      </article>
    `).join("");
}

function renderElementBridgeContext() {
  if (state.selectedElementBridge !== "quartz-metal") return "";
  return `
    <article class="element-card element-bridge-context quartz-metal-map" style="--accent:#a9b7ff">
      <p class="eyebrow">Arrived From Quartz / SiO2 / HeartStone Bridge</p>
      <h3>Quartz enters the Metal field through clarity, refinement, structure, breath, and release.</h3>
      <p>Quartz is crystalline silicon dioxide: a repeating framework of silicon and oxygen. In the chemistry layer, silicon and oxygen remain chemical elements and SiO2 remains a mineral formula. In the HeartStone layer, Clear Quartz is currently held as a symbolic Metal correspondence because it reflects precision, transparency, clean structure, breath, release, and the capacity to separate signal from noise.</p>
      <p>Metal carries refinement, discernment, grief, release, breath, skin, Lung, Large Intestine, and the bright edge of truth. Clear Quartz mirrors this through clean transmission and ordered spaciousness. This is a reflective HeartStone correspondence, not chemical fact, not medical claim, and not a claim that silicon or oxygen are TCM elements.</p>
      <div class="quartz-metal-equation">
        <span>chemistry gives structure</span>
        <span>mineralogy gives form</span>
        <span>Metal gives meaning</span>
        <span>Boda's reflection gives living use</span>
      </div>
      <div class="formula-bridge-actions">
        <button class="formula-chip" type="button" data-periodic-formula="sio2">Return to SiO2</button>
        <button class="secondary-action" type="button" data-periodic-mineral="quartz">Open Quartz in LAPIDIS</button>
      </div>
      ${evidence("speculative_bridge", "HeartStone Elemental Correlation: source-grounded chemistry and source-grounded TCM principles remain separate from TriBodas co-created reflective mapping.")}
    </article>
  `;
}

function periodicPilotData() {
  return window.PERIODIC_TABLE_PILOT || { shellSlots: [], elements: [], formulas: [] };
}

function periodicElementBySymbol(symbol) {
  return periodicPilotData().elements.find((element) => element.symbol === symbol);
}

function periodicFormulaById(id) {
  return periodicPilotData().formulas.find((formula) => formula.id === id);
}

function periodicSourceById(id) {
  return periodicPilotData().sourceRecords.find((source) => source.id === id);
}

function renderPeriodicAtom(element) {
  const maxShell = Math.max(1, element.electronShells.length);
  const shellMarkup = element.electronShells.map((count, index) => {
    const shellNumber = index + 1;
    const electronMarkup = Array.from({ length: count }).map((_, electronIndex) => {
      const angle = (360 / count) * electronIndex;
      const delay = -((electronIndex * 0.19) + (index * 0.43));
      const drift = 3 + ((electronIndex + shellNumber) % 4);
      return `<i class="atom-electron" style="--electron-angle:${angle}deg;--electron-counter:${-angle}deg;--electron-delay:${delay.toFixed(2)}s;--electron-drift:${drift}deg"></i>`;
    }).join("");
    return `<div class="atom-shell shell-${shellNumber}" style="--shell-index:${shellNumber};--shell-total:${maxShell};--electron-count:${count}">${electronMarkup}</div>`;
  }).join("");
  return `
    <div class="periodic-atom-wrap">
      <div class="periodic-atom" aria-label="${escapeHtml(element.name)} educational shell diagram">
        ${shellMarkup}
        <div class="atom-nucleus">
          <strong>${escapeHtml(element.symbol)}</strong>
          <span>${escapeHtml(element.nucleusLabel)}</span>
        </div>
      </div>
      <small>Educational shell diagram / not scale or exact orbital model.</small>
    </div>
  `;
}

function renderPeriodicSources(sourceIds, options = {}) {
  const unique = [...new Set(sourceIds)].map(periodicSourceById).filter(Boolean);
  if (!unique.length) return "";
  const title = options.title || "Source / Verification";
  return `
    <section class="periodic-source-card">
      <p class="eyebrow">${escapeHtml(title)}</p>
      <div class="periodic-source-list">
        ${unique.map((source) => `
          <article>
            <span class="evidence-pill">${escapeHtml(source.layer)}</span>
            <h4>${escapeHtml(source.title)}</h4>
            <p>${escapeHtml(source.usedFor.join("; "))}</p>
            <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.url)}</a>
            <small>${escapeHtml(source.status)}</small>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderMineralFormulaBridge(mineral) {
  const pilot = periodicPilotData();
  const formula = pilot.formulas.find((item) => item.mineralId === mineral.id);
  if (!formula) return "";
  return `
    <section class="quartz-formula-bridge" style="${mineralPaletteVars(mineral)}">
      <div>
        <p class="eyebrow">Chemistry Doorway / Periodic Table Pilot</p>
        <h3>${escapeHtml(formula.label)} opens Silicon + Oxygen.</h3>
        <p>${escapeHtml(formula.summary)}</p>
        <p>${escapeHtml(formula.namingNote)}</p>
        <span class="evidence-pill">source anchored / Raman still source_to_verify</span>
        <small>${escapeHtml(formula.boundary)}</small>
      </div>
      <div class="formula-bridge-actions">
        <button class="formula-chip" type="button" data-periodic-formula="${escapeHtml(formula.id)}">${escapeHtml(formula.label)}</button>
        <button class="secondary-action" type="button" data-periodic-field-element="${escapeHtml(formula.symbolicElement)}">Open ${escapeHtml(formula.symbolicElement)} 5-Elements Field</button>
      </div>
    </section>
  `;
}

function renderQuartzMetalMapping(formula) {
  if (!formula || formula.mineralId !== "quartz") return "";
  return `
    <section class="quartz-metal-map">
      <p class="eyebrow">Reflective HeartStone Mapping / Quartz to Metal</p>
      <h3>Quartz enters the Metal field through clarity, refinement, structure, breath, and release.</h3>
      <p>As a mineral, Quartz is crystalline silicon dioxide: a clear repeating framework of silicon and oxygen. In HeartStone language, that physical clarity becomes a symbolic doorway. Quartz does not chemically belong to the TCM Metal phase; rather, Clear Quartz resonates with Metal qualities because it reflects precision, transparency, clean structure, and the capacity to separate signal from noise.</p>
      <p>Metal in the Five Elements carries refinement, discernment, grief, release, breath, and the bright edge of truth. Clear Quartz mirrors these qualities as a mineral of clean transmission: it gathers light, clarifies perception, and gives the field a feeling of ordered spaciousness.</p>
      <div class="quartz-metal-equation">
        <span>chemistry gives structure</span>
        <span>mineralogy gives form</span>
        <span>Metal gives meaning</span>
        <span>Boda's reflection gives living use</span>
      </div>
      ${evidence("speculative_bridge", "This is a reflective HeartStone correspondence, not a chemical fact, not a medical claim, and not a claim that silicon or oxygen are TCM elements.")}
    </section>
  `;
}

function renderElementalCorrelation(element) {
  const correlation = element?.heartstoneCorrelation;
  if (!correlation) return "";
  const primaryColor = getElementColor(correlation.primaryPhase) || element.colors?.[0] || "#8d45ff";
  const harmonicText = correlation.harmonicPhase ? ` / ${escapeHtml(correlation.harmonicPhase)} harmonic` : "";
  const sourceTags = (correlation.sourceIds || []).map((id) => `<span class="tag">${escapeHtml(id)}</span>`).join("");
  return `
    <section class="elemental-correlation-card" style="--correlation:${primaryColor};--tile-a:${element.colors?.[0] || primaryColor};--tile-b:${element.colors?.[1] || "#fff8a8"};--tile-c:${element.colors?.[2] || "#ff35a8"}">
      <div>
        <p class="eyebrow">HeartStone Elemental Correlation V0.1</p>
        <h3>${escapeHtml(element.name)}: ${escapeHtml(correlation.primaryPhase)} primary${harmonicText}</h3>
        <p>${escapeHtml(correlation.inOneBreath)}</p>
      </div>
      <div class="elemental-correlation-grid">
        <article>
          <span class="evidence-pill">scientific_evidence</span>
          <h4>Chemistry Layer</h4>
          <p>${escapeHtml(correlation.chemistryLayer)}</p>
        </article>
        <article>
          <span class="evidence-pill">source_to_verify</span>
          <h4>TCM Principle Layer</h4>
          <p>${escapeHtml(correlation.tcmPrincipleLayer)}</p>
        </article>
        <article>
          <span class="evidence-pill">speculative_bridge</span>
          <h4>TriBodas Reflective Mapping</h4>
          <p>${escapeHtml(correlation.reflectiveMapping)}</p>
        </article>
      </div>
      <p class="periodic-boundary">${escapeHtml(correlation.boundary)}</p>
      <div class="tag-row">${sourceTags}</div>
    </section>
  `;
}

function renderPeriodicTablePilot() {
  const root = $("#periodic-table-pilot");
  if (!root) return;
  const pilot = periodicPilotData();
  const formula = periodicFormulaById(state.periodicFormulaFocus) || pilot.formulas[0];
  const activeSymbols = new Set(formula?.elementSymbols || []);
  const selected = periodicElementBySymbol(state.selectedPeriodicElement) || periodicElementBySymbol(formula?.elementSymbols?.[0]) || pilot.elements[0];
  const selectedMinerals = (selected?.mineralIds || []).map(lapidisMineralById).filter(Boolean);
  const quartz = formula ? lapidisMineralById(formula.mineralId) : null;
  const formulaSources = formula?.sourceIds || [];
  const selectedSources = selected?.sourceIds || [];
  const correlationSources = selected?.heartstoneCorrelation?.sourceIds || [];
  const selectedBridgeElement = selected?.bridge?.tcmElement || formula.symbolicElement;
  const shell = pilot.shellSlots.map((slot) => {
    const element = periodicElementBySymbol(slot.symbol);
    const active = activeSymbols.has(slot.symbol);
    const selectedClass = selected?.symbol === slot.symbol ? "is-selected" : "";
    const activeClass = active ? "is-formula-highlight" : "";
    const futureClass = element ? "is-active-element" : "is-future";
    const style = element ? `--tile-a:${element.colors[0]};--tile-b:${element.colors[1]};--tile-c:${element.colors[2]};` : "";
    const label = element ? `${element.atomicNumber} ${element.name}` : "Future element profile";
    return `
      <button type="button"
        class="periodic-element-tile ${futureClass} ${activeClass} ${selectedClass}"
        style="grid-column:${slot.group};grid-row:${slot.period};${style}"
        ${element ? `data-periodic-element="${escapeHtml(element.symbol)}"` : "disabled"}
        title="${escapeHtml(label)}">
        <small>${element ? element.atomicNumber : ""}</small>
        <strong>${escapeHtml(slot.symbol)}</strong>
        <span>${element ? escapeHtml(element.name) : "future"}</span>
      </button>`;
  }).join("");

  root.innerHTML = `
    <div class="periodic-pilot">
      <section class="periodic-hero">
        <div>
          <p class="eyebrow">Matter Room / Source-Labeled Chemistry</p>
          <h1 id="periodic-title">Periodic Table of the Elements</h1>
          <p>${escapeHtml(pilot.scope)}</p>
          <div class="tag-row">
            <span class="tag">standard shell</span>
            <span class="tag">Quartz bridge</span>
            <span class="tag">Si + O + Fe active</span>
            <span class="tag">source_to_verify</span>
          </div>
        </div>
        <div class="periodic-formula-card">
          <span class="evidence-pill">Quartz / Formula Doorway</span>
          <button class="formula-chip is-large" type="button" data-periodic-formula="${escapeHtml(formula.id)}">${escapeHtml(formula.label)}</button>
          <p>${escapeHtml(formula.ratio)}. ${escapeHtml(formula.mineralogy)}</p>
        </div>
      </section>

      <section class="periodic-workspace">
        <div class="periodic-shell" aria-label="Periodic table pilot shell">
          ${shell}
        </div>

        <aside class="periodic-detail" style="--tile-a:${selected.colors[0]};--tile-b:${selected.colors[1]};--tile-c:${selected.colors[2]}">
          <div class="periodic-detail-head">
            ${renderPeriodicAtom(selected)}
            <div>
              <p class="eyebrow">${escapeHtml(selected.category)} / Period ${selected.period} / Group ${selected.group}</p>
              <h2><span>${escapeHtml(selected.symbol)}</span> ${escapeHtml(selected.name)}</h2>
              <p>${escapeHtml(selected.short)}</p>
            </div>
          </div>
          <div class="property-grid">
            ${fact("Atomic number", selected.atomicNumber)}
            ${fact("Relative atomic mass", selected.atomicMass)}
            ${fact("Category", selected.category)}
            ${fact("Block", selected.block)}
            ${fact("State at 20 C", selected.stateAt20C)}
            ${fact("CAS number", selected.casNumber)}
            ${fact("Electron configuration", selected.electronConfiguration)}
            ${fact("Shells", selected.electronShells.join(" / "))}
            ${fact("Valence electrons", selected.valenceElectrons)}
            ${fact("Quartz role", selected.chemistry)}
          </div>
          ${evidence(selected.sourceLayer, selected.sourceNote)}
          ${evidence(selected.sourceStatus, `Source IDs: ${selectedSources.join(", ")}`)}
          <div class="tag-row">
            ${(selected.formulaIds || []).map((id) => {
              const item = periodicFormulaById(id);
              return item ? `<button class="tag tag-button" type="button" data-periodic-formula="${escapeHtml(item.id)}">${escapeHtml(item.label)}</button>` : "";
            }).join("")}
            ${selectedMinerals.map((mineral) => `<button class="tag tag-button" type="button" data-periodic-mineral="${escapeHtml(mineral.id)}">${escapeHtml(mineral.name)}</button>`).join("")}
          </div>
        </aside>
      </section>

      <section class="periodic-bridge-grid">
        <article class="periodic-bridge-card">
          <span class="evidence-pill">Chemistry -> Mineral</span>
          <h3>${escapeHtml(formula.label)} as Quartz.</h3>
          <p>${escapeHtml(formula.summary)}</p>
          <p>${escapeHtml(formula.namingNote)}</p>
          <p class="periodic-boundary">${escapeHtml(formula.ramanStatus)}</p>
          <button class="primary-action" type="button" data-periodic-mineral="${escapeHtml(formula.mineralId)}">Open ${escapeHtml(formula.mineralName)} in LAPIDIS</button>
        </article>
        <article class="periodic-bridge-card is-symbolic">
          <span class="evidence-pill">Reflective bridge / not chemical fact</span>
          <h3>${escapeHtml(selected.name)} to the ${escapeHtml(selectedBridgeElement)} field.</h3>
          <p>${escapeHtml(selected.bridge.text)}</p>
          <p class="periodic-boundary">${escapeHtml(formula.boundary)}</p>
          <button class="secondary-action" type="button" data-periodic-field-element="${escapeHtml(selectedBridgeElement)}">Open ${escapeHtml(selectedBridgeElement)} in 5-Elements</button>
        </article>
      </section>
      ${renderElementalCorrelation(selected)}
      ${renderQuartzMetalMapping(formula)}
      ${renderPeriodicSources([...formulaSources, ...selectedSources, ...correlationSources, "rruff-quartz-record"], { title: "Source Drawer / Quartz Pilot Verification" })}
    </div>
  `;
}

function fact(label, value) {
  return `<div class="fact-line"><span>${escapeHtml(label)}</span>${escapeHtml(value)}</div>`;
}

function renderMeridianClock() {
  const clock = $("#meridian-clock");
  const time = phoenixTimeParts();
  const hour = Number(time.hour) % 24;
  const minute = Number(time.minute);
  const second = Number(time.second);
  const activeName = currentQiMeridian(hour);
  const orderedMeridians = QI_CLOCK_ORDER.map(meridianByName).filter(Boolean);
  $$('[data-clock-mode]').forEach((button) => button.classList.toggle("is-active", button.dataset.clockMode === state.meridianClockMode));
  clock.classList.toggle("is-digital", state.meridianClockMode === "digital");
  if (state.meridianClockMode === "digital") {
    clock.innerHTML = `<div class="meridian-now-banner"><strong id="qi-current-time">${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}</strong><span><b id="qi-current-meridian">${escapeHtml(activeName)}</b> / <i id="qi-current-element">${escapeHtml(meridianByName(activeName)?.element || "")}</i></span></div><div class="meridian-digital-list">${orderedMeridians.map((meridian, index) => `
      <button type="button" data-meridian="${escapeHtml(meridian.name)}" class="meridian-digital-row ${state.selectedMeridian === meridian.name ? "is-selected" : ""} ${activeName === meridian.name ? "is-current" : ""}" style="--clock-accent:${getElementColor(meridian.element)}">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <strong>${escapeHtml(meridian.time)}</strong>
        <b>${escapeHtml(meridian.name)}</b>
        <small>${escapeHtml(meridian.yinYang)} / ${escapeHtml(meridian.element)}</small>
      </button>`).join("")}</div>`;
    return;
  }
  const radius = 42;
  const center = 50;
  const nodes = orderedMeridians.map((meridian, index) => {
    const angle = (-90 + index * 30) * (Math.PI / 180);
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    return `
      <button class="meridian-node ${state.selectedMeridian === meridian.name ? "is-selected" : ""} ${activeName === meridian.name ? "is-current" : ""}"
        type="button"
        style="left:${x}%;top:${y}%;background:${getElementColor(meridian.element)};--node-reading-ink:${nodeReadingInk(getElementColor(meridian.element))};"
        data-meridian="${escapeHtml(meridian.name)}">
        <strong>${escapeHtml(meridian.name)}</strong>
        <small>${escapeHtml(meridian.time)}</small>
      </button>`;
  }).join("");
  const currentElementColor = getElementColor(meridianByName(activeName)?.element);
  const activeIndex = Math.max(0, orderedMeridians.findIndex((meridian) => meridian.name === activeName));
  clock.style.setProperty("--current-element", currentElementColor);
  clock.innerHTML = `
    ${nodes}
    <div class="qi-clock-hands" aria-hidden="true"><i id="qi-meridian-pointer" class="qi-meridian-pointer" style="transform:translateX(-50%) rotate(${activeIndex * 30}deg)"></i><i id="qi-hour-hand" class="qi-hour-hand" style="transform:translateX(-50%) rotate(${hour % 12 * 30 + minute * 0.5}deg)"></i><i id="qi-minute-hand" class="qi-minute-hand" style="transform:translateX(-50%) rotate(${minute * 6 + second * 0.1}deg)"></i><i id="qi-second-hand" class="qi-second-hand" style="transform:translateX(-50%) rotate(${second * 6}deg)"></i><b></b></div>
    <div class="clock-center" style="--current-element:${currentElementColor}">
      <strong id="qi-current-time">${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}</strong>
      <span id="qi-current-meridian">${escapeHtml(activeName)}</span>
      <small id="qi-current-element">${escapeHtml(meridianByName(activeName)?.element || "")} / Phoenix</small>
    </div>`;
}

function renderMeridianDetail() {
  const meridian = meridianByName(state.selectedMeridian) || atlas.meridians[0];
  const element = elementByName(meridian.element);
  $("#meridian-detail").innerHTML = `
    <p class="eyebrow">${escapeHtml(meridian.yinYang)} channel / ${escapeHtml(meridian.time)}</p>
    <h2>${escapeHtml(meridian.name)} Meridian</h2>
    <p>${escapeHtml(meridian.name)} belongs to ${escapeHtml(meridian.element)} and pairs with ${escapeHtml(meridian.pair)}. The study lens connects ${escapeHtml(meridian.emotion)}, ${escapeHtml(meridian.spirit)}, ${escapeHtml(meridian.tissue)}, and ${escapeHtml(meridian.sense)}.</p>
    <div class="property-grid">
      ${fact("Element", meridian.element)}
      ${fact("Pair", meridian.pair)}
      ${fact("Emotion", meridian.emotion)}
      ${fact("Spirit", meridian.spirit)}
      ${fact("Reflex zone", meridian.zone)}
      ${fact("Oils", meridian.oils.join(", "))}
      ${fact("Minerals", meridian.minerals.join(", "))}
      ${fact("Element note", element.reflection)}
    </div>
    <div class="hero-actions meridian-body-actions">
      <button class="primary-action" type="button" data-body-meridian-open="${escapeHtml(meridian.name)}">Map ${escapeHtml(meridian.name)}</button>
      <button class="secondary-action" type="button" data-body-pair-open="${escapeHtml(meridian.name)}">Map ${escapeHtml(meridian.name)} + ${escapeHtml(meridian.pair)}</button>
    </div>
    ${evidence("traditional_tcm", `${meridian.name} is treated here as a TCM correspondence channel: organ function, time rhythm, emotion, tissue, sense organ, and elemental movement.`)}
    ${evidence("bodywork_reflexology", `Reflexology study link: ${meridian.zone}. This is educational body-map language, not a diagnostic claim.`)}
    ${evidence("personal_reflection", `Reflection: when ${meridian.emotion.toLowerCase()} appears, what does the ${meridian.element} field ask for first?`)}
  `;
}

function bodyPairGroups() {
  const seen = new Set();
  return atlas.meridians.reduce((pairs, meridian) => {
    const names = [meridian.name, meridian.pair].sort((a, b) => a.localeCompare(b));
    const key = names.join("::");
    if (seen.has(key)) return pairs;
    seen.add(key);
    const channels = names.map(meridianByName).filter(Boolean).sort((a, b) => a.yinYang === "Yin" ? -1 : 1);
    pairs.push({ key, channels, element: meridian.element });
    return pairs;
  }, []);
}

function bodySetStateClass(names) {
  const activeCount = names.filter((name) => state.bodyActiveMeridians.has(name)).length;
  if (activeCount === names.length && names.length) return "is-active";
  if (activeCount > 0) return "is-partial";
  return "";
}

function setBodyMeridians(names) {
  state.bodyActiveMeridians = new Set(names.filter((name) => meridianByName(name)));
}

function bodyPresetMeta(id = state.bodyStudyPreset) {
  return BODY_STUDY_PRESETS[id] || {
    label: "Custom Body Lens",
    shortLabel: "Custom",
    layer: "Custom study state",
    tone: "Boda has adjusted the Body layers by hand.",
    truth: "Custom Body Lens preserves manual toggles. Keep each visible system named so correspondence does not become a claim of equivalence.",
    accent: "#ff35a8"
  };
}

function markBodyCustom() {
  if (BODY_STUDY_PRESETS[state.bodyStudyPreset]) state.bodyStudyPreset = "custom";
}

function resetBodyCamera() {
  state.bodyView = "front";
  state.bodyZoomLevel = 0;
  state.bodyZoomCenter = { x: 200, y: 350 };
}

function applyBodyStudyPreset(id) {
  const allMeridians = atlas.meridians.map((meridian) => meridian.name);
  state.bodyStudyPreset = BODY_STUDY_PRESETS[id] ? id : "quiet";
  resetBodyCamera();
  state.bodyFocusType = "preset";

  if (state.bodyStudyPreset === "quiet") {
    setBodyMeridians([]);
    state.bodyMineralsVisible = false;
    state.bodyPointLayers = new Set();
    state.bodyCentralVessels = new Set();
    return;
  }

  if (state.bodyStudyPreset === "meridian") {
    setBodyMeridians(allMeridians);
    state.bodyMineralsVisible = false;
    state.bodyPointLayers = new Set();
    state.bodyCentralVessels = new Set();
    state.selectedBodyMeridian = "Lung";
    return;
  }

  if (state.bodyStudyPreset === "yuanSource") {
    setBodyMeridians(allMeridians);
    state.bodyMineralsVisible = false;
    state.bodyPointLayers = new Set(["source"]);
    state.bodyCentralVessels = new Set();
    state.selectedReflexPoint = "source-lu9";
    return;
  }

  if (state.bodyStudyPreset === "reflexology") {
    setBodyMeridians([]);
    state.bodyMineralsVisible = false;
    state.bodyPointLayers = new Set(["feet", "hands", "ears"]);
    state.bodyCentralVessels = new Set();
    state.selectedReflexPoint = "foot-brain";
    return;
  }

  if (state.bodyStudyPreset === "mineral") {
    setBodyMeridians(allMeridians);
    state.bodyMineralsVisible = true;
    state.bodyMineralDensity = "balanced";
    state.bodyPointLayers = new Set();
    state.bodyCentralVessels = new Set();
    state.selectedBodyMineral = state.selectedBodyMineral || "quartz";
    return;
  }

  if (state.bodyStudyPreset === "full") {
    setBodyMeridians(allMeridians);
    state.bodyMineralsVisible = true;
    state.bodyMineralDensity = "full";
    state.bodyPointLayers = new Set(["feet", "hands", "ears", "source"]);
    state.bodyCentralVessels = new Set(["conception", "governing"]);
  }
}

function bodyHash(value) {
  return [...String(value)].reduce((hash, char) => ((hash << 5) - hash + char.charCodeAt(0)) | 0, 0);
}

function matchingBodyMinerals() {
  if (!state.bodyMineralsVisible || !state.bodyActiveMeridians.size) return [];
  return atlas.lapidis.minerals.filter((mineral) =>
    mineral.correspondences.meridians.some((name) => state.bodyActiveMeridians.has(name))
  );
}

function visibleBodyMinerals() {
  const minerals = matchingBodyMinerals().sort((left, right) => Math.abs(bodyHash(left.id)) - Math.abs(bodyHash(right.id)));
  const limits = { focused: 72, balanced: 144, full: Number.POSITIVE_INFINITY };
  return minerals.slice(0, limits[state.bodyMineralDensity] || 144);
}

function mineralBodyPlacement(mineral, index) {
  const channels = mineral.correspondences.meridians.filter((name) => state.bodyActiveMeridians.has(name));
  const channel = channels[Math.abs(bodyHash(mineral.id)) % channels.length] || channels[0];
  const anchors = BODY_MERIDIAN_GEOMETRY[channel]?.anchors || [[200, 350]];
  const anchor = anchors[(Math.abs(bodyHash(`${mineral.id}-anchor`)) + index) % anchors.length];
  const hash = Math.abs(bodyHash(`${mineral.id}-jitter`));
  const jitterX = ((hash % 13) - 6) * 1.7;
  const jitterY = ((Math.floor(hash / 13) % 13) - 6) * 1.6;
  return {
    channel,
    x: Math.max(42, Math.min(358, anchor[0] + jitterX)),
    y: Math.max(28, Math.min(666, anchor[1] + jitterY))
  };
}

function renderBodyControls() {
  const active = state.bodyActiveMeridians;
  const presetContainer = $("#body-study-preset-controls");
  if (presetContainer) {
    presetContainer.innerHTML = [
      ...BODY_STUDY_PRESET_ORDER.map((id) => {
        const preset = BODY_STUDY_PRESETS[id];
        return `<button type="button" data-body-study-preset="${id}" class="${state.bodyStudyPreset === id ? "is-active" : ""}" style="--body-accent:${preset.accent}" title="${escapeHtml(preset.truth)}">
          <strong>${escapeHtml(preset.label)}</strong><small>${escapeHtml(preset.tone)}</small>
        </button>`;
      }),
      state.bodyStudyPreset === "custom" ? `<span class="body-custom-lens-chip">Custom Lens</span>` : ""
    ].join("");
  }
  $("#body-view-controls").innerHTML = Object.entries(BODY_VIEW_META).map(([id, view]) => `
    <button type="button" data-body-view="${id}" class="${state.bodyView === id ? "is-active" : ""}">${escapeHtml(view.label)}</button>
  `).join("");
  $("#body-element-controls").innerHTML = [
    `<button type="button" data-body-all class="${active.size === atlas.meridians.length ? "is-active" : ""}">All Fields</button>`,
    ...atlas.elements.map((element) => {
      const names = atlas.meridians.filter((meridian) => meridian.element === element.name).map((meridian) => meridian.name);
      return `<button type="button" data-body-element="${escapeHtml(element.name)}" class="${bodySetStateClass(names)}" style="--body-accent:${element.color}"><span class="body-color-dot"></span>${escapeHtml(element.name)}</button>`;
    })
  ].join("");

  $("#body-polarity-controls").innerHTML = ["Yin", "Yang"].map((polarity) => {
    const names = atlas.meridians.filter((meridian) => meridian.yinYang === polarity).map((meridian) => meridian.name);
    return `<button type="button" data-body-polarity="${polarity}" class="${bodySetStateClass(names)} ${polarity.toLowerCase()}">${polarity}</button>`;
  }).join("");

  $("#body-pair-controls").innerHTML = bodyPairGroups().map((pair) => {
    const names = pair.channels.map((channel) => channel.name);
    const color = getElementColor(pair.element);
    return `<button type="button" data-body-pair="${escapeHtml(pair.key)}" class="body-pair-button ${bodySetStateClass(names)}" style="--body-accent:${color}">
      <span class="body-pair-signal"><i class="yin"></i><i class="yang"></i></span>
      <span><strong>${escapeHtml(pair.channels.map((channel) => channel.name).join(" + "))}</strong><small>${escapeHtml(pair.element)} / Yin + Yang</small></span>
    </button>`;
  }).join("");

  $("#body-meridian-controls").innerHTML = atlas.meridians.map((meridian) => `
    <button type="button" data-body-meridian-toggle="${escapeHtml(meridian.name)}" class="body-meridian-button ${active.has(meridian.name) ? "is-active" : ""} ${meridian.yinYang.toLowerCase()}" style="--body-accent:${getElementColor(meridian.element)}">
      <span class="body-channel-line"></span>
      <span><strong>${escapeHtml(meridian.name)}</strong><small>${escapeHtml(meridian.yinYang)} / ${escapeHtml(meridian.element)}</small></span>
    </button>
  `).join("");

  const pointDomains = atlas.reflexologyAtlas.domains.filter((domain) => ["feet", "hands", "ears", "source"].includes(domain.id));
  $("#body-point-controls").innerHTML = [
    ...atlas.reflexologyAtlas.centralVessels.map((vessel) => `<button type="button" data-body-vessel-toggle="${vessel.id}" class="${state.bodyCentralVessels.has(vessel.id) ? "is-active" : ""}" style="--body-accent:${vessel.color}">${escapeHtml(vessel.chineseName)}</button>`),
    ...pointDomains.map((domain) => {
      const label = domain.id === "source" ? "Yuan-Source (TCM)" : domain.name;
      const title = domain.id === "source"
        ? "Traditional TCM Yuan-Source point-study layer; not reflexology and not clinical instruction."
        : `${domain.subtitle}; reflexology/bodywork correspondence layer.`;
      return `<button type="button" data-body-point-layer="${domain.id}" class="${state.bodyPointLayers.has(domain.id) ? "is-active" : ""}" style="--body-accent:${domain.color}" title="${escapeHtml(title)}">${escapeHtml(label)}</button>`;
    })
  ].join("");

  $$('[data-body-minerals]').forEach((button) => button.classList.toggle("is-active", state.bodyMineralsVisible));
  $$('[data-body-density]').forEach((button) => {
    const activeDensity = button.dataset.bodyDensity === state.bodyMineralDensity;
    button.classList.toggle("is-active", activeDensity);
    button.setAttribute("aria-pressed", String(activeDensity));
  });
}

function bodyViewBox() {
  const levels = [
    { width: 400, height: 700 },
    { width: 230, height: 402.5 },
    { width: 126, height: 220.5 }
  ];
  const level = levels[state.bodyZoomLevel] || levels[0];
  const x = Math.max(0, Math.min(400 - level.width, state.bodyZoomCenter.x - level.width / 2));
  const y = Math.max(0, Math.min(700 - level.height, state.bodyZoomCenter.y - level.height / 2));
  return `${x.toFixed(1)} ${y.toFixed(1)} ${level.width} ${level.height}`;
}

function bodyHandMarkup(x, y, mirror = false) {
  return `<g class="body-hand anatomy-hand" data-anatomy="hand" transform="translate(${x} ${y}) scale(${mirror ? -1 : 1} 1)">
    <path class="body-palm" d="M-10 -7 C-13 1 -11 13 -5 19 C1 24 10 20 13 12 C16 4 13 -7 8 -11 C2 -15 -6 -13 -10 -7 Z"></path>
    <path class="body-hand-digit" data-digit="thumb" d="M-9 3 L-19 -5"></path>
    <path class="body-hand-digit" data-digit="index" d="M-7 -7 L-10 -20"></path>
    <path class="body-hand-digit" data-digit="middle" d="M-3 -10 L-3 -24"></path>
    <path class="body-hand-digit" data-digit="ring" d="M2 -10 L3 -22"></path>
    <path class="body-hand-digit" data-digit="little" d="M7 -7 L10 -17"></path>
  </g>`;
}

function bodyToeMarkup(side) {
  const toes = side === "left"
    ? [[122, 660, 4.8], [129, 664, 4.2], [136, 665, 3.8], [143, 664, 3.4], [149, 661, 3.1]]
    : [[278, 660, 4.8], [271, 664, 4.2], [264, 665, 3.8], [257, 664, 3.4], [251, 661, 3.1]];
  return `<g class="body-toes" data-anatomy="toes">${toes.map(([cx, cy, rx], index) => `<ellipse data-toe="${index + 1}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * 0.72}"></ellipse>`).join("")}</g>`;
}

function renderBodyFigure(view) {
  if (view === "left" || view === "right") {
    const direction = view === "right" ? -1 : 1;
    const transform = direction === -1 ? "translate(400 0) scale(-1 1)" : "";
    return `<g class="body-figure side-view" transform="${transform}">
      <circle class="body-head" cx="194" cy="54" r="30"></circle>
      <ellipse class="body-ear-landmark" cx="173" cy="55" rx="5" ry="9"></ellipse>
      <circle class="body-eye-landmark" cx="207" cy="49" r="2.8"></circle>
      <path class="body-torso" d="M181 84 C164 96 159 119 162 151 L168 278 C169 306 175 327 186 344 L220 344 C231 324 237 301 236 273 L238 146 C238 113 225 94 211 84 Z"></path>
      <path class="body-limb-outline" d="M182 111 C166 170 160 232 169 307"></path>
      <path class="body-limb" d="M182 111 C166 170 160 232 169 307"></path>
      ${bodyHandMarkup(169, 320, false)}
      <path class="body-limb-outline leg" d="M188 338 C179 419 181 526 179 623"></path>
      <path class="body-limb leg" d="M188 338 C179 419 181 526 179 623"></path>
      <path class="body-foot" d="M165 619 C157 636 149 648 143 655 C141 665 151 671 164 667 L194 651 C201 646 198 634 190 620 Z"></path>
      <g class="body-toes side-toes" data-anatomy="toes"><ellipse data-toe="1" cx="147" cy="659" rx="5" ry="3.4"></ellipse><ellipse data-toe="2" cx="154" cy="663" rx="4.3" ry="3"></ellipse><ellipse data-toe="3" cx="161" cy="664" rx="3.8" ry="2.7"></ellipse><ellipse data-toe="4" cx="168" cy="662" rx="3.4" ry="2.5"></ellipse><ellipse data-toe="5" cx="174" cy="659" rx="3" ry="2.2"></ellipse></g>
      <path class="body-orientation-line" d="M193 92 C190 178 194 257 199 341"></path>
    </g>`;
  }

  const isBack = view === "back";
  return `<g class="body-figure ${isBack ? "back-view" : "front-view"}">
    <circle class="body-head" cx="200" cy="54" r="30"></circle>
    <ellipse class="body-ear-landmark" cx="169" cy="56" rx="5" ry="9"></ellipse>
    <ellipse class="body-ear-landmark" cx="231" cy="56" rx="5" ry="9"></ellipse>
    ${isBack ? "" : `<circle class="body-eye-landmark" cx="188" cy="50" r="2.8"></circle><circle class="body-eye-landmark" cx="212" cy="50" r="2.8"></circle>`}
    <path class="body-torso" d="M178 84 L178 96 C154 99 143 113 142 139 L148 267 C149 300 157 324 171 344 L229 344 C243 324 251 300 252 267 L258 139 C257 113 246 99 222 96 L222 84 Z"></path>
    <path class="body-limb-outline" d="M151 119 C132 160 116 223 95 303"></path>
    <path class="body-limb" d="M151 119 C132 160 116 223 95 303"></path>
    <path class="body-limb-outline" d="M249 119 C268 160 284 223 305 303"></path>
    <path class="body-limb" d="M249 119 C268 160 284 223 305 303"></path>
    ${bodyHandMarkup(92, 319, false)}
    ${bodyHandMarkup(308, 319, true)}
    <path class="body-limb-outline leg" d="M178 337 C165 411 164 525 159 622"></path>
    <path class="body-limb leg" d="M178 337 C165 411 164 525 159 622"></path>
    <path class="body-limb-outline leg" d="M222 337 C235 411 236 525 241 622"></path>
    <path class="body-limb leg" d="M222 337 C235 411 236 525 241 622"></path>
    <path class="body-foot" d="M143 616 C137 634 126 650 119 658 C116 669 129 674 143 668 L177 651 C184 645 178 631 168 618 Z"></path>
    <path class="body-foot" d="M257 616 C263 634 274 650 281 658 C284 669 271 674 257 668 L223 651 C216 645 222 631 232 618 Z"></path>
    ${bodyToeMarkup("left")}
    ${bodyToeMarkup("right")}
    ${isBack ? `<path class="body-orientation-line" d="M200 88 L200 342"></path><path class="body-scapula" d="M164 137 C178 129 190 135 198 151 M236 137 C222 129 210 135 202 151"></path>` : `<path class="body-orientation-line" d="M200 91 L200 342"></path>`}
  </g>`;
}

function bodyRouteIsSecondary(name, view) {
  if (view === "front") return ["Bladder", "Small Intestine", "Triple Burner", "Gallbladder"].includes(name);
  if (view === "back") return !["Bladder", "Small Intestine", "Triple Burner", "Gallbladder"].includes(name);
  return !["Gallbladder", "Triple Burner", "Small Intestine", "Liver"].includes(name);
}

function bodyPointPositions(point) {
  const positions = [{ x: point.bodyAnchor[0], y: point.bodyAnchor[1] }];
  if (point.side === "Both" && point.bodyAnchor[0] !== 200) {
    positions.push({ x: 400 - point.bodyAnchor[0], y: point.bodyAnchor[1] });
  }
  return positions;
}

function bodyPointCode(point) {
  if (point.id === "source-ki3") return "KD3 / KI3";
  if (point.id === "source-tb4") return "TW4 / TB4";
  const match = String(point.name).match(/\b([A-Z]{1,2})\s*([0-9]{1,2})\b/);
  return match ? `${match[1]}${match[2]}` : "";
}

function bodyPointAliasText(point) {
  if (point.id === "source-ki3") return "Kidney 3 aliases: KD3 / KI3";
  if (point.id === "source-tb4") return "Triple Warmer / Triple Burner 4 aliases: TW4 / TB4";
  return "";
}

function renderBodyMap() {
  const activeMeridians = atlas.meridians.filter((meridian) => state.bodyActiveMeridians.has(meridian.name));
  const matchingMinerals = matchingBodyMinerals();
  const minerals = visibleBodyMinerals();
  const viewMeta = BODY_VIEW_META[state.bodyView];
  const layerTransform = viewMeta.transform ? `transform="${viewMeta.transform}"` : "";
  const meridianPaths = activeMeridians.map((meridian, index) => {
    const geometry = BODY_MERIDIAN_GEOMETRY[meridian.name];
    const color = getElementColor(meridian.element);
    const selected = state.bodyFocusType === "meridian" && state.selectedBodyMeridian === meridian.name;
    const lastAnchor = geometry.anchors[geometry.anchors.length - 1];
    const secondary = bodyRouteIsSecondary(meridian.name, state.bodyView);
    return `<g class="body-meridian-route ${meridian.yinYang.toLowerCase()} ${selected ? "is-selected" : ""} ${secondary ? "is-secondary" : ""}" style="--channel:${color};--route-index:${index}">
      <path class="body-meridian-halo" d="${geometry.d}"></path>
      <path class="body-meridian-core" d="${geometry.d}" data-body-path="${escapeHtml(meridian.name)}" tabindex="0" role="button" aria-label="${escapeHtml(meridian.name)} ${escapeHtml(meridian.yinYang)} meridian"></path>
      ${selected ? `<circle class="body-route-end" cx="${lastAnchor[0]}" cy="${lastAnchor[1]}" r="9"></circle>${state.bodyView === "front" ? `<text class="body-route-label" x="${lastAnchor[0] + 12}" y="${lastAnchor[1] + 4}">${geometry.abbr}</text>` : ""}` : ""}
    </g>`;
  }).join("");

  const mineralMarkers = minerals.map((mineral, index) => {
    const placement = mineralBodyPlacement(mineral, index);
    const color = mineral.colors[0] || getElementColor(mineral.correspondences.element);
    const second = mineral.colors[1] || "#fffdf4";
    const selected = state.bodyFocusType === "mineral" && state.selectedBodyMineral === mineral.id;
    const size = selected ? 5.8 : 2.3 + (Math.abs(bodyHash(mineral.id)) % 18) / 10;
    return `<g class="body-mineral-star ${selected ? "is-selected" : ""}" data-body-mineral="${escapeHtml(mineral.id)}" transform="translate(${placement.x.toFixed(1)} ${placement.y.toFixed(1)})" style="--mineral:${color};--mineral-second:${second};--star-delay:${(-index * 0.07).toFixed(2)}s" tabindex="0" role="button" aria-label="${escapeHtml(mineral.name)}, ${escapeHtml(placement.channel)} correspondence">
      <title>${escapeHtml(mineral.name)} / ${escapeHtml(mineral.correspondences.element)} / ${escapeHtml(placement.channel)}</title>
      <circle r="${size}" class="body-star-core"></circle>
      <path d="M0 -${(size * 2.4).toFixed(1)} L0 ${(size * 2.4).toFixed(1)} M-${(size * 2.4).toFixed(1)} 0 L${(size * 2.4).toFixed(1)} 0" class="body-star-rays"></path>
    </g>`;
  }).join("");

  const activeVessels = atlas.reflexologyAtlas.centralVessels.filter((vessel) => {
    if (!state.bodyCentralVessels.has(vessel.id)) return false;
    if (["left", "right"].includes(state.bodyView)) return true;
    return vessel.surface === state.bodyView;
  });
  const centralVessels = activeVessels.map((vessel, index) => {
    const geometry = BODY_CENTRAL_VESSEL_GEOMETRY[vessel.id];
    const selected = state.bodyFocusType === "vessel" && state.selectedBodyVessel === vessel.id;
    return `<g class="body-central-vessel ${vessel.polarity.toLowerCase()} ${selected ? "is-selected" : ""}" style="--channel:${vessel.color};--route-index:${index}">
      <path class="body-meridian-halo" d="${geometry.d}"></path>
      <path class="body-meridian-core" d="${geometry.d}" data-body-vessel="${vessel.id}" tabindex="0" role="button" aria-label="${escapeHtml(vessel.name)} ${escapeHtml(vessel.chineseName)}"></path>
    </g>`;
  }).join("");

  const activePoints = atlas.reflexologyAtlas.points.filter((point) => state.bodyPointLayers.has(point.domain));
  const reflexMarkers = activePoints.flatMap((point, pointIndex) => bodyPointPositions(point).map((position, positionIndex) => {
    const domain = atlas.reflexologyAtlas.domains.find((item) => item.id === point.domain);
    const selected = state.bodyFocusType === "reflex" && state.selectedReflexPoint === point.id;
    const code = bodyPointCode(point);
    return `<g class="body-reflex-point is-${escapeHtml(point.domain)} ${selected ? "is-selected" : ""}" data-body-reflex="${point.id}" transform="translate(${position.x} ${position.y})" style="--point:${domain?.color || "#fffdf4"};--point-delay:${(-(pointIndex + positionIndex) * 0.11).toFixed(2)}s" tabindex="0" role="button" aria-label="${escapeHtml(point.name)}">
      <title>${escapeHtml(point.name)} / ${escapeHtml(domain?.name || point.domain)}</title>
      <circle r="${selected ? 7 : 4.2}"></circle><path d="M-8 0 L8 0 M0 -8 L0 8"></path>
      ${code ? `<text class="body-point-code" x="9" y="-7">${escapeHtml(code)}</text>` : ""}
    </g>`;
  })).join("");

  $("#heartstone-body-stage").innerHTML = `
    <svg class="heartstone-body-svg view-${state.bodyView} zoom-${state.bodyZoomLevel}" viewBox="${bodyViewBox()}" role="img" aria-label="${escapeHtml(viewMeta.position)} schematic human figure with active meridian, point, and mineral correspondence layers">
      <defs>
        <radialGradient id="body-white-fire" cx="50%" cy="48%" r="58%">
          <stop offset="0%" stop-color="#fffdf4" stop-opacity="0.98"></stop>
          <stop offset="22%" stop-color="#ff35a8" stop-opacity="0.48"></stop>
          <stop offset="54%" stop-color="#176bff" stop-opacity="0.3"></stop>
          <stop offset="100%" stop-color="#050313" stop-opacity="0"></stop>
        </radialGradient>
        <linearGradient id="body-mannequin-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffdf4" stop-opacity="0.24"></stop>
          <stop offset="50%" stop-color="#22d3ee" stop-opacity="0.12"></stop>
          <stop offset="100%" stop-color="#8d45ff" stop-opacity="0.24"></stop>
        </linearGradient>
        <filter id="body-soft-glow"><feGaussianBlur stdDeviation="6"></feGaussianBlur></filter>
      </defs>
      <ellipse class="body-aura" cx="200" cy="350" rx="174" ry="332"></ellipse>
      ${renderBodyFigure(state.bodyView)}
      <ellipse class="body-heart-field" cx="200" cy="190" rx="72" ry="62" fill="url(#body-white-fire)"></ellipse>
      <circle class="body-white-fire" cx="200" cy="190" r="9"></circle>
      <g class="body-meridian-layer" ${layerTransform}>${meridianPaths}${centralVessels}</g>
      <g class="body-mineral-layer ${state.bodyMineralsVisible ? "is-visible" : ""}" ${layerTransform}>${mineralMarkers}</g>
      <g class="body-reflex-layer" ${layerTransform}>${reflexMarkers}</g>
    </svg>
    <div class="body-hover-lens" aria-hidden="true"></div>
    <div class="body-view-badge"><strong>${escapeHtml(viewMeta.label)}</strong><span>${escapeHtml(viewMeta.position)} / Zoom ${state.bodyZoomLevel}</span></div>`;

  $("#body-map-legend").innerHTML = `
    <span class="body-legend-item yin"><i></i>Yin / inward glow</span>
    <span class="body-legend-item yang"><i></i>Yang / intensified beam</span>
    <span class="body-legend-item mineral"><i></i>Mineral correspondence star</span>
    <span class="body-legend-item reflex"><i></i>Reflex / Yuan-Source point</span>
    ${atlas.elements.map((element) => `<span class="body-legend-element"><i style="background:${element.color}"></i>${escapeHtml(element.name)}</span>`).join("")}
    <span class="body-legend-note">Mineral stars are symbolic correspondence markers, not acupoint-location claims. Feet, hands, and ears are bodywork/reflexology layers. Yuan-Source points are a separate traditional TCM point-study layer. All locations remain schematic and educational.</span>
  `;

  const preset = bodyPresetMeta();
  $("#body-live-summary").innerHTML = `
    <strong>${escapeHtml(preset.shortLabel)}</strong><span>study preset</span>
    <strong>${activeMeridians.length}</strong><span>active meridians</span>
    <strong>${minerals.length}${matchingMinerals.length > minerals.length ? ` / ${matchingMinerals.length}` : ""}</strong><span>visible / matching mineral stars</span>
    <strong>${activeVessels.length + activePoints.length}</strong><span>vessels / point records</span>
  `;
}

function renderBodyFocus() {
  const panel = $("#body-focus-panel");
  if (state.bodyFocusType === "preset") {
    const preset = bodyPresetMeta();
    const activeSystems = [
      state.bodyActiveMeridians.size ? `${state.bodyActiveMeridians.size} primary meridians` : "",
      state.bodyMineralsVisible ? "mineral correspondence stars" : "",
      state.bodyPointLayers.size ? `${[...state.bodyPointLayers].map((id) => id === "source" ? "Yuan-Source" : id).join(", ")} point layer${state.bodyPointLayers.size > 1 ? "s" : ""}` : "",
      state.bodyCentralVessels.size ? `${state.bodyCentralVessels.size} extraordinary vessel${state.bodyCentralVessels.size > 1 ? "s" : ""}` : ""
    ].filter(Boolean);
    panel.style.setProperty("--body-focus", preset.accent);
    panel.innerHTML = `
      <p class="eyebrow">Body Study Preset</p>
      <span class="body-polarity-seal preset">Layer State</span>
      <h2>${escapeHtml(preset.label)}</h2>
      <p>${escapeHtml(preset.truth)}</p>
      <div class="correspondence-list">
        ${fact("Study lens", preset.tone)}
        ${fact("Layer family", preset.layer)}
        ${fact("Visible systems", activeSystems.length ? activeSystems.join(", ") : "quiet starting surface")}
        ${fact("Boundary", "Preset states change visibility only; they do not create new anatomical, diagnostic, or treatment claims.")}
      </div>
      <span class="evidence-pill">Study preset / layer-state only / educational schematic</span>`;
    return;
  }

  if (state.bodyFocusType === "vessel") {
    const vessel = atlas.reflexologyAtlas.centralVessels.find((item) => item.id === state.selectedBodyVessel) || atlas.reflexologyAtlas.centralVessels[0];
    panel.style.setProperty("--body-focus", vessel.color);
    panel.innerHTML = `
      <p class="eyebrow">Extraordinary Vessel Focus</p>
      <span class="body-polarity-seal ${vessel.polarity.toLowerCase()}">${escapeHtml(vessel.polarity)}</span>
      <h2>${escapeHtml(vessel.name)}</h2>
      <p><strong>${escapeHtml(vessel.chineseName)}</strong> / ${escapeHtml(vessel.description)}</p>
      <div class="correspondence-list">
        ${fact("Surface", vessel.surface === "front" ? "Anterior midline" : "Posterior midline")}
        ${fact("Traditional polarity", vessel.polarity)}
        ${fact("Evidence layer", "Traditional TCM")}
      </div>
      <span class="evidence-pill">Traditional TCM / educational schematic</span>`;
    return;
  }

  if (state.bodyFocusType === "reflex") {
    const point = atlas.reflexologyAtlas.points.find((item) => item.id === state.selectedReflexPoint) || atlas.reflexologyAtlas.points[0];
    const domain = atlas.reflexologyAtlas.domains.find((item) => item.id === point.domain);
    const isSourcePoint = point.domain === "source";
    const pointLayerText = isSourcePoint ? "Traditional TCM Yuan-Source point-study" : "Bodywork/reflexology correspondence";
    const pointEvidenceText = isSourcePoint ? "Traditional TCM point-study / not reflexology / educational schematic" : "Reflexology correspondence / non-diagnostic";
    const aliasText = bodyPointAliasText(point);
    panel.style.setProperty("--body-focus", domain?.color || "#22d3ee");
    panel.innerHTML = `
      <p class="eyebrow">${escapeHtml(domain?.name || point.domain)} Point Focus</p>
      <h2>${escapeHtml(point.name)}</h2>
      <p>${escapeHtml(point.corresponds)}</p>
      <div class="correspondence-list">
        ${bodyPointCode(point) ? fact("Point code", bodyPointCode(point)) : ""}
        ${aliasText ? fact("Aliases", aliasText) : ""}
        ${fact("Map family", pointLayerText)}
        ${fact("Location", point.location)}
        ${fact("Side", point.side)}
        ${fact("Layer", atlas.evidenceLabels[point.layer] || point.layer)}
      </div>
      <span class="evidence-pill">${escapeHtml(pointEvidenceText)}</span>
      <button class="primary-action body-open-lapidis" type="button" data-open-reflex-point="${point.id}">Open in Point Atlas</button>`;
    return;
  }

  if (state.bodyFocusType === "mineral") {
    const mineral = lapidisMineralById(state.selectedBodyMineral) || atlas.lapidis.minerals[0];
    const meridians = mineral.correspondences.meridians.map(meridianByName).filter(Boolean);
    panel.style.setProperty("--body-focus", mineral.colors[0]);
    panel.innerHTML = `
      <p class="eyebrow">Mineral Constellation Focus</p>
      <div class="body-focus-swatch" style="${mineralTexture(mineral)}"></div>
      <h2>${escapeHtml(mineral.name)}</h2>
      <p>${escapeHtml(mineral.correspondences.seedLore)}</p>
      <div class="correspondence-list">
        ${fact("5-Elements field", mineral.correspondences.element)}
        ${fact("Meridian constellation", meridians.map((meridian) => `${meridian.name} (${meridian.yinYang})`).join(", "))}
        ${fact("Body territories", meridians.map((meridian) => meridian.zone).join(" | "))}
        ${fact("Emotion lens", [...new Set(meridians.map((meridian) => meridian.emotion))].join(", "))}
        ${fact("Layer truth", "Mineral stars are symbolic/correspondence markers, not TCM acupoint locations.")}
      </div>
      <span class="evidence-pill">Speculative correspondence / not acupoint-location claim</span>
      <button class="primary-action body-open-lapidis" type="button" data-open-body-mineral="${escapeHtml(mineral.id)}">Open in LAPIDIS</button>`;
    return;
  }

  const meridian = meridianByName(state.selectedBodyMeridian) || atlas.meridians[0];
  panel.style.setProperty("--body-focus", getElementColor(meridian.element));
  panel.innerHTML = `
    <p class="eyebrow">Meridian Focus</p>
    <span class="body-polarity-seal ${meridian.yinYang.toLowerCase()}">${escapeHtml(meridian.yinYang)}</span>
    <h2>${escapeHtml(meridian.name)}</h2>
    <p>${escapeHtml(meridian.name)} belongs to the ${escapeHtml(meridian.element)} field and pairs with ${escapeHtml(meridian.pair)}.</p>
    <div class="correspondence-list">
      ${fact("Time", meridian.time)}
      ${fact("Element", meridian.element)}
      ${fact("Pair", meridian.pair)}
      ${fact("Emotion", meridian.emotion)}
      ${fact("Spirit", meridian.spirit)}
      ${fact("Body/reflex territory", meridian.zone)}
    </div>
    <span class="evidence-pill">Traditional TCM / educational schematic</span>`;
}

function bodyPointMeridianName(point) {
  if (!point) return "";
  if (BODY_SOURCE_POINT_MERIDIANS[point.id]) return BODY_SOURCE_POINT_MERIDIANS[point.id];
  const code = bodyPointCode(point) || point.name || "";
  const match = String(code).match(/\b(LU|LI|ST|SP|HT|SI|BL|KD|KI|PC|TB|TW|GB|LV)\s*\d{1,2}\b/i);
  return match ? BODY_POINT_CODE_MERIDIANS[match[1].toUpperCase()] || "" : "";
}

function bodyPointDomain(point) {
  return atlas.reflexologyAtlas.domains.find((domain) => domain.id === point.domain);
}

function oilProfileByName(name) {
  const clean = normalizeSearch(name).replace(/[^a-z0-9]+/g, " ").trim();
  return [...(atlas.holyOilRoom.canonicalProfiles || []),...(atlas.holyOilRoom.profiles || [])].find((profile) =>
    normalizeSearch(profile.name).replace(/[^a-z0-9]+/g, " ").trim() === clean
  );
}

function bodyOilCorrespondenceNames() {
  return [...new Set([
    ...atlas.meridians.flatMap((meridian) => meridian.oils || []),
    ...atlas.holyOilRoom.elementMists.flatMap((mist) => mist.oils || [])
  ])].sort((a, b) => a.localeCompare(b));
}

function bodyIndexActionButton(label, dataset, value, extra = "") {
  return `<button type="button" ${dataset}="${escapeHtml(value)}" ${extra}>${escapeHtml(label)}</button>`;
}

function renderBodyIndexMeridians(pointRecords, mineralRecords) {
  return `<div class="body-index-card-grid body-index-meridian-grid">
    ${atlas.meridians.map((meridian) => {
      const points = pointRecords.filter((point) => bodyPointMeridianName(point) === meridian.name);
      const minerals = mineralRecords.filter((mineral) => mineral.correspondences.meridians.includes(meridian.name));
      const element = elementByName(meridian.element);
      const oilNames = [...new Set([...(meridian.oils || []), ...(element?.oils || [])])];
      return `<article class="body-index-card" style="--body-index:${getElementColor(meridian.element)}">
        <div class="body-index-card-head">
          <span>${escapeHtml(meridian.yinYang)} / ${escapeHtml(meridian.element)}</span>
          <strong>${escapeHtml(meridian.name)}</strong>
          <small>${escapeHtml(meridian.time)} / paired with ${escapeHtml(meridian.pair)}</small>
        </div>
        <p>${escapeHtml(meridian.zone)}</p>
        <div class="body-index-metrics">
          <span>${points.length} current point ${points.length === 1 ? "record" : "records"}</span>
          <span>${minerals.length} mineral stars</span>
          <span>${oilNames.length} aroma links</span>
        </div>
        <div class="body-index-actions">
          ${bodyIndexActionButton("Show Meridian", "data-body-index-meridian", meridian.name)}
          ${bodyIndexActionButton("Master Index", "data-body-index-master", meridian.name)}
        </div>
      </article>`;
    }).join("")}
  </div>`;
}

function renderBodyIndexPointRows(points) {
  return points.map((point) => {
    const domain = bodyPointDomain(point);
    const meridianName = bodyPointMeridianName(point);
    const code = bodyPointCode(point);
    const alias = bodyPointAliasText(point);
    return `<article class="body-index-row" style="--body-index:${domain?.color || "#22d3ee"}">
      <div>
        <span>${escapeHtml(code || point.domain)}</span>
        <strong>${escapeHtml(point.name)}</strong>
        <small>${escapeHtml(meridianName || domain?.name || point.domain)}${alias ? ` / ${escapeHtml(alias)}` : ""}</small>
      </div>
      <p>${escapeHtml(point.location)} / ${escapeHtml(point.side)}</p>
      <div class="body-index-tags">
        <span>${escapeHtml(atlas.evidenceLabels[point.layer] || point.layer)}</span>
        <span>${point.domain === "source" || point.domain === "face" ? "current TCM point-study record" : "bodywork/reflexology study record"}</span>
      </div>
      <div class="body-index-actions">
        ${bodyIndexActionButton("Highlight", "data-body-index-point", point.id)}
        ${bodyIndexActionButton("Point Atlas", "data-body-index-point-atlas", point.id)}
        ${bodyIndexActionButton("Index", "data-body-index-master", point.name)}
      </div>
    </article>`;
  }).join("");
}

function renderBodyIndexPoints(pointRecords) {
  const groups = new Map();
  pointRecords.forEach((point) => {
    const meridianName = bodyPointMeridianName(point);
    const domain = bodyPointDomain(point);
    const group = meridianName ? `TCM Meridian / ${meridianName}` : `Microsystem / ${domain?.name || point.domain}`;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(point);
  });

  return `<div class="body-index-boundary">
    Point records are the current app point records, not the full classical acupoint system. Yuan-Source and facial points are TCM point-study markers; feet, hands, and ears are bodywork/reflexology microsystem records.
  </div>
  <div class="body-index-accordion">
    ${[...groups.entries()].map(([group, points]) => `<details open>
      <summary><strong>${escapeHtml(group)}</strong><span>${points.length} records</span></summary>
      <div class="body-index-row-list">${renderBodyIndexPointRows(points)}</div>
    </details>`).join("")}
  </div>`;
}

function renderBodyIndexMinerals(mineralRecords) {
  return `<div class="body-index-boundary">
    Mineral stars are symbolic/correspondence markers, not acupoint locations. This table shows all currently mapped LAPIDIS minerals once, with their HeartStone Body channel context.
  </div>
  <div class="body-index-accordion">
    ${atlas.elements.map((element) => {
      const minerals = mineralRecords.filter((mineral) => mineral.correspondences.element === element.name);
      return `<details open style="--body-index:${element.color}">
        <summary><strong>${escapeHtml(element.name)} mineral field</strong><span>${minerals.length} minerals</span></summary>
        <div class="body-index-row-list body-index-mineral-list">
          ${minerals.map((mineral) => {
            const primaryMeridian = mineral.correspondences.meridians[0] || "";
            return `<article class="body-index-row body-index-mineral-row" style="--body-index:${mineral.colors[0] || element.color}">
              <i class="body-index-swatch" style="${mineralTexture(mineral)}"></i>
              <div>
                <span>${escapeHtml(mineral.classGroup)} / ${escapeHtml(mineral.correspondences.element)}</span>
                <strong>${escapeHtml(mineral.name)}</strong>
                <small>${escapeHtml(mineral.correspondences.meridians.join(", "))}</small>
              </div>
              <p>${escapeHtml(mineral.chemistry)} / Mohs ${escapeHtml(mineral.hardness)}</p>
              <div class="body-index-actions">
                <button type="button" data-body-index-mineral="${escapeHtml(mineral.id)}" data-body-index-mineral-meridian="${escapeHtml(primaryMeridian)}">Highlight Star</button>
                ${bodyIndexActionButton("Open in LAPIDIS", "data-body-index-open-mineral", mineral.id)}
              </div>
            </article>`;
          }).join("")}
        </div>
      </details>`;
    }).join("")}
  </div>`;
}

function renderBodyIndexReflexology(pointRecords) {
  const reflexDomains = atlas.reflexologyAtlas.domains.filter((domain) => ["feet", "hands", "ears", "face"].includes(domain.id));
  const vesselRows = atlas.reflexologyAtlas.centralVessels.map((vessel) => `<article class="body-index-row" style="--body-index:${vessel.color}">
    <div><span>${escapeHtml(vessel.polarity)} vessel</span><strong>${escapeHtml(vessel.name)}</strong><small>${escapeHtml(vessel.chineseName)} / ${escapeHtml(vessel.surface)}</small></div>
    <p>${escapeHtml(vessel.description)}</p>
    <div class="body-index-actions">${bodyIndexActionButton("Show Vessel", "data-body-index-vessel", vessel.id)}</div>
  </article>`).join("");

  return `<div class="body-index-boundary">
    Reflexology is held here as educational bodywork microsystem study. These are not medical diagnosis markers, and Yuan-Source points stay separate from reflexology.
  </div>
  <div class="body-index-card-grid">
    ${reflexDomains.map((domain) => {
      const points = pointRecords.filter((point) => point.domain === domain.id);
      return `<article class="body-index-card" style="--body-index:${domain.color}">
        <div class="body-index-card-head"><span>${escapeHtml(domain.subtitle)}</span><strong>${escapeHtml(domain.name)}</strong><small>${points.length} current records</small></div>
        <p>${escapeHtml(domain.id === "face" ? "Facial acupressure landmarks are TCM point-study records, not reflexology." : "Microsystem correspondence layer for bodywork study.")}</p>
        <div class="body-index-actions">
          ${bodyIndexActionButton("Show Layer", "data-body-index-domain", domain.id)}
          ${bodyIndexActionButton("Open Point Atlas", "data-body-index-domain-atlas", domain.id)}
        </div>
      </article>`;
    }).join("")}
  </div>
  <div class="body-index-accordion">
    ${reflexDomains.map((domain) => {
      const points = pointRecords.filter((point) => point.domain === domain.id);
      return `<details ${domain.id === state.reflexDomain ? "open" : ""} style="--body-index:${domain.color}">
        <summary><strong>${escapeHtml(domain.name)} records</strong><span>${points.length} points</span></summary>
        <div class="body-index-row-list">${renderBodyIndexPointRows(points)}</div>
      </details>`;
    }).join("")}
    <details>
      <summary><strong>Ren Mai / Du Mai vessel scaffolds</strong><span>${atlas.reflexologyAtlas.centralVessels.length} vessels</span></summary>
      <div class="body-index-row-list">${vesselRows}</div>
    </details>
  </div>`;
}

function renderBodyIndexOils() {
  const uniqueOils = bodyOilCorrespondenceNames();
  return `<div class="body-index-boundary">
    Current oil links are meridian/element aroma correspondences, not acupoint treatment instructions. No topical, ingestion, pregnancy, children, pet, phototoxicity, or medical-use guidance is added in this pass.
  </div>
  <div class="body-index-accordion">
    ${atlas.meridians.map((meridian) => {
      const element = elementByName(meridian.element);
      const oils = [...new Set([...(meridian.oils || []), ...(element?.oils || [])])];
      return `<details open style="--body-index:${getElementColor(meridian.element)}">
        <summary><strong>${escapeHtml(meridian.name)} / ${escapeHtml(meridian.element)}</strong><span>${oils.length} aroma links</span></summary>
        <div class="body-index-row-list">
          ${oils.map((oil) => {
            const profile = oilProfileByName(oil);
            return `<article class="body-index-row" style="--body-index:${getElementColor(meridian.element)}">
              <div><span>Meridian/element aroma correspondence</span><strong>${escapeHtml(oil)}</strong><small>${profile ? escapeHtml(profile.botanicalName) : "profile pending"}</small></div>
              <p>${profile ? escapeHtml(profile.aroma) : "Held as a current oil name from the element/meridian list; profile can be expanded after the Holy Oil safety schema."}</p>
              <div class="body-index-tags"><span>ritual_aroma_correspondence</span><span>source_to_verify</span></div>
              <div class="body-index-actions">
                ${profile ? bodyIndexActionButton("Open Oil Room", "data-body-index-oil", profile.id) : bodyIndexActionButton("Search Index", "data-body-index-master", oil)}
                ${bodyIndexActionButton("Show Meridian", "data-body-index-meridian", meridian.name)}
              </div>
            </article>`;
          }).join("")}
        </div>
      </details>`;
    }).join("")}
  </div>
  <p class="body-index-footnote">${uniqueOils.length} unique oil names currently participate in meridian/element aroma correspondence navigation; ${atlas.holyOilRoom.profiles?.length || 0} have seed Holy Oil Room profiles.</p>`;
}

function renderBodyIndexActive(pointRecords, mineralRecords, reflexRecords, oilNames) {
  const preset = bodyPresetMeta();
  const activeMeridians = [...state.bodyActiveMeridians];
  const activeDomains = [...state.bodyPointLayers].map((id) => id === "source" ? "Yuan-Source" : id);
  const visibleMinerals = visibleBodyMinerals();
  return `<div class="body-index-card-grid">
    <article class="body-index-card is-wide" style="--body-index:${preset.accent}">
      <div class="body-index-card-head"><span>Current body lens</span><strong>${escapeHtml(preset.label)}</strong><small>${escapeHtml(preset.layer)}</small></div>
      <p>${escapeHtml(preset.truth)}</p>
      <div class="body-index-metrics">
        <span>${activeMeridians.length} active meridians</span>
        <span>${visibleMinerals.length} visible mineral stars</span>
        <span>${activeDomains.length || 0} point layers</span>
        <span>${state.bodyCentralVessels.size} vessels</span>
      </div>
    </article>
    <article class="body-index-card" style="--body-index:#22d3ee">
      <div class="body-index-card-head"><span>Total current records</span><strong>Body Data</strong><small>Visible inventory</small></div>
      <div class="body-index-metrics stacked">
        <span>${pointRecords.length} current point records</span>
        <span>${mineralRecords.length} mineral constellation records</span>
        <span>${reflexRecords.length} reflexology/bodywork records</span>
        <span>${oilNames.length} oil correspondence names</span>
      </div>
    </article>
    <article class="body-index-card" style="--body-index:#ffc928">
      <div class="body-index-card-head"><span>Selected focus</span><strong>${escapeHtml(state.bodyFocusType)}</strong><small>${escapeHtml(state.selectedBodyMeridian || state.selectedReflexPoint || state.selectedBodyMineral)}</small></div>
      <p>Use the tabs to select a meridian, point, mineral star, reflexology record, or oil room doorway. The right-side detail panel remains the single-focus reader.</p>
    </article>
  </div>`;
}

function renderBodyStudyIndex() {
  const root = $("#body-study-index");
  if (!root) return;
  const tab = BODY_STUDY_INDEX_TABS.some(([id]) => id === state.bodyStudyIndexTab) ? state.bodyStudyIndexTab : "meridians";
  const pointRecords = atlas.reflexologyAtlas.points;
  const mineralRecords = atlas.lapidis.minerals;
  const reflexRecords = pointRecords.filter((point) => ["feet", "hands", "ears", "face"].includes(point.domain));
  const oilNames = bodyOilCorrespondenceNames();
  const tabContent = {
    meridians: renderBodyIndexMeridians(pointRecords, mineralRecords),
    points: renderBodyIndexPoints(pointRecords),
    minerals: renderBodyIndexMinerals(mineralRecords),
    reflexology: renderBodyIndexReflexology(pointRecords),
    oils: renderBodyIndexOils(),
    active: renderBodyIndexActive(pointRecords, mineralRecords, reflexRecords, oilNames)
  }[tab];

  root.innerHTML = `
    <div class="body-study-index-heading">
      <div>
        <p class="eyebrow">HeartStone Body Study Index</p>
        <h3>Everything Goes With Everything, but every layer keeps its name.</h3>
        <p>Navigate the current Body data without adding new points, new treatment claims, or new maps.</p>
      </div>
    <div class="body-study-index-counts" aria-label="Current Body index counts">
      <div class="body-index-count"><strong>${pointRecords.length}</strong><span>current point records</span></div>
      <div class="body-index-count"><strong>${mineralRecords.length}</strong><span>mineral records</span></div>
      <div class="body-index-count"><strong>${reflexRecords.length}</strong><span>reflexology records</span></div>
      <div class="body-index-count"><strong>${oilNames.length}</strong><span>oil correspondences</span></div>
    </div>
    </div>
    <div class="segmented-control body-study-index-tabs" aria-label="Body Study Index tabs">
      ${BODY_STUDY_INDEX_TABS.map(([id, label]) => `<button type="button" data-body-index-tab="${id}" class="${tab === id ? "is-active" : ""}">${escapeHtml(label)}</button>`).join("")}
    </div>
    <div class="body-study-index-content">${tabContent}</div>
  `;
}

function renderHeartstoneBody() {
  renderBodyControls();
  renderBodyMap();
  renderBodyFocus();
  renderBodyStudyIndex();
}

function mineralTexture(mineral) {
  const [a, b, c] = mineral.colors;
  return `background:
    linear-gradient(135deg, ${a}, ${b} 38%, ${c}),
    repeating-linear-gradient(35deg, rgba(255,255,255,.28) 0 6px, rgba(255,255,255,0) 6px 16px);`;
}

function normalizeHex(hex) {
  const value = String(hex || "").trim();
  if (!/^#[0-9a-f]{6}$/i.test(value)) return "#d92f81";
  return value.toLowerCase();
}

function hexToRgb(hex) {
  const value = normalizeHex(hex).slice(1);
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };
}

function rgbToHex({ r, g, b }) {
  return `#${[r, g, b].map((channel) => Math.max(0, Math.min(255, Math.round(channel))).toString(16).padStart(2, "0")).join("")}`;
}

function mixHex(first, second, weight = 0.5) {
  const a = hexToRgb(first);
  const b = hexToRgb(second);
  return rgbToHex({
    r: a.r * (1 - weight) + b.r * weight,
    g: a.g * (1 - weight) + b.g * weight,
    b: a.b * (1 - weight) + b.b * weight
  });
}

function mineralPalette(mineral) {
  const [first = "#d92f81", second = "#ffd66b", third = "#2368d8"] = mineral.colors || [];
  const a = normalizeHex(first);
  const b = normalizeHex(second);
  const c = normalizeHex(third);
  return {
    a,
    b,
    c,
    d: mixHex(a, "#ffffff", 0.42),
    e: mixHex(c, "#050313", 0.36),
    glow: mixHex(b, "#ffffff", 0.24),
    veil: mixHex(a, c, 0.48)
  };
}

function mineralPaletteVars(mineral) {
  const palette = mineralPalette(mineral);
  return Object.entries(palette).map(([key, value]) => `--gem-${key}:${escapeHtml(value)};`).join("");
}

function setMineralPaletteVars(element, mineral) {
  Object.entries(mineralPalette(mineral)).forEach(([key, value]) => {
    element.style.setProperty(`--gem-${key}`, value);
  });
}

function renderGemSparkField() {
  const sparks = Array.from({ length: 88 }, (_, index) => {
    const top = 4 + ((index * 23) % 88);
    const left = 3 + ((index * 37) % 92);
    const size = 2 + ((index * 7) % 6);
    const delay = (-((index * 0.31) % 8.2)).toFixed(2);
    const duration = (6.2 + ((index * 0.23) % 3.8)).toFixed(2);
    return `<span class="gem-spark" style="--spark-top:${top}%;--spark-left:${left}%;--spark-size:${size}px;--spark-delay:${delay}s;--spark-duration:${duration}s;"></span>`;
  }).join("");
  return `
    <div class="gem-sparkfield" aria-hidden="true">
      ${sparks}
    </div>`;
}

function renderMineralList() {
  $("#mineral-list").innerHTML = atlas.minerals
    .map((mineral) => `
      <button class="mineral-card ${state.selectedMineral === mineral.name ? "is-selected" : ""}" type="button" data-mineral="${escapeHtml(mineral.name)}">
        <span class="swatch" style="${mineralTexture(mineral)}"></span>
        <span>
          <strong>${escapeHtml(mineral.name)}</strong><br />
          <small>${escapeHtml(mineral.element)} / ${escapeHtml(mineral.crystalSystem)}</small>
        </span>
      </button>
    `).join("");
}

function renderMineralDetail() {
  const mineral = mineralByName(state.selectedMineral) || atlas.minerals[0];
  const element = elementByName(mineral.element);
  const blocks = visibleBlocks(mineral.blocks);
  $("#mineral-detail").innerHTML = `
    <div class="mineral-hero">
      <div class="mineral-visual" style="${mineralTexture(mineral)}" aria-hidden="true"></div>
      <div>
        <p class="eyebrow">${escapeHtml(mineral.element)} / ${escapeHtml(element.yinOrgan)} / ${escapeHtml(element.spirit)}</p>
        <h2>${escapeHtml(mineral.name)}</h2>
        <p>${escapeHtml(mineral.formation)}</p>
      </div>
    </div>
    <div class="property-grid">
      ${fact("Chemistry", mineral.chemistry)}
      ${fact("Crystal system", mineral.crystalSystem)}
      ${fact("Mohs hardness", mineral.hardness)}
      ${fact("Safety / care", mineral.care)}
    </div>
    ${blocks.map((block) => evidence(block.layer, block.text)).join("") || "<p>No visible layers selected for this mineral.</p>"}
  `;
}

function optionList(values, current, allLabel) {
  const unique = [...new Set(values)].sort((a, b) => a.localeCompare(b));
  return [`<option value="all">${escapeHtml(allLabel)}</option>`]
    .concat(unique.map((value) => `<option value="${escapeHtml(value)}" ${value === current ? "selected" : ""}>${escapeHtml(value)}</option>`))
    .join("");
}

function renderHeartControls() {
  const heart = atlas.heartField144;
  $("#heart-category-filter").innerHTML = [`<option value="all">All categories</option>`]
    .concat(heart.categories.map((category) => `<option value="${escapeHtml(category.id)}" ${state.heartFilters.category === category.id ? "selected" : ""}>${escapeHtml(category.number)}. ${escapeHtml(category.name)}</option>`))
    .join("");
  $("#heart-trinity-filter").innerHTML = optionList(heart.categories.map((category) => category.trinity), state.heartFilters.trinity, "All trinities");
  $("#heart-ray-filter").innerHTML = optionList(heart.categories.map((category) => category.ray), state.heartFilters.ray, "All rays");
  $("#heart-rank-filter").value = state.heartFilters.rank;
  $("#heart-oddball-filter").value = state.heartFilters.oddball;
}

function renderHeartMatrixControls() {
  $$('[data-heart-matrix-mode]').forEach((button) => button.classList.toggle("is-active", button.dataset.heartMatrixMode === state.heartMatrixMode));
  const namesButton = $('[data-heart-cell-names]');
  namesButton.classList.toggle("is-active", state.heartCellNames);
  namesButton.textContent = state.heartCellNames ? "Hide Tile Names" : "Tile Names";
  const focusButton = $('[data-heart-matrix-focus]');
  focusButton.classList.toggle("is-active", state.heartMatrixFocus);
  focusButton.textContent = state.heartMatrixFocus ? "Close Full Screen" : "Full-Screen Matrix";
  document.body.classList.toggle("heart-matrix-focus", state.heartMatrixFocus);
  $("#heart-matrix-category-controls").innerHTML = atlas.heartField144.categories.map((category) => `
    <button type="button" data-heart-matrix-category="${category.id}" class="${state.heartMatrixCategories.has(category.id) ? "is-active" : ""}" style="--heart-a:${category.color}" title="Show every connection involving ${escapeHtml(category.name)}">
      <span>${category.number}</span>${escapeHtml(category.name)}
    </button>`).join("");
}

function renderTwinkleModeButtons() {
  $$('[data-twinkle-mode]').forEach((button) => {
    button.classList.toggle("is-active", button.dataset.twinkleMode === state.twinkleMode);
  });
}

function matchesHeartFilters(section) {
  const filters = state.heartFilters;
  const categoryMatch = filters.category === "all" || section.categoryIds.includes(filters.category);
  const trinityMatch = filters.trinity === "all" || section.trinityNames.includes(filters.trinity);
  const rayMatch = filters.ray === "all" || section.rays.includes(filters.ray);
  const rankMatch = filters.rank === "all" || section.rank === filters.rank;
  const oddballMatch = filters.oddball === "all" || (filters.oddball === "yes" ? section.isOddball : !section.isOddball);
  return categoryMatch && trinityMatch && rayMatch && rankMatch && oddballMatch;
}

function filteredHeartSections() {
  return atlas.heartField144.sections.filter((section) => matchesHeartFilters(section));
}

function heartSectionColors(section) {
  const categories = section.categoryIds.map(heartCategoryById).filter(Boolean);
  const first = categories[0]?.color || "#ec4899";
  const second = categories[1]?.color || categories[0]?.color || "#7c3aed";
  return [first, second];
}

function rankBadge(section) {
  if (section.isSupreme) return `<span class="tag heart-rank supreme">Supreme #1</span>`;
  if (section.rank) return `<span class="tag heart-rank">${escapeHtml(section.rank)}</span>`;
  return "";
}

function oddballBadge(section) {
  return section.isOddball ? `<span class="tag heart-oddball">Oddball</span>` : "";
}

function heartSparkfield(count = 72, tones = ["#fffdf4", "#22d3ee", "#ff4fb3", "#ffd84d", "#8f5bff", "#21d98f"], mode = state.twinkleMode) {
  return `
    <div class="heart-sparkfield mode-${escapeHtml(mode)}" aria-hidden="true">
      ${Array.from({ length: count }, (_, index) => {
        let left = 4 + ((index * 37 + 13) % 92);
        let top = 4 + ((index * 53 + 29) % 92);
        let wave = index % 7;
        if (mode === "spiral") {
          const progress = count > 1 ? index / (count - 1) : 0;
          const radius = 5 + Math.sqrt(progress) * 43;
          const angle = index * 137.508 * (Math.PI / 180);
          left = 50 + Math.cos(angle) * radius;
          top = 50 + Math.sin(angle) * radius;
          wave = Math.floor(progress * 12);
        } else if (mode === "ripple") {
          const ring = index % 7;
          const radius = 6 + ring * 6.2;
          const angle = (Math.floor(index / 7) * 41 + ring * 13) * (Math.PI / 180);
          left = 50 + Math.cos(angle) * radius;
          top = 50 + Math.sin(angle) * radius;
          wave = ring;
        }
        const size = 2 + (index % 4);
        const duration = 6.1 + ((index * 7) % 34) / 10;
        const delay = -1 * (((index * 13 + wave * 9) % 82) / 10);
        const tone = tones[index % tones.length];
        const contrastTone = tones[(index + Math.ceil(tones.length / 2)) % tones.length];
        return `<span class="heart-spark" style="--spark-left:${left.toFixed(2)}%;--spark-top:${top.toFixed(2)}%;--spark-size:${size}px;--spark-duration:${duration}s;--spark-delay:${delay}s;--spark-wave:${wave};--spark-tone:${tone};--spark-contrast:${contrastTone};"></span>`;
      }).join("")}
    </div>`;
}

function renderHeartStats() {
  const stats = atlas.heartField144.stats;
  $("#heartfield-stats").innerHTML = [
    ["144", "Matrix cells"],
    [stats.categories, "Categories"],
    [stats.selfPortraits, "Self-portraits"],
    [stats.crossConnections, "Cross-connections"],
    [stats.uniqueSections, "Unique sections"]
  ].map(([value, label]) => `
    <div class="heart-stat">
      <strong>${escapeHtml(value)}</strong>
      <span>${escapeHtml(label)}</span>
    </div>
  `).join("");
}

function renderHeartResonanceGate() {
  const resonance = atlas.heartField144.visualResonance;
  $("#heart-resonance-gate").innerHTML = `
    ${heartSparkfield(96)}
    <div class="resonance-gate-copy">
      <p class="eyebrow">${escapeHtml(resonance.title)}</p>
      <h3>${escapeHtml(resonance.subtitle)}</h3>
      <p>${escapeHtml(resonance.fieldStatement)}</p>
    </div>
    <div class="resonance-principles">
      ${resonance.principles.map((principle) => `
        <article class="resonance-principle">
          <strong>${escapeHtml(principle.name)}</strong>
          <span>${escapeHtml(principle.text)}</span>
        </article>
      `).join("")}
    </div>`;
}

function renderHeartSpiral() {
  if (window.SVO_HEART_STUDY) return window.SVO_HEART_STUDY.renderWheel();
}

function renderHeartMatrix() {
  const categories = atlas.heartField144.categories;
  const headers = [`<div class="heart-corner">144</div>`]
    .concat(categories.map((category) => `<button type="button" data-heart-matrix-category="${category.id}" class="heart-axis-label ${state.heartMatrixCategories.has(category.id) ? "is-active" : ""}" style="--heart-a:${category.color}" title="Select ${escapeHtml(category.name)} connections"><span>${escapeHtml(category.number)}</span><small>${escapeHtml(category.name)}</small></button>`))
    .join("");
  const rows = categories.map((rowCategory) => {
    const cells = categories.map((columnCategory) => {
      const sectionId = heartMatrixSectionId(rowCategory.id, columnCategory.id);
      const section = heartSectionById(sectionId);
      const isDiagonal = rowCategory.id === columnCategory.id;
      const isMirror = rowCategory.number > columnCategory.number;
      const selectedMatch = state.heartMatrixCategories.has(rowCategory.id) || state.heartMatrixCategories.has(columnCategory.id);
      const hasSelectedCategories = state.heartMatrixCategories.size > 0;
      const modeVisible = state.heartMatrixMode === "all"
        || (state.heartMatrixMode === "self" && isDiagonal)
        || (state.heartMatrixMode === "selected" && hasSelectedCategories && selectedMatch);
      const [first, second] = heartSectionColors(section);
      const label = isDiagonal ? `SP-${String(rowCategory.number).padStart(2, "0")}` : String(section.number).padStart(2, "0");
      return `
        <button class="heart-cell ${isDiagonal ? "is-self" : ""} ${isMirror ? "is-mirror" : ""} ${section.isSupreme ? "is-supreme" : ""} ${state.selectedHeartSection === section.id ? "is-selected" : ""} ${selectedMatch ? "is-category-match" : ""} ${modeVisible ? "" : "is-category-muted"}"
          type="button"
          data-heart-section="${escapeHtml(section.id)}"
          style="--heart-a:${first};--heart-b:${second};"
          title="${escapeHtml(section.pairLabel)} - ${escapeHtml(section.title)}"
          aria-label="${escapeHtml(section.pairLabel)} ${escapeHtml(section.title)}">
          <span class="heart-cell-number">${escapeHtml(label)}</span>
          <small class="heart-cell-name">${escapeHtml(rowCategory.name)}<b>x</b>${escapeHtml(columnCategory.name)}</small>
        </button>`;
    }).join("");
    return `<button type="button" data-heart-matrix-category="${rowCategory.id}" class="heart-axis-label row-label ${state.heartMatrixCategories.has(rowCategory.id) ? "is-active" : ""}" style="--heart-a:${rowCategory.color}" title="Select ${escapeHtml(rowCategory.name)} connections"><span>${escapeHtml(rowCategory.number)}</span><small>${escapeHtml(rowCategory.name)}</small></button>${cells}`;
  }).join("");
  $("#heart-matrix").classList.toggle("show-names", state.heartCellNames);
  $("#heart-matrix").innerHTML = `${headers}${rows}`;
}

function renderHeartSectionList() {
  const sections = filteredHeartSections();
  if (!sections.some((section) => section.id === state.selectedHeartSection) && sections[0]) {
    state.selectedHeartSection = sections[0].id;
  }
  $("#heart-results-meta").textContent = `${sections.length} of ${atlas.heartField144.sections.length} Heart-Field sections visible`;
  $("#heart-section-list").innerHTML = sections.map((section) => {
    const [first, second] = heartSectionColors(section);
    return `
      <button class="heart-section-card ${state.selectedHeartSection === section.id ? "is-selected" : ""}" type="button" data-heart-section="${escapeHtml(section.id)}" style="--heart-a:${first};--heart-b:${second};">
        <span>${section.type === "self" ? "Self" : `#${String(section.number).padStart(2, "0")}`}</span>
        <strong>${escapeHtml(section.title)}</strong>
        <small>${escapeHtml(section.pairLabel)}</small>
      </button>`;
  }).join("");
}

function renderTriLens(section) {
  return `
    <section class="trilens-shell">
      <div class="trilens-intro">
        <span class="evidence-pill">TriLens Reading</span>
        <p>The Threefold Flame lens gives this section a repeatable way to ask what the connection builds, reveals, and heals.</p>
      </div>
      <div class="trilens-grid">
        ${atlas.heartField144.visualResonance.triLens.map((lens) => `
          <article class="trilens-card" style="--lens:${escapeHtml(lens.color)}">
            <strong>${escapeHtml(lens.name)}</strong>
            <span>${escapeHtml(lens.question)}</span>
            <p>${escapeHtml(lens.text)}</p>
            <small>${escapeHtml(section.pairLabel)} / ${escapeHtml(section.title)}</small>
          </article>
        `).join("")}
      </div>
    </section>`;
}


function heartPulseByConnection(sectionId) {
  return window.HEARTFIELD_PULSES?.byConnectionId?.[sectionId] || null;
}

function pulseStatusLabel(status) {
  const labels = {
    source_anchor: "Source anchor",
    source_to_verify: "Source to verify",
    source_resonant: "Source resonant",
    speculative_bridge: "Speculative bridge"
  };
  return labels[status] || String(status || "Boundary note").replaceAll("_", " ");
}

function pulseEvidenceChip(layer, status) {
  return `
    <span class="pulse-chip evidence">${escapeHtml(atlas.evidenceLabels[layer] || layer)}</span>
    <span class="pulse-chip status status-${escapeHtml(status || "boundary")}">${escapeHtml(pulseStatusLabel(status))}</span>`;
}

function renderPulseParagraphs(paragraphs = []) {
  return paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
}

function renderPulseSections(sections = []) {
  return sections.map((section) => `
    <article class="heart-pulse-section" data-pulse-layer="${escapeHtml(section.layer)}" data-pulse-status="${escapeHtml(section.verificationStatus)}">
      <div class="heart-pulse-section-heading">
        <h4>${escapeHtml(section.heading)}</h4>
        <div class="pulse-chip-row">${pulseEvidenceChip(section.layer, section.verificationStatus)}</div>
      </div>
      ${renderPulseParagraphs(section.paragraphs)}
    </article>
  `).join("");
}

function renderPulseSources(pulse) {
  return `
    <div class="heart-pulse-source-grid">
      ${pulse.sources.map((source) => `
        <article class="heart-pulse-source-card" data-pulse-layer="${escapeHtml(source.evidenceLayer)}" data-pulse-status="${escapeHtml(source.verificationStatus)}">
          <div class="pulse-chip-row">${pulseEvidenceChip(source.evidenceLayer, source.verificationStatus)}</div>
          <h4>${escapeHtml(source.name)}</h4>
          <p>${escapeHtml(source.citation)}</p>
          <dl>
            <div><dt>Cluster</dt><dd>${escapeHtml(source.cluster)}</dd></div>
            <div><dt>Weight</dt><dd>${escapeHtml(source.weight)}</dd></div>
            <div><dt>Source tag</dt><dd>${escapeHtml(source.rawTag)}</dd></div>
          </dl>
          <small>${escapeHtml(source.usedFor)}</small>
        </article>
      `).join("")}
    </div>`;
}

function renderHeartPulseChamber(section) {
  const pulse = heartPulseByConnection(section.id);
  if (!pulse) return "";
  const depths = [
    ["fieldPortrait", "Field Portrait"],
    ["deepStudy", "Deep Study"],
    ["immersive", "Immersive"],
    ["sources", "Sources"]
  ];
  const activeDepth = depths.some(([id]) => id === state.heartPulseDepth) ? state.heartPulseDepth : "fieldPortrait";
  const tier = pulse.tiers[activeDepth];
  const reading = activeDepth === "sources"
    ? renderPulseSources(pulse)
    : activeDepth === "fieldPortrait"
      ? `<article class="heart-pulse-section" data-pulse-layer="${escapeHtml(tier.layer)}" data-pulse-status="${escapeHtml(tier.verificationStatus)}"><div class="pulse-chip-row">${pulseEvidenceChip(tier.layer, tier.verificationStatus)}</div>${renderPulseParagraphs(tier.paragraphs)}</article>`
      : renderPulseSections(tier.sections);

  return `
    <section class="heart-pulse-chamber" data-pulse-id="${escapeHtml(pulse.id)}">
      <div class="heart-pulse-aura" aria-hidden="true"></div>
      <div class="heart-pulse-identity">
        <div>
          <p class="eyebrow">Pulse Chamber / ${escapeHtml(pulse.contentStatus.replaceAll("_", " "))}</p>
          <h3>${pulse.connectionId.startsWith("sp-") ? "Self-Portrait" : "Pulse"} #${escapeHtml(pulse.number)} - ${escapeHtml(pulse.title)}</h3>
          <p>${escapeHtml(pulse.pair)} / ${escapeHtml(pulse.rank)} / ${escapeHtml(pulse.type)} / Wave ${escapeHtml(pulse.wave)}</p>
        </div>
        <div class="pulse-chip-row">
          <span class="pulse-chip supreme">${escapeHtml(pulse.rank)}</span>
          <span class="pulse-chip status">${pulse.wave === 0 ? "Benchmark" : "Authored Wave Import"}</span>
        </div>
      </div>
      <div class="heart-pulse-facts">
        ${Object.entries(pulse.identity).map(([label, value]) => fact(label.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase()), value)).join("")}
      </div>
      <div class="heart-pulse-tabs" role="tablist" aria-label="${escapeHtml(pulse.title)} reading depth">
        ${depths.map(([id, label]) => `<button type="button" class="${activeDepth === id ? "is-active" : ""}" data-heart-pulse-depth="${escapeHtml(id)}" aria-pressed="${activeDepth === id ? "true" : "false"}">${escapeHtml(label)}</button>`).join("")}
      </div>
      <div class="heart-pulse-reading">
        ${reading}
      </div>
      <aside class="heart-pulse-boundary">
        <strong>Evidence Boundary</strong>
        <p>${escapeHtml(pulse.boundaryNote)}</p>
        <small>${escapeHtml(pulse.safeguards.rule)}</small>
      </aside>
    </section>`;
}

function renderHeartDetail() {
  const section = heartSectionById(state.selectedHeartSection) || atlas.heartField144.sections[0];
  const categories = section.categoryIds.map(heartCategoryById).filter(Boolean);
  const blocks = visibleBlocks(section.evidenceBlocks);
  const [first, second] = heartSectionColors(section);
  const detail = $("#heart-detail");
  detail.style.setProperty("--heart-a", first);
  detail.style.setProperty("--heart-b", second);
  detail.innerHTML = `
    ${heartSparkfield(section.isSupreme ? 104 : 82, ["#fffdf4", first, second, "#22d3ee", "#ff4fb3", "#ffd84d"])}
    <div class="heart-detail-header">
      <p class="eyebrow">${escapeHtml(section.type === "self" ? "Self-Portrait Chapter" : "Cross-Field Connection")}</p>
      <h2>${escapeHtml(section.title)}</h2>
      <p>${escapeHtml(section.fieldPortrait)}</p>
      <div class="tag-row">
        <span class="tag">${escapeHtml(section.pairLabel)}</span>
        ${rankBadge(section)}
        ${oddballBadge(section)}
      </div>
    </div>
    <div class="property-grid heart-property-grid">
      ${fact("Section", section.type === "self" ? `SP-${String(section.number).padStart(2, "0")}` : `Connection #${String(section.number).padStart(2, "0")}`)}
      ${fact("Categories", section.categories.join(" + "))}
      ${fact("Trinity", section.trinityNames.join(" + "))}
      ${fact("Meridian", section.meridians.join(" + "))}
      ${fact("Ray", section.rays.join(" + "))}
      ${fact("Source seeds", section.sourceSeeds.join(", "))}
    </div>
    ${categories.map((category) => `
      <section class="heart-category-strip" style="--heart-a:${category.color}">
        <span>${escapeHtml(category.number)} ${escapeHtml(category.name)}</span>
        <p>${escapeHtml(category.fieldPortrait)}</p>
      </section>
    `).join("")}
    <section class="heart-build-seed">
      <span class="evidence-pill">Oddball / Atypical Seed</span>
      <p>${escapeHtml(section.oddballPrompt)}</p>
    </section>
    <section class="heart-build-seed">
      <span class="evidence-pill">Practical Integration</span>
      <p>${escapeHtml(section.practicalIntegration)}</p>
    </section>
    ${renderTriLens(section)}
    ${renderHeartPulseChamber(section)}
    ${blocks.map((block) => evidence(block.layer, block.text)).join("") || "<p>No visible layers selected for this Heart-Field section.</p>"}
  `;
}

const LAPIDIS_READER_CONTENT = {
  library:["lapidis-list","lapidis-detail","crystal-suit-preview","expedition-preview"],
  "color-field":["mineral-color-grid","mineral-field-inspector","mineral-field-families"],
  arizona:["arizona-mineral-grid","arizona-pilot-slots","arizona-pilot-gates","arizona-stats"],
  batches:["mineral-batch-ledger"],
  globe:["globe-mineral-detail"],
  journeys:["alexandrite-journey-stations","crystal-suit-atelier","alexandrite-specimen-ladder","alexandrite-specimen-detail","alexandrite-journey-progress"]
};
const lapidisReaderScroll = new Map();
function releaseInactiveLapidisReaders(active) {
  for(const [view,ids] of Object.entries(LAPIDIS_READER_CONTENT)) if(view!==active) {
    for(const id of ids) {const node=document.getElementById(id);if(node?.firstChild){lapidisReaderScroll.set(id,node.scrollTop);node.replaceChildren();}}
  }
}
function renderActiveLapidisReader() {
  const restoreScroll=new Set((LAPIDIS_READER_CONTENT[state.lapidisView]||[]).filter(id=>!document.getElementById(id)?.firstChild));
  releaseInactiveLapidisReaders(state.lapidisView);
  if(state.lapidisView === "library") {renderLapidisControls();renderLapidisList();renderLapidisDetail();renderCrystalSuit();renderExpeditions();}
  if(state.lapidisView === "color-field") renderMineralColorField();
  if(state.lapidisView === "globe") renderGlobeMineralDetail();
  if(state.lapidisView === "journeys") renderLapidisJourney();
  renderLapidisSubpages();
  for(const id of LAPIDIS_READER_CONTENT[state.lapidisView]||[])if(restoreScroll.has(id)&&lapidisReaderScroll.has(id)){const node=document.getElementById(id);if(node)node.scrollTop=lapidisReaderScroll.get(id);}
  window.SVO_RAINBOW?.decorateView(state.view);
  window.SVO_BODY3D?.sync();
  if(state.view === "firstbreath") window.SVO_BODY_LINKS?.arrival();
}

window.SVO_BODY3D?.init({
  state,
  navigate: setView,
  openIndexTerm(term) { state.masterIndexQuery=term;state.masterIndexCategory="all";state.masterIndexLetter="all";state.selectedMasterIndexTerm=term;setView("master-index"); },
  legacySelection() {
    const source=state.bodyFocusType==="reflex"&&String(state.selectedReflexPoint).startsWith("source-")?String(state.selectedReflexPoint).slice(7).toUpperCase():null;
    const native=state.body3dSelection,names={LU:"Lung",LI:"Large Intestine",ST:"Stomach",SP:"Spleen",HT:"Heart",SI:"Small Intestine",BL:"Bladder",KI:"Kidney",PC:"Pericardium",TE:"Triple Burner",GB:"Gallbladder",LR:"Liver"};
    const code=source||(native&&names[native.channelId]===state.selectedBodyMeridian?native.code:null);
    return {code,channelId:state.selectedBodyMeridian,side:native?.side||"right"};
  },
  select(selection) {
    state.body3dSelection = selection;
    const names={LU:"Lung",LI:"Large Intestine",ST:"Stomach",SP:"Spleen",HT:"Heart",SI:"Small Intestine",BL:"Bladder",KI:"Kidney",PC:"Pericardium",TE:"Triple Burner",GB:"Gallbladder",LR:"Liver"};
    if(names[selection.channelId])state.selectedBodyMeridian=names[selection.channelId];
    const id="source-"+String(selection.code||"").toLowerCase();
    if(atlas.reflexologyAtlas.points.some(p=>p.id===id)){state.selectedReflexPoint=id;state.bodyFocusType="reflex";}
    else if(names[selection.channelId])state.bodyFocusType="meridian";
  },
  openIndex(point) {
    const original=atlas.reflexologyAtlas.points.find(p=>p.id==="source-"+String(point?.code||"").toLowerCase());
    const term=original?original.name:({LU:"Lung",LI:"Large Intestine",ST:"Stomach",SP:"Spleen",HT:"Heart",SI:"Small Intestine",BL:"Bladder",KI:"Kidney",PC:"Pericardium",TE:"Triple Burner",GB:"Gallbladder",LR:"Liver"}[point?.channel]||"meridian");
    state.masterIndexQuery=term;state.masterIndexCategory="all";state.masterIndexLetter="all";setView("master-index");
  },
  related(point) { window.SVO_RAINBOW?.openTerm(({LU:"Lung",LI:"Large Intestine",ST:"Stomach",SP:"Spleen",HT:"Heart",SI:"Small Intestine",BL:"Bladder",KI:"Kidney",PC:"Pericardium",TE:"Triple Burner",GB:"Gallbladder",LR:"Liver"}[point?.channel]||"Meridian")+" meridian"); }
});

window.SVO_CLASSROOM_EXPANSION_API = {
  atlas, state, navigate: setView, filteredMinerals: filteredLapidisMinerals,
  renderMinerals: renderActiveLapidisReader
};

window.SVO_NAV_INDEX={entries:masterIndexEntries,open(entry){state.masterIndexQuery=entry.term;state.masterIndexCategory="all";state.masterIndexLetter="all";state.selectedMasterIndexTerm=entry.term;setView("master-index");}};
window.SVO_RAINBOW?.init({state, navigate:setView, indexEntries:masterIndexEntries, openIndex(entry) { state.masterIndexQuery=entry.term; state.masterIndexCategory="all"; state.masterIndexLetter="all"; state.selectedMasterIndexTerm=entry.term; setView("master-index"); } });

window.SVO_HEART_LAB_API = {
  atlas, state, render: () => renderHeartField(), matches: matchesHeartFilters,
  colors: heartSectionColors, sectionId: heartMatrixSectionId, detail: renderHeartDetail,
  pulse: heartPulseByConnection, pulseMarkup: renderHeartPulseChamber,
  select: (id) => { state.selectedHeartSection=id; renderHeartField(); },
  mineralPresentation: { palette: mineralPaletteVars, texture: mineralTexture,
    paragraphs: mineralDescriptionParagraphs }
};

function renderHeartField() {
  renderHeartControls();
  renderHeartMatrixControls();
  renderHeartStats();
  renderHeartResonanceGate();
  renderHeartSectionList();
  renderHeartSpiral();
  renderHeartMatrix();
  renderHeartDetail();
  window.SVO_HEART_STUDY?.render();
}

function renderLapidisControls() {
  const minerals = atlas.lapidis.minerals;
  $("#lapidis-class-filter").innerHTML = optionList(minerals.map((mineral) => mineral.classGroup), state.lapidisFilters.classGroup, "All classes");
  $("#lapidis-system-filter").innerHTML = optionList(minerals.map((mineral) => mineral.crystalSystem), state.lapidisFilters.crystalSystem, "All systems");
  $("#lapidis-element-filter").innerHTML = optionList(minerals.map((mineral) => mineral.correspondences.element), state.lapidisFilters.element, "All 5-Elements");
  $("#lapidis-hardness-filter").value = state.lapidisFilters.hardness;
  $("#lapidis-color-filter").value = state.lapidisFilters.color;
}

function filteredLapidisMinerals() {
  return atlas.lapidis.minerals.filter((mineral) => matchesLapidisFilters(mineral));
}

function renderLapidisProfile() {
  const profile = atlas.lapidis.avatar;
  $("#lapidis-profile").innerHTML = `
    <span class="brand-mark lapidis-mark" aria-hidden="true">L</span>
    <div>
      <strong>${escapeHtml(profile.name)}</strong>
      <small>${escapeHtml(profile.role)}</small>
      <span class="tag">${escapeHtml(profile.status)}</span>
    </div>`;
}

const MINERAL_FIELD_FAMILIES = [
  { id: "silicates", name: "Silicates", match: /silicate|feldspar|feldspath|zeolite|amphibole|pyroxene|mica|clay|garnet|tourmaline/i },
  { id: "oxides", name: "Oxides & Hydroxides", match: /oxide|hydroxide/i },
  { id: "sulfides", name: "Sulfides & Sulfosalts", match: /sulfide|sulfosalt/i },
  { id: "carbonates", name: "Carbonates", match: /carbonate/i },
  { id: "sulfates", name: "Sulfates", match: /sulfate/i },
  { id: "phosphates", name: "Phosphates / Arsenates / Vanadates", match: /phosphate|arsenate|vanadate/i },
  { id: "halides", name: "Halides", match: /halide/i },
  { id: "native", name: "Native Elements", match: /native/i },
  { id: "borates", name: "Borates", match: /borate/i },
  { id: "rocks-other", name: "Rocks & Other", match: /.*/i }
];

function mineralFieldFamily(mineral) {
  return MINERAL_FIELD_FAMILIES.find((family) => family.id !== "rocks-other" && family.match.test(mineral.classGroup)) || MINERAL_FIELD_FAMILIES.at(-1);
}

function primaryColorHue(mineral) {
  const value = String(mineral.colors?.[0] || "#888888").replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(value)) return 0;
  const red = parseInt(value.slice(0, 2), 16) / 255;
  const green = parseInt(value.slice(2, 4), 16) / 255;
  const blue = parseInt(value.slice(4, 6), 16) / 255;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const delta = maximum - minimum;
  if (!delta) return 0;
  const sector = maximum === red ? ((green - blue) / delta) % 6 : maximum === green ? (blue - red) / delta + 2 : (red - green) / delta + 4;
  return (sector * 60 + 360) % 360;
}

function colorFieldMinerals() {
  const query = normalizeSearch(state.mineralFieldQuery);
  const activeFamilies = state.mineralFieldFamilies;
  const minerals = atlas.lapidis.minerals.filter((mineral) => {
    const family = mineralFieldFamily(mineral);
    const familyMatch = activeFamilies.size === 0 || activeFamilies.has(family.id);
    const haystack = normalizeSearch([mineral.name, mineral.classGroup, mineral.crystalSystem, mineral.chemistry, mineral.colors.join(" "), mineral.localities.join(" "), mineral.correspondences.element].join(" "));
    return familyMatch && (!query || haystack.includes(query));
  });
  return minerals.sort((left, right) => state.mineralFieldOrder === "family"
    ? mineralFieldFamily(left).name.localeCompare(mineralFieldFamily(right).name) || left.name.localeCompare(right.name)
    : primaryColorHue(left) - primaryColorHue(right) || left.name.localeCompare(right.name));
}

function mineralMandalaTileStyle(index, count) {
  if (count <= 1) return "--tile-x:50%;--tile-y:50%;";
  const progress = index / Math.max(1, count - 1);
  const radius = 4 + Math.sqrt(progress) * 44;
  const angle = (-90 + index * 137.508) * (Math.PI / 180);
  const x = 50 + radius * Math.cos(angle);
  const y = 50 + radius * Math.sin(angle);
  return `--tile-x:${x.toFixed(2)}%;--tile-y:${y.toFixed(2)}%;--tile-ring:${Math.round(progress * 12)};`;
}
function renderMineralFieldInspector() {
  const mineral = lapidisMineralById(state.selectedLapidisMineral) || atlas.lapidis.minerals[0];
  const inspector = $("#mineral-field-inspector");
  setMineralPaletteVars(inspector, mineral);
  inspector.innerHTML = `
    <div class="mineral-field-immersion" style="${mineralTexture(mineral)}">
      <span>${mineral.colors.map((color) => `<i style="--signature-color:${escapeHtml(color)}"></i>`).join("")}</span>
    </div>
    <div class="mineral-field-reading">
      <p class="eyebrow">${escapeHtml(mineralFieldFamily(mineral).name)} / ${escapeHtml(mineral.correspondences.element)} Field</p>
      <h3>${escapeHtml(mineral.name)}</h3>
      <p>${escapeHtml(mineral.livingDescription)}</p>
      <div class="tag-row"><span class="tag">${escapeHtml(mineral.classGroup)}</span><span class="tag">${escapeHtml(mineral.crystalSystem)}</span><span class="tag">Mohs ${escapeHtml(mineral.hardness)}</span></div>
      <button type="button" class="primary-action" data-mineral-field-open-library="${escapeHtml(mineral.id)}">Open Full Mineral Profile</button>
    </div>`;
}

function renderMineralColorField() {
  const minerals = colorFieldMinerals();
  const familyCounts = new Map(MINERAL_FIELD_FAMILIES.map((family) => [family.id, 0]));
  atlas.lapidis.minerals.forEach((mineral) => familyCounts.set(mineralFieldFamily(mineral).id, familyCounts.get(mineralFieldFamily(mineral).id) + 1));
  $("#mineral-field-search").value = state.mineralFieldQuery;
  $("#mineral-field-families").innerHTML = MINERAL_FIELD_FAMILIES.map((family) => `<button type="button" data-mineral-field-family="${family.id}" class="${state.mineralFieldFamilies.has(family.id) ? "is-active" : ""}" aria-pressed="${state.mineralFieldFamilies.has(family.id)}"><strong>${escapeHtml(family.name)}</strong><span>${familyCounts.get(family.id)}</span></button>`).join("");
  $$('[data-mineral-field-zoom]').forEach((button) => button.classList.toggle("is-active", button.dataset.mineralFieldZoom === state.mineralFieldZoom));
  $$('[data-mineral-field-order]').forEach((button) => button.classList.toggle("is-active", button.dataset.mineralFieldOrder === state.mineralFieldOrder));
  const elementCounts = ["Wood", "Fire", "Earth", "Metal", "Water"].map((element) => `${element} ${minerals.filter((mineral) => mineral.correspondences.element === element).length}`).join(" / ");
  $("#mineral-field-meta").innerHTML = `<strong>${minerals.length}</strong><span>signatures visible</span><small>${escapeHtml(elementCounts)}</small>`;
  const grid = $("#mineral-color-grid");
  grid.className = `mineral-color-grid is-${state.mineralFieldZoom} ${state.mineralFieldOrder === "mandala" ? "is-mandala" : ""}`;
  grid.dataset.mandalaLabel = `${minerals.length}-color mandala field`;
  grid.innerHTML = minerals.map((mineral, index) => {
    const mandalaStyle = state.mineralFieldOrder === "mandala" ? mineralMandalaTileStyle(index, minerals.length) : "";
    return `<button type="button" class="mineral-color-tile ${state.selectedLapidisMineral === mineral.id ? "is-selected" : ""}" data-mineral-field-mineral="${escapeHtml(mineral.id)}" style="${mineralPaletteVars(mineral)}${mineralTexture(mineral)}${mandalaStyle}" title="${escapeHtml(mineral.name)} / ${escapeHtml(mineral.classGroup)}" aria-label="Open ${escapeHtml(mineral.name)} color signature"><span>${escapeHtml(mineral.name)}</span></button>`;
  }).join("");
  renderMineralFieldInspector();
}

function renderGlobeMineralDetail() {
  const node = $("#globe-mineral-detail");
  const mineral = lapidisMineralById(state.globeSelectedMineral);
  if (!node || !mineral) return;
  setMineralPaletteVars(node, mineral);
  node.innerHTML = `
    ${renderGemSparkField()}
    <div class="globe-mineral-color" style="${mineralTexture(mineral)}" aria-hidden="true"><span>${mineral.colors.map((color) => `<i style="--signature-color:${escapeHtml(color)}"></i>`).join("")}</span></div>
    <div class="globe-mineral-reading">
      <p class="eyebrow">Globe Reading / ${escapeHtml(mineral.classGroup)} / ${escapeHtml(mineral.correspondences.element)}</p>
      <h2>${escapeHtml(mineral.name)}</h2>
      <p>${escapeHtml(mineral.livingDescription)}</p>
      <div class="property-grid globe-property-grid">${fact("Chemistry", mineral.chemistry)}${fact("Crystal system", mineral.crystalSystem)}${fact("Mohs", mineral.hardness)}${fact("Locality trail", mineral.localities.join(", "))}</div>
      <div class="tag-row"><span class="evidence-pill">Mineral fact + source-to-verify locality</span></div>
    </div>`;
}

function saveJourneyAndSuit() {
  writeStoredJson("heartstone-alexandrite-journey", [...state.alexandriteJourney]);
  writeStoredJson("heartstone-alexandrite-specimen-ladder", [...state.alexandriteSpecimenLadder]);
  writeStoredJson("heartstone-crystal-suit-v11", state.suitChoices);
}

function renderLapidisJourney() {
  const v11 = window.LAPIDIS_V11;
  if (!v11) return;
  const complete = v11.journey.stations.every((station) => state.alexandriteJourney.has(station.id));
  const completedCount = v11.journey.stations.filter((station) => state.alexandriteJourney.has(station.id)).length;
  $("#alexandrite-journey-progress").innerHTML = `<div><strong>${completedCount} / ${v11.journey.stations.length}</strong><span>stations remembered</span></div><div class="journey-progress-track"><i style="--journey-progress:${completedCount / v11.journey.stations.length * 100}%"></i></div><b>${complete ? "Left Eye Visor awakened" : "Changing Light journey in progress"}</b>`;
  $("#alexandrite-journey-stations").innerHTML = v11.journey.stations.map((station) => {
    const remembered = state.alexandriteJourney.has(station.id);
    return `<article class="journey-station ${remembered ? "is-remembered" : ""}"><span>${String(station.number).padStart(2, "0")}</span><div><p class="eyebrow">${escapeHtml(atlas.evidenceLabels[station.layer] || station.layer)}</p><h3>${escapeHtml(station.name)}</h3><p>${escapeHtml(station.text)}</p><blockquote>${escapeHtml(station.prompt)}</blockquote><button type="button" data-journey-station="${station.id}" aria-pressed="${remembered}">${remembered ? "Remembered" : "Remember this station"}</button></div></article>`;
  }).join("");
  const socketMineral = (socket) => socket.fixedMineralId || state.suitChoices[socket.id] || socket.defaultMineralId;
  $("#crystal-suit-atelier").innerHTML = `<p class="eyebrow">Crystal Suit Atelier / V1.1</p><h3>Three First Sockets</h3><p>The Suit begins as a personal study arrangement, not a combat or medical system.</p>${v11.suitSockets.map((socket) => {
    const mineral = lapidisMineralById(socketMineral(socket));
    const locked = Boolean(socket.fixedMineralId && !complete);
    return `<section class="atelier-socket ${locked ? "is-locked" : "is-awake"}" style="${mineralPaletteVars(mineral)}"><span class="swatch" style="${mineralTexture(mineral)}"></span><div><strong>${escapeHtml(socket.name)}</strong><small>${escapeHtml(mineral.name)} / ${escapeHtml(socket.note)}</small>${socket.fixedMineralId ? `<b>${locked ? "Journey locked" : "Awakened"}</b>` : `<label><span>Choose mineral</span><select data-suit-choice="${socket.id}">${atlas.lapidis.minerals.map((option) => `<option value="${option.id}" ${option.id === mineral.id ? "selected" : ""}>${escapeHtml(option.name)}</option>`).join("")}</select></label>`}</div></section>`;
  }).join("")}`;
  const ladder = v11.specimenLadder || [];
  const selectedStage = ladder.find((stage) => stage.id === state.alexandriteSpecimenStage) || ladder[0];
  $("#alexandrite-specimen-ladder").innerHTML = ladder.map((stage) => {
    const remembered = state.alexandriteSpecimenLadder.has(stage.id);
    return `<button type="button" data-specimen-stage="${stage.id}" class="${state.alexandriteSpecimenStage === stage.id ? "is-active" : ""} ${remembered ? "is-remembered" : ""}" style="--stage:${stage.color}" aria-pressed="${remembered}"><span>${String(stage.number).padStart(2, "0")}</span><strong>${escapeHtml(stage.name)}</strong><small>${escapeHtml(stage.subtitle)}</small></button>`;
  }).join("");
  if (selectedStage) {
    $("#alexandrite-specimen-detail").innerHTML = `<div class="specimen-stage-visual" style="--stage:${selectedStage.color};${mineralTexture(lapidisMineralById("alexandrite"))}"><span>${String(selectedStage.number).padStart(2, "0")}</span></div><div><p class="eyebrow">${escapeHtml(selectedStage.subtitle)}</p><h3>${escapeHtml(selectedStage.name)}</h3><p>${escapeHtml(selectedStage.text)}</p><button type="button" data-specimen-stage-remember="${selectedStage.id}" aria-pressed="${state.alexandriteSpecimenLadder.has(selectedStage.id)}">${state.alexandriteSpecimenLadder.has(selectedStage.id) ? "Stage remembered" : "Remember this stage"}</button></div>`;
  }
}

let lapidisListSignature = "";
function renderLapidisList() {
  const minerals = filteredLapidisMinerals();
  if (!minerals.some((mineral) => mineral.id === state.selectedLapidisMineral) && minerals[0]) {
    state.selectedLapidisMineral = minerals[0].id;
  }
  $("#lapidis-results-meta").textContent = `${minerals.length} of ${atlas.lapidis.minerals.length} LAPIDIS minerals visible`;
  const host=$("#lapidis-list"),signature=minerals.map(m=>m.id).join("|");
  if(lapidisListSignature===signature&&host.firstElementChild) {
    for(const b of host.querySelectorAll("[data-lapidis-mineral]")) {
      const selected=b.dataset.lapidisMineral===state.selectedLapidisMineral;
      if(b.classList.contains("is-selected")!==selected)b.classList.toggle("is-selected",selected);
    }
    return;
  }
  lapidisListSignature=signature;
  host.innerHTML = minerals.map((mineral) => `
    <button class="lapidis-card ${state.selectedLapidisMineral === mineral.id ? "is-selected" : ""}" type="button" data-lapidis-mineral="${escapeHtml(mineral.id)}" style="${mineralPaletteVars(mineral)}">
      <span class="swatch" style="${mineralTexture(mineral)}"></span>
      <span>
        <strong>${escapeHtml(mineral.name)}</strong>
        <small>${escapeHtml(mineral.classGroup)} / ${escapeHtml(mineral.crystalSystem)} / Mohs ${escapeHtml(mineral.hardness)}</small>${window.SVO_PHENOMENAL?.tag(mineral.id,true)||""}
      </span>
    </button>
  `).join("");
}

function mineralDescriptionParagraphs(mineral, depth) {
  if (depth === "portrait") return [mineral.livingDescription];
  const element = elementByName(mineral.correspondences.element);
  const geology = mineral.evidenceBlocks.find((block) => block.layer === "scientific_evidence")?.text || "Its geological setting remains a source-checking priority for the atlas.";
  const tradition = mineral.evidenceBlocks.find((block) => block.layer === "traditional_crystal")?.text || mineral.correspondences.seedLore;
  const paragraphs = [
    `${mineral.name} begins as an Earth record before it becomes symbol, ornament, or personal companion. Its chemistry is ${mineral.chemistry}; its atoms organize in the ${mineral.crystalSystem.toLowerCase()} crystal system, and its Mohs hardness is ${mineral.hardness}. The ${mineral.luster.toLowerCase()} luster, ${mineral.streak.toLowerCase()} streak, ${mineral.cleavage.toLowerCase()} cleavage, and ${mineral.habit.toLowerCase()} habit give a gemologist and mineralogist a disciplined first language for meeting it. These properties are not decorative labels: together they describe how the material reflects light, responds to force, breaks, grows, and reveals its internal architecture.`,
    `${geology} Its locality trail currently includes ${mineral.localities.join(", ")}, while ${mineral.typeLocality} is held as the principal reference or field-focus in this entry. Place matters because a specimen is not chemistry floating outside history; it is chemistry arriving through a particular rock body, fluid pathway, pressure-temperature story, weathering environment, or mineral association. LAPIDIS therefore treats locality as part of identity and invites future expansion into host rock, paragenesis, mine history, crystal morphology, and specimen-grade comparison.`,
    `Within the HeartStone correspondence layer, ${mineral.name} enters the ${mineral.correspondences.element} field${element ? ` beside ${element.yinOrgan} and ${element.yangOrgan}, ${element.season.toLowerCase()}, and the movement from ${element.emotionImbalanced.toLowerCase()} toward ${element.emotionBalanced.toLowerCase()}` : ""}. ${tradition} This is a traditional, symbolic, and personal-reflection layer rather than biomedical proof. Its purpose is to let geological fact and felt meaning remain distinguishable while still being allowed to speak to one another.`
  ];
  if (depth === "deep") return paragraphs;
  return paragraphs.concat([
    `Look closely at the stone as an instrument of color. The working LAPIDIS palette moves through ${mineral.colors.join(", ")}, but color here is more than a screen swatch: it can arise from essential elements, trace impurities, structural defects, inclusions, light scattering, oxidation state, or the physical arrangement of microscopic domains. A future source-checked pass can name the exact color mechanism for this species or variety. For now, the atlas asks the eye to compare hue, saturation, zoning, transparency, surface reflection, and the narrow White-Fire highlights that make a specimen feel internally lit.`,
    `Then change scale. At hand scale, ${mineral.name} may be read through habit, cleavage, fracture, weight, texture, and its relationship to matrix. At landscape scale, it belongs to a geological system. At atomic scale, it becomes ordered chemistry. At human scale, it enters mining, collecting, cutting, trade, museums, family memory, and questions of responsibility. The sacred-scientific experience does not collapse these scales into one claim; it lets each scale remain exact while noticing that the same specimen can carry all of them at once.`,
    `Care is part of reverence. ${mineral.safety} ${mineral.care} The point is not fear, but mineral literacy: knowing when a stone can be handled freely, when it should remain enclosed or dry, when dust and acids matter, and when a treatment or cleaning method could permanently alter it. A beautiful specimen becomes more meaningful when its chemistry, fragility, and stewardship are understood alongside its appearance.`,
    `The speculative bridge now opens carefully. ${mineral.correspondences.seedLore} One may contemplate how the stone's actual formation story resonates with a human theme: crystallization and patience, weathering and release, metamorphism and identity, fluorescence and hidden response, cleavage and boundaries, or solid solution and the capacity to hold difference within one structure. The resonance can be psychologically useful without requiring the mineral to emit a medically active force. This keeps wonder spacious and language honest.`,
    `For embodied study, place ${mineral.name} near a sketchbook, map, loupe, neutral light, or a trusted reference rather than beginning with an answer. Record what is directly observable, what is learned from mineral science, what belongs to crystal tradition, what arises as personal association, and what still needs verification. If it joins massage, reflexology, breath, or meditation space, let it serve as a visual focus and memory object, never as a substitute for qualified care or a reason to ignore contraindications.`,
    `Diamond Dan's closing field question is this: what changes when ${mineral.name} is allowed to be fully mineral first and fully meaningful second? Notice which detail keeps returning: its color, locality, chemistry, rarity, commonness, danger, durability, matrix, or name. That returning detail may become the next research trail. In the HeartStone Atlas, immersion is not an escape from fact. It is the practice of staying with a thing long enough that fact, beauty, responsibility, memory, and reflection become a larger and more luminous form of attention.`
  ]);
}

function spectroscopyCabinetForMineral(mineral) {
  return window.LAPIDIS_SPECTROSCOPY_PILOT?.entries?.[mineral.id] || null;
}

function renderRamanPlot(entry, mineral) {
  const [minX, maxX] = entry.range;
  const ticks = [minX, Math.round((minX + maxX) / 2), maxX];
  const peakLines = entry.peaks.map(([shift, intensity, label], index) => {
    const x = 8 + ((shift - minX) / (maxX - minX)) * 84;
    const y2 = 82 - intensity * 0.58;
    const hue = 185 + (index * 29) % 160;
    return `<g class="raman-peak" style="--peak-hue:${hue}">
      <line x1="${x.toFixed(2)}" y1="82" x2="${x.toFixed(2)}" y2="${y2.toFixed(2)}"></line>
      <circle cx="${x.toFixed(2)}" cy="${y2.toFixed(2)}" r="1.6"></circle>
      ${intensity >= 70 ? `<text x="${x.toFixed(2)}" y="${Math.max(12, y2 - 5).toFixed(2)}">${escapeHtml(String(shift))}</text>` : ""}
      <title>${escapeHtml(`${shift} cm-1 / ${intensity}% / ${label}`)}</title>
    </g>`;
  }).join("");
  return `<svg class="raman-plot" viewBox="0 0 100 100" role="img" aria-label="Generated Raman sketch for ${escapeHtml(mineral.name)}">
    <defs>
      <linearGradient id="ramanGlow-${escapeHtml(mineral.id)}" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="var(--gem-a)"></stop>
        <stop offset=".45" stop-color="var(--gem-b)"></stop>
        <stop offset="1" stop-color="var(--gem-c)"></stop>
      </linearGradient>
    </defs>
    <rect x="3" y="7" width="94" height="82" rx="5"></rect>
    <path class="raman-baseline" d="M8 82 H92"></path>
    <path class="raman-fieldline" style="stroke:url(#ramanGlow-${escapeHtml(mineral.id)})" d="M8 82 C22 78 28 80 38 75 S56 76 68 68 S80 70 92 60"></path>
    ${peakLines}
    <g class="raman-axis-labels">${ticks.map((tick, index) => `<text x="${8 + index * 42}" y="94">${tick}</text>`).join("")}<text x="50" y="99">cm-1</text></g>
  </svg>`;
}

function renderSpectroscopyCabinet(mineral) {
  if(window.SVO_SPECTRA)return window.SVO_SPECTRA.card(mineral.id);
  const entry = spectroscopyCabinetForMineral(mineral);
  if (!entry) {
    return `<section class="spectroscopy-cabinet is-pending">
      <div>
        <p class="eyebrow">LAPIDIS Spectroscopy Cabinet / Pilot Pending</p>
        <h3>${escapeHtml(mineral.name)} spectroscopy is not yet in the V1 pilot.</h3>
        <p>This mineral is queued for future Raman source extraction. The atlas will add compact peak data before any external spectrum or microscope image import.</p>
      </div>
      <span class="evidence-pill">source_to_verify</span>
    </section>`;
  }
  const strongest = entry.peaks.reduce((best, peak) => peak[1] > best[1] ? peak : best, entry.peaks[0]);
  const source = entry.source;
  return `<section class="spectroscopy-cabinet">
    <div class="spectroscopy-reading">
      <p class="eyebrow">LAPIDIS Spectroscopy Cabinet / ${escapeHtml(entry.method)} Pilot</p>
      <h3>${escapeHtml(mineral.name)} Generated Raman Sketch</h3>
      <p>${escapeHtml(entry.note)}</p>
      <div class="tag-row">
        <span class="tag">strongest pilot peak: ${escapeHtml(String(strongest[0]))} cm-1</span>
        <span class="tag">${entry.peaks.length} compact peaks</span>
        <span class="tag">${escapeHtml(source.evidenceLayer)}</span>
      </div>
      <p class="spectroscopy-boundary"><strong>Boundary:</strong> ${escapeHtml(source.note)}</p>
      <p class="spectroscopy-source"><strong>Source candidate:</strong> <a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.name)}</a></p>
    </div>
    <div class="spectroscopy-plot-shell" style="${mineralPaletteVars(mineral)}${mineralTexture(mineral)}">
      ${renderRamanPlot(entry, mineral)}
    </div>
  </section>`;
}
function applyMineralImmersion(mineral) {
  const root = document.documentElement;
  setMineralPaletteVars(root, mineral);
  root.dataset.mineralImmersion = state.mineralImmersionMode;
  root.dataset.immersiveMineral = mineral.id;
}

function renderLapidisDetail() {
  const mineral = lapidisMineralById(state.selectedLapidisMineral) || atlas.lapidis.minerals[0];
  const blocks = visibleBlocks(mineral.evidenceBlocks);
  const detail = $("#lapidis-detail");
  const descriptionParagraphs = mineralDescriptionParagraphs(mineral, state.mineralDescriptionDepth);
  setMineralPaletteVars(detail, mineral);
  detail.dataset.mineralImmersion = state.mineralImmersionMode;
  if (state.view !== "periodic") applyMineralImmersion(mineral);
  detail.innerHTML = `
    ${renderGemSparkField()}
    <div class="mineral-hero">
      <button class="mineral-visual mineral-immersion-control" type="button" data-mineral-immersion style="${mineralTexture(mineral)}" title="Cycle mineral color immersion: tile, card, whole page" aria-label="Cycle ${escapeHtml(mineral.name)} color immersion; current mode ${state.mineralImmersionMode}"><span>${state.mineralImmersionMode === "tile" ? "Tile" : state.mineralImmersionMode === "card" ? "Card" : "Whole Page"}</span></button>
      <div>
        <p class="eyebrow">${escapeHtml(atlas.lapidis.name)} / ${escapeHtml(mineral.classGroup)} / ${escapeHtml(mineral.correspondences.element)}</p>
        <h2>${escapeHtml(mineral.name)}</h2>
        <span class="evidence-pill">LAPIDIS Field Portrait</span>
        ${window.SVO_PHENOMENAL?.tag(mineral.id)||""}
        <div class="mineral-depth-control segmented-control" aria-label="Mineral description depth">
          <button type="button" data-mineral-depth="portrait" class="${state.mineralDescriptionDepth === "portrait" ? "is-active" : ""}">Field Portrait</button>
          <button type="button" data-mineral-depth="deep" class="${state.mineralDescriptionDepth === "deep" ? "is-active" : ""}">Deep Study</button>
          <button type="button" data-mineral-depth="immersive" class="${state.mineralDescriptionDepth === "immersive" ? "is-active" : ""}">Immersive</button>
        </div>
        <div class="lapidis-portrait depth-${state.mineralDescriptionDepth}">${descriptionParagraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>
        <div class="tag-row">
          ${mineral.aliases.map((alias) => `<span class="tag">${escapeHtml(alias)}</span>`).join("")}
        </div>
      </div>
    </div>
    ${renderSpectroscopyCabinet(mineral)}
    ${renderMineralFormulaBridge(mineral)}
    <div class="sc-controls"><button data-open-mineral-structure="${mineral.id}">Open ${escapeHtml(mineral.name)} atomic / host structure</button></div>
    ${window.SVO_CHROMOPHORES?.card(mineral.id,true)||""}
    <div class="property-grid lapidis-property-grid">
      ${fact("Chemistry", mineral.chemistry)}
      ${fact("Crystal system", mineral.crystalSystem)}
      ${fact("Class", mineral.classGroup)}
      ${fact("Mohs", mineral.hardness)}
      ${fact("Luster", mineral.luster)}
      ${fact("Streak", mineral.streak)}
      ${fact("Cleavage", mineral.cleavage)}
      ${fact("Habit", mineral.habit)}
      ${fact("Type locality", mineral.typeLocality)}
      ${fact("Localities", mineral.localities.join(", "))}
      ${fact("Safety", mineral.safety)}
      ${fact("Care", mineral.care)}
    </div>
    ${blocks.map((block) => evidence(block.layer, block.text)).join("") || "<p>No visible evidence layers selected for this LAPIDIS entry.</p>"}
    <section class="expedition-hook">
      <span class="evidence-pill">Future expedition hook</span>
      <p><strong>Status:</strong> ${escapeHtml(mineral.expeditionHooks.status)}. <strong>Shadow Facet:</strong> ${escapeHtml(mineral.expeditionHooks.shadowFacet || "Locked for later design")}.</p>
      <p><strong>Specimen path:</strong> ${mineral.expeditionHooks.specimenStages.map(escapeHtml).join(" -> ")}</p>
    </section>
  `;
  window.SVO_RAINBOW?.decorateView(state.view);
  window.SVO_BODY3D?.sync();
  if(state.view === "firstbreath") window.SVO_BODY_LINKS?.arrival();
}

function renderCrystalSuit() {
  $("#crystal-suit-preview").innerHTML = atlas.lapidis.crystalSuit.sockets.map((socket) => {
    const mineral = lapidisMineralById(socket.mineralId) || { name: socket.mineralId, colors: ["#777", "#aaa", "#333"] };
    return `
      <article class="suit-socket">
        <span class="swatch" style="${mineralTexture(mineral)}"></span>
        <div>
          <strong>${escapeHtml(socket.placement)}</strong>
          <small>${escapeHtml(mineral.name)} / ${escapeHtml(socket.ability)}</small>
          <span class="tag">${socket.locked ? "Locked" : "Unlocked"}</span>
        </div>
      </article>`;
  }).join("");
}

function renderExpeditions() {
  $("#expedition-preview").innerHTML = atlas.lapidis.expeditions.map((mineral) => `
    <article class="expedition-card">
      <div class="swatch" style="${mineralTexture(mineral)}" aria-hidden="true"></div>
      <div>
        <p class="eyebrow">${escapeHtml(mineral.typeLocality)}</p>
        <h3>${escapeHtml(mineral.name)} Expedition</h3>
        <p>${escapeHtml(mineral.expeditionHooks.trialTheme)}</p>
        <div class="tag-row">
          <span class="tag">${escapeHtml(mineral.expeditionHooks.shadowFacet)}</span>
          ${mineral.expeditionHooks.guides.map((guide) => `<span class="tag">${escapeHtml(guide)}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

function arizonaMinerals() {
  return atlas.lapidis.minerals.filter((mineral) =>
    [...mineral.localities, mineral.typeLocality].some((locality) => normalizeSearch(locality).includes("arizona"))
  );
}

function arizonaLocality(mineral) {
  return mineral.localities.filter((locality) => normalizeSearch(locality).includes("arizona")).join(", ") || mineral.typeLocality;
}

function saveArizonaPilot() {
  writeStoredJson("heartstone-arizona-twelve", [...state.arizonaPilotIds]);
}

function renderArizonaPilot(arizona) {
  const protocol = window.ARIZONA_12_PROTOCOL;
  const validIds = new Set(arizona.map((mineral) => mineral.id));
  const cleanedIds = [...state.arizonaPilotIds].filter((id) => validIds.has(id)).slice(0, 12);
  if (cleanedIds.length !== state.arizonaPilotIds.size) {
    state.arizonaPilotIds = new Set(cleanedIds);
    saveArizonaPilot();
  }

  const selected = cleanedIds.map(lapidisMineralById).filter(Boolean);
  const activatedCells = selected.length * (protocol?.gates.length || 12);
  $("#arizona-pilot-status").innerHTML = `<span>${selected.length} of 12 chosen</span><small>${activatedCells} of 144 research cells activated</small>${state.arizonaPilotMessage ? `<em>${escapeHtml(state.arizonaPilotMessage)}</em>` : ""}`;

  $("#arizona-pilot-slots").innerHTML = Array.from({ length: 12 }, (_unused, index) => {
    const mineral = selected[index];
    if (!mineral) {
      return `<div class="arizona-pilot-slot is-open"><span>${String(index + 1).padStart(2, "0")}</span><strong>Open place</strong><small>Awaiting felt-resonance</small></div>`;
    }
    return `<article class="arizona-pilot-slot is-filled" style="${mineralPaletteVars(mineral)}">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <button type="button" class="arizona-slot-open" data-arizona-mineral="${mineral.id}" title="Open ${escapeHtml(mineral.name)} in LAPIDIS">
        <i class="swatch" style="${mineralTexture(mineral)}" aria-hidden="true"></i>
        <strong>${escapeHtml(mineral.name)}</strong>
        <small>${escapeHtml(arizonaLocality(mineral))}</small>
      </button>
      <button type="button" class="arizona-slot-remove" data-arizona-pilot-remove="${mineral.id}" title="Remove ${escapeHtml(mineral.name)} from the Arizona Twelve" aria-label="Remove ${escapeHtml(mineral.name)} from the Arizona Twelve">&times;</button>
    </article>`;
  }).join("");

  $("#arizona-pilot-gates").innerHTML = (protocol?.gates || []).map((gate) => `
    <article style="--gate-hue:${(gate.number - 1) * 30}deg">
      <span>${String(gate.number).padStart(2, "0")}</span>
      <div><strong>${escapeHtml(gate.name)}</strong><p>${escapeHtml(gate.question)}</p><small>${escapeHtml(atlas.evidenceLabels[gate.layer] || gate.layer)}</small></div>
    </article>`).join("");
}

function renderLapidisSubpages() {
  $$('[data-lapidis-view]').forEach((button) => button.classList.toggle("is-active", button.dataset.lapidisView === state.lapidisView));
  $$('[data-top-globe]').forEach((button) => button.classList.toggle("is-active", state.view === "lapidis" && state.lapidisView === "globe"));
  $$('[data-lapidis-panel]').forEach((panel) => { panel.hidden = panel.dataset.lapidisPanel !== state.lapidisView; });
  window.requestAnimationFrame(() => window.LAPIDIS_GLOBE?.setActive(state.lapidisView === "globe"));

  if (!["arizona","batches"].includes(state.lapidisView)) return;
  if(state.lapidisView === "arizona") {
  const arizona = arizonaMinerals();
  const classes = [...new Set(arizona.map((mineral) => mineral.classGroup))];
  $("#arizona-stats").innerHTML = `
    <div><strong>${arizona.length}</strong><span>Arizona-connected entries</span></div>
    <div><strong>${classes.length}</strong><span>mineral classes</span></div>
    <div><strong>${atlas.lapidis.mineralBatches.length}</strong><span>represented cohorts</span></div>`;
  renderArizonaPilot(arizona);
  $("#arizona-mineral-grid").innerHTML = arizona.map((mineral) => `
    <article class="arizona-mineral-card ${state.arizonaPilotIds.has(mineral.id) ? "is-pilot" : ""}" style="${mineralPaletteVars(mineral)}">
      <button type="button" class="arizona-mineral-open" data-arizona-mineral="${mineral.id}">
        <span class="swatch" style="${mineralTexture(mineral)}"></span>
        <span><small>${escapeHtml(mineral.classGroup)} / ${escapeHtml(mineral.crystalSystem)}</small><strong>${escapeHtml(mineral.name)}</strong><b>${escapeHtml(arizonaLocality(mineral))}</b></span>
      </button>
      <button type="button" class="arizona-pilot-toggle" data-arizona-pilot="${mineral.id}" aria-pressed="${state.arizonaPilotIds.has(mineral.id)}" title="${state.arizonaPilotIds.has(mineral.id) ? "Remove from" : "Choose for"} the Arizona Twelve">${state.arizonaPilotIds.has(mineral.id) ? "Chosen" : "Choose"}</button>
    </article>`).join("");

  }
  if(state.lapidisView !== "batches") return;
  $("#mineral-batch-ledger").innerHTML = atlas.lapidis.mineralBatches.map((batch) => {
    const minerals = batch.minerals.map(lapidisMineralById).filter(Boolean);
    return `<article class="mineral-batch" style="--batch-accent:${minerals[0]?.colors[0] || "#8d45ff"}">
      <div class="mineral-batch-heading"><span>Batch ${String(batch.number).padStart(2, "0")} / ${minerals.length} minerals</span><h3>${escapeHtml(batch.name)}</h3><p>${escapeHtml(batch.theme)}</p></div>
      <div class="batch-method"><strong>Selection methodology</strong><p>${escapeHtml(batch.method)}</p></div>
      <div class="batch-mineral-list">${minerals.map((mineral) => `<button type="button" data-batch-mineral="${mineral.id}" style="--chip:${mineral.colors[0]}">${escapeHtml(mineral.name)}</button>`).join("")}</div>
    </article>`;
  }).join("");
}

function renderLapidis() {
  const countCopy = $("#lapidis-mineral-count-copy");
  if (countCopy) countCopy.textContent = `${atlas.lapidis.minerals.length}-entry`;
  renderLapidisProfile();
  renderActiveLapidisReader();
}

function reflexPointsForDomain() {
  return atlas.reflexologyAtlas.points.filter((point) => point.domain === state.reflexDomain);
}

function reflexMapPositions(point) {
  const positions = [{ x: point.x, y: point.y }];
  if (point.side === "Both" && point.x !== 200) positions.push({ x: 400 - point.x, y: point.y });
  return positions;
}

function reflexBaseFigure(domain) {
  if (domain === "feet") {
    return `<g class="reflex-base feet-base" data-anatomy="feet">
      <path d="M103 82 C78 101 72 145 76 196 C80 248 66 315 68 374 C69 432 84 478 112 487 C141 496 158 468 157 426 L155 167 C155 116 137 82 103 82 Z"></path>
      <path d="M297 82 C322 101 328 145 324 196 C320 248 334 315 332 374 C331 432 316 478 288 487 C259 496 242 468 243 426 L245 167 C245 116 263 82 297 82 Z"></path>
      <g class="reflex-toes left" data-anatomy="toes"><ellipse data-toe="1" cx="139" cy="64" rx="16" ry="20"></ellipse><ellipse data-toe="2" cx="119" cy="54" rx="12" ry="17"></ellipse><ellipse data-toe="3" cx="102" cy="56" rx="10" ry="15"></ellipse><ellipse data-toe="4" cx="88" cy="63" rx="9" ry="13"></ellipse><ellipse data-toe="5" cx="77" cy="75" rx="8" ry="11"></ellipse></g>
      <g class="reflex-toes right" data-anatomy="toes"><ellipse data-toe="1" cx="261" cy="64" rx="16" ry="20"></ellipse><ellipse data-toe="2" cx="281" cy="54" rx="12" ry="17"></ellipse><ellipse data-toe="3" cx="298" cy="56" rx="10" ry="15"></ellipse><ellipse data-toe="4" cx="312" cy="63" rx="9" ry="13"></ellipse><ellipse data-toe="5" cx="323" cy="75" rx="8" ry="11"></ellipse></g>
      <path class="reflex-landmark" d="M77 190 L155 190 M245 190 L323 190 M69 350 L156 350 M244 350 L331 350 M151 104 C140 189 145 292 151 422 M249 104 C260 189 255 292 249 422"></path>
    </g>`;
  }
  if (domain === "hands") {
    return `<g class="reflex-base hand-base" data-anatomy="hands">
      <path class="reflex-palm" d="M84 174 C76 205 73 259 80 302 C87 341 105 366 132 372 C160 363 181 332 188 290 L190 181 C167 158 105 156 84 174 Z"></path>
      <path class="reflex-finger" data-digit="little" d="M83 180 L72 92 C70 70 89 64 96 83 L108 165 Z"></path><path class="reflex-finger" data-digit="ring" d="M107 165 L105 58 C105 34 128 31 132 55 L138 161 Z"></path><path class="reflex-finger" data-digit="middle" d="M137 161 L143 43 C145 19 169 22 170 47 L168 164 Z"></path><path class="reflex-finger" data-digit="index" d="M167 166 L180 66 C183 43 204 48 202 72 L193 181 Z"></path><path class="reflex-finger reflex-thumb" data-digit="thumb" d="M87 214 L53 181 C36 164 22 183 38 201 L78 253 Z"></path>
      <path class="reflex-palm" d="M316 174 C324 205 327 259 320 302 C313 341 295 366 268 372 C240 363 219 332 212 290 L210 181 C233 158 295 156 316 174 Z"></path>
      <path class="reflex-finger" data-digit="little" d="M317 180 L328 92 C330 70 311 64 304 83 L292 165 Z"></path><path class="reflex-finger" data-digit="ring" d="M293 165 L295 58 C295 34 272 31 268 55 L262 161 Z"></path><path class="reflex-finger" data-digit="middle" d="M263 161 L257 43 C255 19 231 22 230 47 L232 164 Z"></path><path class="reflex-finger" data-digit="index" d="M233 166 L220 66 C217 43 196 48 198 72 L207 181 Z"></path><path class="reflex-finger reflex-thumb" data-digit="thumb" d="M313 214 L347 181 C364 164 378 183 362 201 L322 253 Z"></path>
      <path class="reflex-landmark" d="M89 190 C112 177 159 177 187 190 M313 190 C288 177 241 177 213 190 M132 178 L132 350 M268 178 L268 350"></path>
    </g>`;
  }
  if (domain === "ears") {
    return `<g class="reflex-base ear-base" data-anatomy="ears">
      <path class="ear-helix" d="M118 35 C69 36 55 96 65 171 C73 231 59 313 90 369 C108 402 151 385 162 344 C171 312 149 291 140 276 C127 254 143 228 158 201 C178 162 173 91 154 57 C145 42 133 34 118 35 Z"></path>
      <path class="ear-helix" d="M282 35 C331 36 345 96 335 171 C327 231 341 313 310 369 C292 402 249 385 238 344 C229 312 251 291 260 276 C273 254 257 228 242 201 C222 162 227 91 246 57 C255 42 267 34 282 35 Z"></path>
      <path class="ear-antihelix reflex-landmark" d="M111 87 C146 108 146 161 121 198 C94 237 95 287 126 316 M289 87 C254 108 254 161 279 198 C306 237 305 287 274 316"></path>
      <ellipse class="ear-concha" cx="128" cy="245" rx="31" ry="50"></ellipse><ellipse class="ear-concha" cx="272" cy="245" rx="31" ry="50"></ellipse>
      <path class="ear-tragus" d="M94 256 C108 246 119 253 121 270 C111 284 99 281 92 272 Z M306 256 C292 246 281 253 279 270 C289 284 301 281 308 272 Z"></path>
      <path class="ear-lobe reflex-landmark" d="M100 331 C105 369 136 376 149 341 M300 331 C295 369 264 376 251 341"></path>
    </g>`;
  }
  if (domain === "face") {
    return `<g class="reflex-base face-base" data-anatomy="face"><ellipse class="face-outline" cx="200" cy="214" rx="116" ry="166"></ellipse><ellipse class="face-ear" cx="80" cy="213" rx="15" ry="38"></ellipse><ellipse class="face-ear" cx="320" cy="213" rx="15" ry="38"></ellipse><ellipse class="face-eye" cx="161" cy="167" rx="20" ry="9"></ellipse><ellipse class="face-eye" cx="239" cy="167" rx="20" ry="9"></ellipse><path class="reflex-landmark" d="M139 143 C159 132 180 136 193 146 M261 143 C241 132 220 136 207 146 M200 92 L200 330 M200 164 L188 231 Q200 239 212 231 M164 270 Q200 288 236 270"></path><circle class="face-landmark" cx="200" cy="118" r="5"></circle></g>`;
  }
  return `<g class="reflex-base source-base" data-anatomy="yuan-source-body">
    <circle class="source-head" cx="200" cy="54" r="27"></circle>
    <path class="source-torso" d="M178 82 C151 91 146 118 149 157 L156 254 C160 278 176 291 200 291 C224 291 240 278 244 254 L251 157 C254 118 249 91 222 82 Z"></path>
    <path class="source-limb" d="M158 107 C137 151 121 220 101 292 M242 107 C263 151 279 220 299 292 M180 286 C165 332 151 381 132 431 M220 286 C235 332 249 381 268 431"></path>
    ${bodyHandMarkup(101, 298, false)}${bodyHandMarkup(299, 298, true)}
    <path class="source-foot" d="M119 416 C112 431 103 440 94 445 C94 454 105 458 119 454 L148 442 C154 437 149 426 140 417 Z"></path><path class="source-foot" d="M281 416 C288 431 297 440 306 445 C306 454 295 458 281 454 L252 442 C246 437 251 426 260 417 Z"></path>
    <path class="reflex-landmark" d="M200 82 L200 289 M89 332 L119 332 M281 332 L311 332 M105 417 L150 417 M250 417 L295 417"></path>
  </g>`;
}

function reflexPathwayMarkup(points, domain) {
  if (state.reflexPathMode === "none") return "";
  const positions = points.flatMap((point) => reflexMapPositions(point).map((position) => ({ ...position, id: point.id })));
  const groups = [positions.filter((position) => position.x <= 200), positions.filter((position) => position.x >= 200)];
  return groups.map((group, index) => {
    const ordered = group.sort((first, second) => first.y - second.y || first.x - second.x);
    if (ordered.length < 2) return "";
    const d = ordered.map((position, pointIndex) => `${pointIndex ? "L" : "M"}${position.x} ${position.y}`).join(" ");
    return `<path class="reflex-study-path ${state.reflexPathMode}" d="${d}" style="--path:${domain.color};--path-index:${index}"></path>`;
  }).join("");
}

function reflexStudyNotes(point, domain) {
  const mapLanguage = domain.id === "source" || domain.id === "face"
    ? "Traditional channel-point study layer. The visible route is a schematic study sequence, not a complete anatomical meridian trajectory."
    : "Reflexology correspondence layer. The visible route organizes study points and does not claim a biomedical nerve or organ pathway.";
  return [
    ["Map Family", `${domain.name} / ${domain.subtitle}`],
    ["Correspondence", point.corresponds],
    ["Landmark Literacy", `Locate by the written landmark first: ${point.location}. Compare the map visually only after the landmark language is understood.`],
    ["Pathway Boundary", mapLanguage],
    ["Practice Notebook", `For personal study, record side, pressure quality, sensitivity, texture, temperature, and the client's own words without converting one observation into a diagnosis.`],
    ["Evidence Layer", atlas.evidenceLabels[point.layer] || point.layer]
  ];
}

function renderReflexologyAtlas() {
  const domains = atlas.reflexologyAtlas.domains;
  const points = reflexPointsForDomain();
  if (!points.some((point) => point.id === state.selectedReflexPoint) && points[0]) state.selectedReflexPoint = points[0].id;
  const selected = points.find((point) => point.id === state.selectedReflexPoint) || points[0];
  const domain = domains.find((item) => item.id === state.reflexDomain) || domains[0];

  $("#reflex-domain-controls").innerHTML = domains.map((item) => `<button type="button" data-reflex-domain="${item.id}" class="${state.reflexDomain === item.id ? "is-active" : ""}" style="--reflex-accent:${item.color}">${escapeHtml(item.name)}</button>`).join("");
  $$('[data-reflex-display]').forEach((button) => button.classList.toggle("is-active", button.dataset.reflexDisplay === state.reflexDisplay));
  $$('[data-reflex-path]').forEach((button) => button.classList.toggle("is-active", button.dataset.reflexPath === state.reflexPathMode));
  $("#reflexology-workspace").dataset.display = state.reflexDisplay;

  const markers = points.flatMap((point) => reflexMapPositions(point).map((position) => `<g class="reflex-map-point ${selected?.id === point.id ? "is-selected" : ""}" data-reflex-point="${point.id}" transform="translate(${position.x} ${position.y})" style="--point:${domain.color}" tabindex="0" role="button"><circle r="${selected?.id === point.id ? 9 : 6}"></circle><text x="11" y="4">${escapeHtml(point.name)}</text></g>`)).join("");
  $("#reflex-map").innerHTML = `<svg class="reflex-map-svg" viewBox="0 0 400 520" role="img" aria-label="${escapeHtml(domain.name)} correspondence map"><defs><linearGradient id="reflex-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf4" stop-opacity=".3"></stop><stop offset=".5" stop-color="${domain.color}" stop-opacity=".16"></stop><stop offset="1" stop-color="#8d45ff" stop-opacity=".24"></stop></linearGradient></defs>${reflexBaseFigure(state.reflexDomain)}<g class="reflex-path-layer">${reflexPathwayMarkup(points, domain)}</g><g class="reflex-point-layer">${markers}</g></svg>`;
  $("#reflex-point-list").innerHTML = points.map((point, index) => `<button type="button" data-reflex-point="${point.id}" class="reflex-index-point ${selected?.id === point.id ? "is-selected" : ""}" style="--point:${domain.color}"><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(point.name)}</strong><small>${escapeHtml(point.location)}</small></button>`).join("");
  $("#reflex-detail").style.setProperty("--reflex-accent", domain.color);
  const extendedProfile = selected?.extendedProfile || {};
  const extendedLabels = {
    orientation: "Field Orientation",
    landmark: "Landmark Method",
    comparison: "Comparison Practice",
    sessionStudy: "Session Notebook",
    integration: "HeartStone Integration",
    evidenceBoundary: "Evidence Boundary",
    prompt: "Personal Reflection"
  };
  $("#reflex-detail").innerHTML = selected ? `<p class="eyebrow">${escapeHtml(domain.subtitle)}</p><h2>${escapeHtml(selected.name)}</h2><p>${escapeHtml(selected.corresponds)}</p><div class="reflex-profile-depth segmented-control" aria-label="Reflexology profile depth"><button type="button" data-reflex-depth="core" class="${state.reflexProfileDepth === "core" ? "is-active" : ""}">Core Map</button><button type="button" data-reflex-depth="extended" class="${state.reflexProfileDepth === "extended" ? "is-active" : ""}">Extended Profile</button></div><div class="reflex-study-grid">${reflexStudyNotes(selected, domain).map(([label, text]) => `<section><strong>${escapeHtml(label)}</strong><p>${escapeHtml(text)}</p></section>`).join("")}${state.reflexProfileDepth === "extended" ? Object.entries(extendedProfile).map(([key, text]) => `<section class="reflex-extended-section"><strong>${escapeHtml(extendedLabels[key] || key)}</strong><p>${escapeHtml(text)}</p></section>`).join("") : ""}</div><span class="evidence-pill">Educational / non-diagnostic</span><button type="button" class="secondary-action body-lens-action" data-show-reflex-on-body="${selected.domain}">Show ${escapeHtml(domain.name)} layer on Body</button>` : "";
  $("#reflexology-stats").innerHTML = `<strong>${points.length}</strong><span>${escapeHtml(domain.name)} points</span><strong>${atlas.reflexologyAtlas.points.length}</strong><span>seed point records</span>`;
  $("#reflex-concepts").innerHTML = atlas.reflexologyAtlas.concepts.map((concept) => `<article><strong>${escapeHtml(concept.name)}</strong><p>${escapeHtml(concept.text)}</p></article>`).join("");
}

function oilStatusLabel(value) {
  return String(value || "source_to_verify")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function oilArrayLabel(values, fallback = "Correspondence pending") {
  return Array.isArray(values) && values.length ? values.join(" / ") : fallback;
}

function renderOilSourceBlock(profile) {
  const sources = Array.isArray(profile.sources) ? profile.sources : [];
  if (!sources.length) {
    return `<section class="oil-source-panel"><h3>Source / Safety Registry</h3><p>This oil profile remains source_to_verify until a source record is attached.</p></section>`;
  }
  return `<section class="oil-source-panel">
    <h3>Source / Safety Registry</h3>
    <p>These references support boundary literacy for the oil room. They do not turn this profile into medical, topical, ingestion, or acupoint-treatment guidance.</p>
    <div class="oil-source-list">${sources.map((source) => `
      <article>
        <strong>${escapeHtml(source.sourceName)}</strong>
        <span>${escapeHtml(oilStatusLabel(source.evidenceStatus))} / ${escapeHtml(oilStatusLabel(source.sourceType))}</span>
        <a href="${escapeHtml(source.sourceUrl)}" target="_blank" rel="noreferrer">Reference</a>
        <p>${escapeHtml(source.note || "Source note pending.")}</p>
      </article>`).join("")}</div>
  </section>`;
}

function renderHolyOilRoom() {
  if (window.SVO_OIL_STUDY) return window.SVO_OIL_STUDY.render({legacySelected:state.selectedOilProfile});
  const room = atlas.holyOilRoom;
  $("#holy-oil-subtitle").textContent = room.subtitle;
  $("#oil-element-mists").innerHTML = room.elementMists.map((mist) => `<section class="oil-mist-band" style="--mist:${mist.color}"><div class="oil-mist-heading"><span class="oil-drop" aria-hidden="true"></span><div><p class="eyebrow">${escapeHtml(mist.element)} Anointing Mist</p><h3>${escapeHtml(mist.meridians.join(" / "))}</h3></div></div><div class="oil-drop-list">${mist.oils.map((oil) => {
    const profile = room.profiles?.find((item) => item.name === oil);
    return `<button type="button" data-oil-profile="${escapeHtml(profile?.id || oil)}"><i></i>${escapeHtml(oil)}</button>`;
  }).join("")}</div><p>${escapeHtml(mist.reflection)}</p></section>`).join("");
  const query = normalizeSearch(state.oilProfileQuery);
  const profiles = (room.profiles || []).filter((profile) => !query || normalizeSearch(JSON.stringify(profile)).includes(query));
  if (!profiles.some((profile) => profile.id === state.selectedOilProfile) && profiles[0]) state.selectedOilProfile = profiles[0].id;
  const selected = (room.profiles || []).find((profile) => profile.id === state.selectedOilProfile) || profiles[0];
  $("#oil-encyclopedia-search").value = state.oilProfileQuery;
  $("#oil-encyclopedia-meta").textContent = `${profiles.length} of ${(room.profiles || []).length} oil profiles visible`;
  $("#oil-encyclopedia-list").innerHTML = profiles.map((profile) => {
    const mist = room.elementMists.find((item) => item.element === profile.elements[0]);
    return `<button type="button" data-oil-profile="${profile.id}" class="${profile.id === state.selectedOilProfile ? "is-selected" : ""}" style="--oil:${mist?.color || "#ffc928"}"><i></i><span><strong>${escapeHtml(profile.name)}</strong><small>${escapeHtml(profile.botanicalName)} / ${escapeHtml(profile.plantPart)}</small><b>${escapeHtml(oilStatusLabel(profile.safetyStatus))}</b></span></button>`;
  }).join("");
  if (selected) {
    const mist = room.elementMists.find((item) => item.element === selected.elements[0]);
    const detail = $("#oil-encyclopedia-detail");
    detail.style.setProperty("--oil", mist?.color || "#ffc928");
    detail.innerHTML = `<div class="oil-profile-heading"><span class="oil-drop" aria-hidden="true"></span><div><p class="eyebrow">${escapeHtml(selected.elements.join(" / "))} Anointing Mist</p><h2>${escapeHtml(selected.name)}</h2><em>${escapeHtml(selected.botanicalName)}</em><div class="oil-chip-row"><span>${escapeHtml(oilStatusLabel(selected.safetyStatus))}</span><span>${escapeHtml(oilStatusLabel(selected.ingestionBoundary))}</span><span>${escapeHtml(oilStatusLabel(selected.topicalBoundary))}</span></div></div></div><div class="oil-profile-grid">${fact("Plant part", selected.plantPart)}${fact("Extraction", selected.extractionMethod || "source_to_verify")}${fact("Aroma field", selected.aroma)}${fact("Key chemistry seed", selected.chemistry)}${fact("Meridian bridge", selected.meridians.join(" / "))}${fact("Yin/Yang quality", oilStatusLabel(selected.yinYangQuality))}${fact("Chakra layer", oilStatusLabel(selected.chakraLayer))}</div><section class="oil-safety-panel"><h3>Safety / Boundary</h3><p>${escapeHtml(selected.safetySummary || selected.safety)}</p><div class="oil-profile-grid">${fact("Topical boundary", oilStatusLabel(selected.topicalBoundary))}${fact("Ingestion boundary", oilStatusLabel(selected.ingestionBoundary))}${fact("Phototoxicity", selected.phototoxicityCaution)}${fact("Skin sensitivity", selected.skinSensitivityCaution)}${fact("Pregnancy / children / pets", selected.pregnancyChildrenPetsCaution)}${fact("Medical boundary", selected.medicalBoundaryNote)}</div></section><section class="oil-correspondence-panel"><h3>Correspondence Layer</h3><div class="oil-profile-grid">${fact("Primary chakras", oilArrayLabel(selected.primaryChakras))}${fact("Secondary chakras", oilArrayLabel(selected.secondaryChakras))}${fact("Tertiary chakras", oilArrayLabel(selected.tertiaryChakras))}${fact("Use layer", oilArrayLabel(selected.currentUseLayer))}</div><p>Chakra and yin/yang entries are reflective aroma-correspondence fields, not treatment claims.</p></section>${evidence("scientific_evidence", `Chemistry seed: ${selected.chemistry}. Exact composition varies with species, chemotype, origin, harvest, extraction, storage, and analysis.`)}${evidence("bodywork_reflexology", selected.aromaticBodyworkStudy || selected.massageStudy)}${evidence("source_to_verify", selected.safetySummary || selected.safety)}${evidence("speculative_bridge", selected.mineralBridge)}${evidence("personal_reflection", selected.reflection)}${renderOilSourceBlock(selected)}`;
  }
}

function evidence(layer, text) {
  const visible = state.layers.has(layer);
  return `
    <section class="evidence-block" data-evidence="${escapeHtml(layer)}" ${visible ? "" : "hidden"}>
      <span class="evidence-pill">${escapeHtml(atlas.evidenceLabels[layer] || layer)}</span>
      <p>${escapeHtml(text)}</p>
    </section>`;
}

let masterIndexEntryCache = null;
const masterIndexSearchCache = new WeakMap();
function masterIndexSearchText(entry) {let text=masterIndexSearchCache.get(entry);if(text===undefined){text=normalizeSearch(JSON.stringify(entry));masterIndexSearchCache.set(entry,text);}return text;}
function masterIndexEntries() {
  if(masterIndexEntryCache)return masterIndexEntryCache;
  const generated = [
    ...(window.SVO_CLASSROOM_EXPANSION?.indexEntries() || []),
    ...(window.SVO_RAINBOW?.indexEntries() || []),
    ...(window.SVO_BODY_LINKS?.indexEntries() || []),
    ...(window.SVO_SOMATIC_STUDY?.indexEntries() || []),
    ...(window.SVO_REFLEX_STUDY?.indexEntries() || []),
    ...(window.SVO_LIVING?.indexEntries() || []),
    ...(window.SVO_DESTINATIONS?.indexEntries() || []),
    ...(window.SVO_FIELD_LENS?.indexEntries() || []),
    ...(window.SVO_REALM_CONNECTIONS?.indexEntries() || []),
    ...atlas.elements.map((element) => ({
      term: element.name,
      category: "5-Elements",
      aliases: [element.yinOrgan, element.yangOrgan, element.season, element.spirit],
      definition: `${element.name} connects ${element.season}, ${element.direction}, ${element.yinOrgan}, ${element.yangOrgan}, ${element.spirit}, and the movement from ${element.emotionImbalanced} toward ${element.emotionBalanced}.`
    })),
    ...atlas.meridians.map((meridian) => ({
      term: meridian.name,
      category: "Meridian",
      aliases: [meridian.pair, meridian.element, meridian.time],
      definition: `${meridian.name} is mapped to ${meridian.time}, the ${meridian.element} phase, ${meridian.emotion}, and the reflexology study zone: ${meridian.zone}.`
    })),
    ...atlas.reflexologyAtlas.points.map((point) => ({
      term: point.name,
      category: point.domain === "source" ? "Yuan-Source Point" : "Reflexology & Point Atlas",
      aliases: [point.location, point.domain, point.side],
      definition: `${point.corresponds}. Location: ${point.location}. Presented as ${atlas.evidenceLabels[point.layer] || point.layer}.`
    })),
    ...atlas.holyOilRoom.elementMists.flatMap((mist) => mist.oils.map((oil) => ({
      term: oil,
      category: "Holy Oil Room",
      aliases: [mist.element, "Essential oil", "Anointing Mist"],
      definition: `${oil} is seeded in the ${mist.element} Anointing Mist for future chemistry, massage, safety, mineral, body, and spiritual correspondence expansion.`
    }))),
    ...atlas.heartField144.categories.map((category) => ({
      term: category.name,
      category: "144 Heart-Field Category",
      aliases: [category.matrixLabel, category.meridian, category.ray, category.trinity, ...category.domains],
      definition: category.fieldPortrait,
      studyTarget: {view:"heartfield",categoryAnchor:category.id}
    })),
    ...atlas.heartField144.sections.map(section => ({term:`${section.type==='self'?'Self-portrait':'Pulse'} ${section.type==='self'?'SP-':''}${String(section.number).padStart(2,'0')} · ${section.pairLabel}`,category:"144 Heart-Field",aliases:[section.id,section.title,section.pairLabel],definition:section.fieldPortrait,studyTarget:{view:"heartfield",pulseAnchor:section.id}})),
    ...atlas.lapidis.minerals.map((mineral) => ({
      term: mineral.name,
      category: "LAPIDIS Mineral",
      aliases: [...mineral.aliases, mineral.classGroup, mineral.crystalSystem],
      definition: `${mineral.classGroup}; ${mineral.chemistry}; ${mineral.crystalSystem}; Mohs ${mineral.hardness}. ${mineral.correspondences.seedLore}`
    })),
    ...Object.entries(atlas.evidenceLabels).map(([key, label]) => ({
      term: label,
      category: "Evidence Layer",
      aliases: [key],
      definition: `A visible atlas layer used to distinguish ${label.toLowerCase()} content from other kinds of knowledge, tradition, bridge, or reflection.`
    }))
  ];
  const byTerm = new Map();
  [...atlas.masterIndex, ...generated].forEach((entry) => {
    const key = normalizeSearch(entry.term).trim();
    if (!byTerm.has(key)) byTerm.set(key, entry);
    else if(entry.bodyStudyTarget||entry.somaticStudyTarget||entry.livingTarget) byTerm.set(key,{...byTerm.get(key),...(entry.bodyStudyTarget?{bodyStudyTarget:entry.bodyStudyTarget}:{}),...(entry.somaticStudyTarget?{somaticStudyTarget:entry.somaticStudyTarget}:{}),...(entry.livingTarget?{livingTarget:entry.livingTarget}:{})});
  });
  return masterIndexEntryCache = [...byTerm.values()].sort((a, b) => a.term.localeCompare(b.term));
}

function masterIndexEntryKey(entry) {
  return normalizeSearch(String((entry.category || "Index") + "::" + entry.term))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function masterIndexAliases(entry) {
  return (entry.aliases || []).filter(Boolean).map((alias) => String(alias));
}

function masterIndexMatchesCategory(entry, filterId = state.masterIndexCategory) {
  if(filterId === "journey")return !!entry.realmTarget||!!entry.journeyTarget;
  if (filterId === "structures") return ["Mineral Structures","Molecular Structure"].includes(entry.category);
  if (filterId === "color-science") return ["Mineral Color Science","Color Mechanism"].includes(entry.category);
  if (filterId === "guide") return ["Svobodaverse Guide","Classroom"].includes(entry.category);
  if (filterId === "classrooms") return entry.category === "Classroom Glossary";
  if (filterId === "all") return true;
  const category = entry.category || "";
  if (filterId === "minerals") return category === "LAPIDIS Mineral" || category.startsWith("LAPIDIS");
  if (filterId === "elements") return category === "5-Elements" || category === "Chemical Element";
  if (filterId === "plants") return category === "Plant Kingdom";
  if (filterId === "temple") return category === "Mineral Temple Principle";
  if (filterId === "meridians") return category === "Classical Acupoint" || category === "Meridian" || category === "Traditional TCM" || category === "Yuan-Source Point";
  if (filterId === "oils") return category === "Holy Oil Room";
  if (filterId === "body") return ["Anatomical Relationship","Anatomical Structure","Anatomy Glossary","Classical Acupoint","Anatomy Tools","Muscle Action","Bodywork Study"].includes(category) || category === "Bodywork" || category === "Reflexology & Point Atlas" || category === "Yuan-Source Point";
  if (filterId === "heartfield") return category === "144 Heart-Field" || category === "144 Heart-Field Category";
  if (filterId === "sources") return category === "Evidence Layer" || category.toLowerCase().includes("source");
  if (filterId === "project") return MASTER_INDEX_PROJECT_CATEGORIES.has(category);
  return true;
}

function masterIndexFindEntry(term) {
  return masterIndexEntries().find((entry) => entry.term === term);
}

function indexedMineral(entry) {
  if (!entry) return null;
  const terms = [entry.term, ...masterIndexAliases(entry)].map(normalizeSearch);
  return atlas.lapidis.minerals.find((mineral) => terms.includes(normalizeSearch(mineral.name)) || terms.includes(normalizeSearch(mineral.id)) || mineral.aliases.some((alias) => terms.includes(normalizeSearch(alias))));
}

function indexedElement(entry) {
  if (!entry) return null;
  const terms = [entry.term, ...masterIndexAliases(entry)].map(normalizeSearch);
  return atlas.elements.find((element) => terms.includes(normalizeSearch(element.name)));
}

function indexedMeridian(entry) {
  if (!entry) return null;
  const terms = [entry.term, ...masterIndexAliases(entry)].map(normalizeSearch);
  return atlas.meridians.find((meridian) => terms.includes(normalizeSearch(meridian.name)) || terms.includes(normalizeSearch(meridian.pair)));
}

function indexedPoint(entry) {
  if (!entry) return null;
  const terms = [entry.term, ...masterIndexAliases(entry)].map(normalizeSearch);
  return atlas.reflexologyAtlas.points.find((point) => terms.includes(normalizeSearch(point.name)) || terms.includes(normalizeSearch(point.id)) || terms.includes(normalizeSearch(bodyPointCode(point))));
}

function indexedOil(entry) {
  if (!entry) return null;
  const terms = [entry.term, ...masterIndexAliases(entry)].map(normalizeSearch);
  const profile = (atlas.holyOilRoom.profiles || []).find((item) => terms.includes(normalizeSearch(item.name)) || terms.includes(normalizeSearch(item.id)) || terms.includes(normalizeSearch(item.botanicalName)));
  const seed = atlas.holyOilRoom.elementMists.flatMap((mist) => mist.oils.map((oil) => ({ oil, mist }))).find(({ oil }) => terms.includes(normalizeSearch(oil)));
  return profile || seed ? { profile, seed } : null;
}

function indexedHeartTarget(entry) {
  if (!entry) return null;
  const terms = [entry.term, ...masterIndexAliases(entry)].map(normalizeSearch);
  const category = atlas.heartField144.categories.find((item) => terms.includes(normalizeSearch(item.name)) || terms.includes(normalizeSearch(item.matrixLabel)));
  if (category) return { category, sectionId: heartSelfPortraitByCategory(category.id)?.id };
  const section = atlas.heartField144.sections.find((item) => terms.includes(normalizeSearch(item.title)) || terms.includes(normalizeSearch(item.id)) || terms.includes(normalizeSearch(item.pairLabel)));
  if (section) return { section, sectionId: section.id };
  if ((entry.category || "").includes("144 Heart-Field")) return { sectionId: state.selectedHeartSection };
  return null;
}

function masterIndexActions(entry) {
  const actions = [{ id: "explorer", label: "Rainbow Bridge" }];
  if(entry.aromaConstituentTarget)actions.push({id:"aroma-constituent",label:"Open chemical study card"});
  if(entry.realmTarget)actions.push({id:"realm-study",label:"Open realm study"});
  if(entry.realmTarget||entry.journeyTarget)actions.push({id:"standalone-realm",label:"Open standalone First Breath"});
  if(entry.destinationTarget) actions.push({id:"viewer-instrument",label:"Open viewer / instrument"});
  if(entry.bodyStudyTarget) actions.push({id:"native-anatomy",label:"Study on 3D body"});
  if(entry.livingTarget) actions.push({id:"living-study",label:"Open Living Kingdom study"});
  if(entry.somaticStudyTarget) actions.push({id:"somatic-study",label:"Open Bodywork study card"});
  if (entry.rainbowTarget) actions.push({id:"rainbow-study",label:"Open related study"});
  if (entry.reflexTarget) actions.push({id:"reflex-study",label:"Open reflexology study"});
  if (entry.classroomTarget) actions.push({id:"classroom-term",label:entry.classroomTarget.term?.startsWith("Pathway: ")?"Open classroom pathway card":"Open classroom glossary"});
  if (entry.studyTarget) actions.push({ id: "body-time-study", label: "Open related study" });
  if (entry.templeTarget) actions.push({ id: "temple-study", label: "Open Mineral Temple study" });
  if (entry.botanyTarget) actions.push({ id: "botanical-study", label: "Open botanical study" });
  if (indexedMineral(entry)) actions.push({ id: "lapidis", label: "Open LAPIDIS" });
  if (indexedElement(entry)) actions.push({ id: "field", label: "Open 5-Elements" });
  if (indexedMeridian(entry)) actions.push({ id: "body-meridian", label: "Open Body" });
  if (indexedPoint(entry)) {
    actions.push({ id: "body-point", label: "Open Body Point" });
    actions.push({ id: "reflexology", label: "Open Reflexology" });
  }
  if (indexedOil(entry)) actions.push({ id: "oils", label: "Open Oil Room" });
  if (indexedHeartTarget(entry)) actions.push({ id: "heartfield", label: "Open HeartField" });
  return actions;
}

const BRIGHTFIELD_MASTER_INDEX_CATEGORY_VIEWS = Object.freeze({
  "5-Elements": "field",
  "Correspondence System": "field",
  "144 Heart-Field": "heartfield",
  "144 Heart-Field Category": "heartfield",
  "Traditional TCM": "meridians",
  "Meridian": "meridians",
  "Bodywork": "reflexology",
  "Reflexology & Point Atlas": "reflexology",
  "Yuan-Source Point": "reflexology",
  "LAPIDIS Mineral": "lapidis",
  "LAPIDIS": "lapidis",
  "LAPIDIS Study Mode": "lapidis",
  "LAPIDIS Realm": "arizona",
  "Holy Oil Room": "oils",
  "Visual North Star": "northstar",
  "Home Realm": "home",
  "Number Chamber": "twelve"
});

function brightfieldMasterIndexField(entry) {
  const view = BRIGHTFIELD_MASTER_INDEX_CATEGORY_VIEWS[entry?.category];
  return view ? { view, token: BRIGHTFIELD_VIEW_TOKENS[view] } : null;
}

function brightfieldFieldStyle(entry) {
  const field = brightfieldMasterIndexField(entry);
  return field ? ' style="--brightfield-field:' + field.token + '"' : "";
}

function renderMasterIndexDetail(entry) {
  if (!entry) {
    return '<aside class="master-index-detail-panel is-empty"><p class="eyebrow">Precision Reader</p><h3>Choose a term.</h3><p>Select any visible word to open its definition, aliases, evidence layer, and safe room doorways.</p><p class="rainbow-return-bridge-note"><strong>Rainbow Return Bridge</strong><span>Explorer can return here when a search result belongs to the Master Index.</span></p></aside>';
  }
  const aliases = masterIndexAliases(entry);
  const sourceLayer = entry.layer || entry.evidenceLayer || entry.sourceLayer || entry.status || entry.category;
  const actions = masterIndexActions(entry);
  const field = brightfieldMasterIndexField(entry);
  return [
    '<aside class="master-index-detail-panel' + (field ? " has-brightfield-field" : "") + '" aria-live="polite"' + brightfieldFieldStyle(entry) + '>',
      '<p class="eyebrow">Master Index Detail</p>',
      '<h3>' + escapeHtml(entry.term) + '</h3>',
      '<span class="master-index-family">' + escapeHtml(entry.category || "Index term") + '</span>',
      '<p>' + escapeHtml(entry.definition || "No working definition is recorded yet.") + '</p>',
      aliases.length ? '<dl class="master-index-mini"><dt>Aliases</dt><dd>' + escapeHtml(aliases.join(", ")) + '</dd></dl>' : '',
      '<dl class="master-index-mini"><dt>Evidence / source layer</dt><dd>' + escapeHtml(String(sourceLayer).replaceAll("_", " ")) + '</dd></dl>',
      '<p class="rainbow-return-bridge-note"><strong>Rainbow Return Bridge</strong><span>Use the bridge to move between broad Explorer discovery and precise index detail.</span></p>\n      <div class="master-index-actions" aria-label="Safe room actions">',
        actions.map((action) => '<button type="button" data-index-action="' + escapeHtml(action.id) + '" data-index-action-term="' + escapeHtml(entry.term) + '">' + escapeHtml(action.label) + '</button>').join(""),
      '</div>',
    '</aside>'
  ].join("");
}

let masterIndexPage = 0;
let masterIndexFilterSignature = "";
function renderMasterIndex() {
  const entries = masterIndexEntries();
  window.SVO_CONNECTED_GLOBE?.mount("master-index",entries);
  const searchInput = $("#master-index-search");
  if (searchInput) searchInput.value = state.masterIndexQuery;
  const categoryMount = $("#master-index-categories");
  if (categoryMount) {
    categoryMount.innerHTML = MASTER_INDEX_FILTERS.map((filter) => {
      const count = entries.filter((entry) => masterIndexMatchesCategory(entry, filter.id)).length;
      return '<button type="button" data-index-category="' + escapeHtml(filter.id) + '" class="' + (state.masterIndexCategory === filter.id ? "is-active" : "") + '"><span>' + escapeHtml(filter.label) + '</span><small>' + count + '</small></button>';
    }).join("");
  }
  const letters = [...new Set(entries.map((entry) => entry.term.charAt(0).toUpperCase()).filter((letter) => /[A-Z0-9]/.test(letter)))].sort();
  $("#master-index-letters").innerHTML = ["all", ...letters].map((letter) => { const letterValue = letter === "all" ? "all" : letter.toLowerCase(); return '<button type="button" data-index-letter="' + escapeHtml(letterValue) + '" class="' + (state.masterIndexLetter === letterValue ? "is-active" : "") + '">' + (letter === "all" ? "All" : escapeHtml(letter)) + '</button>'; }).join("");
  const query = normalizeSearch(state.masterIndexQuery.trim());
  const visible = entries.filter((entry) => {
    const letterMatch = state.masterIndexLetter === "all" || entry.term.charAt(0).toLowerCase() === state.masterIndexLetter;
    const queryMatch = !query || masterIndexSearchText(entry).includes(query);
    return letterMatch && queryMatch && masterIndexMatchesCategory(entry);
  });
  const signature=JSON.stringify([state.masterIndexCategory,state.masterIndexLetter,state.masterIndexQuery]);
  if(signature!==masterIndexFilterSignature){masterIndexPage=0;masterIndexFilterSignature=signature;}
  const pageCount=Math.max(1,Math.ceil(visible.length/100));
  masterIndexPage=Math.min(masterIndexPage,pageCount-1);
  const pageEntries=visible.slice(masterIndexPage*100,(masterIndexPage+1)*100);
  const selected = state.selectedMasterIndexTerm ? entries.find((entry) => entry.term === state.selectedMasterIndexTerm) : null;
  $("#master-index-meta").textContent = visible.length + " of " + entries.length + " indexed terms visible · page " + (masterIndexPage+1) + "/" + pageCount + " · 100 per page";
  if (!visible.length) {
    $("#master-index-list").innerHTML = renderMasterIndexDetail(selected) + '<section class="search-empty"><strong>No glossary terms found.</strong><span>Try another word, filter, or choose All.</span></section>';
    return;
  }
  $("#master-index-list").innerHTML = [
    '<div class="master-index-results"><nav class="index-letter-row" aria-label="Index pages"><button data-index-page="-1" '+(masterIndexPage===0?'disabled':'')+'>Previous 100</button><span>Page '+(masterIndexPage+1)+' / '+pageCount+'</span><button data-index-page="1" '+(masterIndexPage+1>=pageCount?'disabled':'')+'>Next 100</button></nav>',
      pageEntries.map((entry) => {
        const field = brightfieldMasterIndexField(entry);
        return '<article class="index-entry ' + (state.selectedMasterIndexTerm === entry.term ? "is-selected " : "") + (field ? "has-brightfield-field" : "") + '"' + brightfieldFieldStyle(entry) + '><button type="button" class="index-term-button" data-index-term="' + escapeHtml(entry.term) + '" title="Open index detail for ' + escapeHtml(entry.term) + '"><span>' + escapeHtml(entry.category) + '</span><strong>' + escapeHtml(entry.term) + '</strong></button><p>' + escapeHtml(entry.definition) + '</p>' + (masterIndexAliases(entry).length ? '<small>Also indexed: ' + escapeHtml(masterIndexAliases(entry).join(", ")) + '</small>' : '') + '</article>';
      }).join(""),
    '</div>',
    renderMasterIndexDetail(selected)
  ].join("");
}

function buildExplorerItems() {
  const elementItems = atlas.elements.map((element) => ({
    type: "Element",
    title: element.name,
    accent: element.color,
    text: `${element.yinOrgan}/${element.yangOrgan}, ${element.season}, ${element.emotionImbalanced} -> ${element.emotionBalanced}. Minerals: ${element.minerals.join(", ")}. Oils: ${element.oils.join(", ")}.`,
    jump: "field"
  }));
  const meridianItems = atlas.meridians.map((meridian) => ({
    type: "Meridian",
    title: meridian.name,
    accent: getElementColor(meridian.element),
    text: `${meridian.time}, ${meridian.element}, paired with ${meridian.pair}. Emotion: ${meridian.emotion}. Reflexology: ${meridian.zone}.`,
    jump: "meridians",
    select: () => { state.selectedMeridian = meridian.name; }
  }));
  const lapidisItems = atlas.lapidis.minerals.map((mineral) => ({
    type: "LAPIDIS Mineral",
    title: mineral.name,
    accent: getElementColor(mineral.correspondences.element),
    text: `${mineral.classGroup}. ${mineral.chemistry}. ${mineral.crystalSystem}. Mohs ${mineral.hardness}. ${mineral.typeLocality}. Diamond Dan / ${atlas.lapidis.name}.`,
    jump: "lapidis",
    select: () => { state.selectedLapidisMineral = mineral.id; }
  }));
  const lapidisFutureItems = [
    {
      type: "LAPIDIS",
      title: "Diamond Dan",
      accent: "#d92f81",
      text: `${atlas.lapidis.avatar.name}: ${atlas.lapidis.avatar.role}. Crystal Suit status: ${atlas.lapidis.crystalSuit.status}.`,
      jump: "lapidis"
    },
    {
      type: "LAPIDIS",
      title: "Crystal Suit",
      accent: "#6f3bd8",
      text: atlas.lapidis.crystalSuit.description,
      jump: "lapidis"
    }
  ];
  const bodyItems = [{
    type: "HeartStone Body",
    title: "HeartStone Body",
    accent: "#ff35a8",
    text: `Interactive schematic body map with ${atlas.meridians.length} meridians, Yin/Yang polarity, six channel pairs, five elemental fields, and ${atlas.lapidis.minerals.length} mineral correspondences.`,
    jump: "body"
  }];
  const heartItems = atlas.heartField144.sections.map((section) => ({
    type: section.type === "self" ? "144 Self-Portrait" : "144 Connection",
    title: section.title,
    accent: section.color || heartSectionColors(section)[0],
    text: `${section.pairLabel}. ${section.rank ? `${section.rank}. ` : ""}${section.notes ? `${section.notes}. ` : ""}${section.fieldPortrait}`,
    jump: "heartfield",
    select: () => { state.selectedHeartSection = section.id; }
  }));
  const reflexItems = atlas.reflexology.map((item) => ({
    type: "Reflexology",
    title: item.area,
    accent: "#00a6a6",
    text: item.corresponds,
    jump: "explorer"
  }));
  const pointItems = atlas.reflexologyAtlas.points.map((point) => {
    const domain = atlas.reflexologyAtlas.domains.find((item) => item.id === point.domain);
    return {
      type: `Point Atlas / ${domain?.name || point.domain}`,
      title: point.name,
      accent: domain?.color || "#00a6a6",
      text: `${point.corresponds}. Location: ${point.location}. Side: ${point.side}.`,
      jump: "reflexology",
      select: () => {
        state.reflexDomain = point.domain;
        state.selectedReflexPoint = point.id;
      }
    };
  });
  const oilItems = atlas.holyOilRoom.elementMists.flatMap((mist) => mist.oils.map((oil) => ({
    type: `${mist.element} Anointing Mist`,
    title: oil,
    accent: mist.color,
    text: `${oil} is a seed in the ${mist.element} essential-oil collection, linked with ${mist.meridians.join(" and ")}. ${mist.reflection}`,
    jump: "oils"
  })));
  const bridgeItems = atlas.bridges
    .filter((item) => state.layers.has(item.layer))
    .map((item) => ({
      type: atlas.evidenceLabels[item.layer],
      title: item.title,
      accent: "#6f3bd8",
      text: item.text,
      jump: "explorer"
    }));
  const glossarySource = state.query.trim() ? masterIndexEntries() : atlas.masterIndex;
  const glossaryItems = glossarySource.map((entry) => ({
    type: "Master Index / " + entry.category,
    title: entry.term,
    accent: "#ff35a8",
    text: entry.definition + (entry.aliases?.length ? " Also indexed: " + entry.aliases.join(", ") + "." : ""),
    jump: "master-index",
    actionLabel: "Rainbow Return Bridge",
    select: () => {
      state.masterIndexQuery = entry.term;
      state.masterIndexLetter = "all";
      state.masterIndexCategory = "all";
      state.selectedMasterIndexTerm = entry.term;
    }
  }));
  return [...elementItems, ...meridianItems, ...lapidisItems, ...lapidisFutureItems, ...bodyItems, ...heartItems, ...reflexItems, ...pointItems, ...oilItems, ...bridgeItems, ...glossaryItems];
}

function renderExplorerWorldMap() {
  const mount = $("#explorer-world-map");
  if (!mount) return;
  const nodesById = new Map(EXPLORER_WORLD_MAP_NODES.map((node) => [node.id, node]));
  const links = EXPLORER_WORLD_MAP_LINKS.map(([fromId, toId, linkType]) => {
    const from = nodesById.get(fromId);
    const to = nodesById.get(toId);
    if (!from || !to) return "";
    return `<line ${linkType ? `class="${escapeHtml(linkType)}"` : ""} x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" />`;
  }).join("");
  const nodes = EXPLORER_WORLD_MAP_NODES.map((node) => {
    const isCurrent = node.view === state.view && (!node.lapidisView || state.lapidisView === node.lapidisView);
    const style = `--node-x:${node.x}%;--node-y:${node.y}%;--node-color:${node.color};`;
    return `
      <button type="button" class="explorer-map-node ${node.scale === "secondary" ? "is-secondary" : ""} ${isCurrent ? "is-current" : ""}" style="${style}" data-world-map-view="${escapeHtml(node.view)}" ${node.lapidisView ? `data-world-map-lapidis-view="${escapeHtml(node.lapidisView)}"` : ""} aria-label="Open ${escapeHtml(node.label)}">
        <span class="explorer-map-orb" aria-hidden="true"></span>
        <strong>${escapeHtml(node.label)}</strong>
        <small>${escapeHtml(node.subtitle)}</small>
      </button>`;
  }).join("");
  mount.innerHTML = `
    <section class="explorer-world-shell">
      <div class="explorer-world-header">
        <div>
          <p class="eyebrow">Svobodaverse World Map</p>
          <h3>Open the living field by room, pathway, and resonance.</h3>
        </div>
        <span class="explorer-you-are-here">You are here: Explorer / Orientation Chamber</span>
      </div>
      <div class="explorer-first-path-label" aria-label="Suggested first journey">
        <strong>Suggested First Journey</strong>
        <span>First Breath -> 144 Heart-Field -> 5-Elements -> HeartStone Body -> LAPIDIS</span>
      </div>
      <div class="explorer-world-field" role="group" aria-label="Clickable Svobodaverse room map">
        <svg class="explorer-map-lines" viewBox="0 0 100 92" preserveAspectRatio="none" aria-hidden="true">${links}</svg>
        ${nodes}
      </div>
      <div class="explorer-world-note">
        <strong>World doorway.</strong>
        <span>This map opens existing rooms only. The correspondence search remains below for detailed study.</span>
      </div>
    </section>`;
}
function renderExplorer() {
  if(window.SVO_RAINBOW) { window.SVO_RAINBOW.render(); return; }
  renderExplorerWorldMap();
  const items = buildExplorerItems().filter((item) => matchesQuery(item));
  const query = state.query.trim();
  $("#results-meta").textContent = query
    ? `${items.length} match${items.length === 1 ? "" : "es"} for "${query}"`
    : `${items.length} correspondence${items.length === 1 ? "" : "s"} visible`;
  $("#explorer-results").innerHTML = items.length ? items.map((item, index) => `
    <article class="result-card" style="border-top:8px solid ${item.accent}">
      <p class="eyebrow">${escapeHtml(item.type)}</p>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
      <button type="button" data-result-index="${index}">${escapeHtml(item.actionLabel || "Open " + item.jump)}</button>
    </article>
  `).join("") : `
    <section class="search-empty">
      <strong>No atlas matches found.</strong>
      <span>Try a stone, category, meridian, organ, emotion, color, or evidence term.</span>
      <button type="button" data-clear-search>Clear search</button>
    </section>`;
  $("#explorer-results")._items = items;
}

function renderLayerButtons() {
  $$(".layer-toggle").forEach((button) => {
    button.classList.toggle("is-on", state.layers.has(button.dataset.layer));
  });
}

function renderCycleButtons() {
  $$(".cycle-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.cycle === state.selectedCycle);
  });
}

function renderUiScale() {
  document.documentElement.dataset.atlasScale = state.uiScaleMode;
  $$('[data-ui-scale]').forEach((button) => {
    const active = button.dataset.uiScale === state.uiScaleMode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderLiveCountLabels() {
  const bodyMineralCount = $("#body-mineral-count");
  if (bodyMineralCount) bodyMineralCount.textContent = atlas.lapidis.minerals.length;
}

function render() {
  if(state.view==="realm-observatory") window.SVO_REALM_OBSERVATORY?.render();
  if(state.view==="audit-trail") window.SVO_AUDIT_TRAIL?.render(); else window.SVO_AUDIT_TRAIL?.deactivate();
  if(state.view!=="phenomenal") window.SVO_PHENOMENAL_MEDIA?.deactivate();
  window.SVO_FIELD_LENS?.gateways();
  if(state.view==="field-lens") window.SVO_FIELD_LENS?.render();
  if(state.view==="viewer-hub") window.SVO_VIEWER_DIRECTORY?.render(); else window.SVO_VIEWER_DIRECTORY?.deactivate();
  if(state.view!=="cosmic-clock") window.SVO_COLOR_LAB?.unmount();
  window.SVO_ACTIVITY?.sync();
  if(state.view==="star-lab") window.SVO_STAR_LAB?.render(); else window.SVO_STAR_LAB?.deactivate();
  if(state.view!=="image-studio") window.SVO_IMAGE_STUDIO?.deactivate();
  if(["totems","animal-kingdom"].includes(state.view)) window.SVO_LIVING?.render(state.view);
  if(state.view==="image-studio") window.SVO_IMAGE_STUDIO?.render();
  if(state.view!=="gem-cuts") window.SVO_GEM_CUTS?.dispose();
  if(["refraction","gem-cuts","remote-sensing","earth-processes"].includes(state.view)) window.SVO_EARTH_STUDY?.render(state.view);
  if(state.view!=="lapidis"&&!window.SVO_CLASSROOM_EXPANSION?.geologyActive())releaseInactiveLapidisReaders(null);
  renderLiveCountLabels();
  renderUiScale();
  document.body.dataset.activeView = state.view;
  if (state.view === "home") renderHomeHub();
  if (state.view === "classroom") {
    if (window.SVO_CLASSROOM_EXPANSION?.geologyActive()) window.SVO_CLASSROOM_EXPANSION.refreshGeology();
    else window.SVOBODAVERSE_CLASSROOM_APP?.renderGateway();
  }
  if (state.view === "matrix") window.SVOBODAVERSE_MATRIX_APP?.render();
  if (state.view === "firstbreath") renderFirstBreathGateway();
  if (state.view === "twelve") renderTwelveStudy();
  if (state.view === "northstar") {
    renderMemoryHearth();
    renderImageResonanceLibrary();
    renderChakraDoorway();
    window.SVO_CHAKRA_STUDY?.renderResonance();
  }
  if (state.view === "chakras") renderChakraRoom();
  if (state.view === "cosmic-clock") window.SVO_COSMIC_CLOCK?.render();
  renderLayerButtons();
  if (state.view === "field") {
    renderCycleButtons();
    renderWheel();
    renderSummary();
    renderElements();
  }
  if (state.view === "structures") window.SVO_MINERAL_LIBRARY?.render();
  if (state.view === "phenomenal") window.SVO_PHENOMENAL?.render();
  if (state.view === "chromophores") window.SVO_CHROMOPHORES?.render();
  if (state.view === "periodic") window.SVO_TEMPLE?.render();
  if (state.view === "plants") window.SVO_TEMPLE?.renderBotany("plants");
  if (state.view === "oils") window.SVO_TEMPLE?.renderBotany("oils");
  if (state.view === "meridians") {
    renderMeridianClock();
    renderMeridianDetail();
  }
  if (state.view === "body") renderHeartstoneBody();
  if (state.view === "reflexology") renderReflexologyAtlas();
  if (state.view === "heartfield") {
    renderTwinkleModeButtons();
    renderHeartField();
  }
  if (state.view === "lapidis") renderLapidis();
  if (state.view === "oils") renderHolyOilRoom();
  if (state.view === "master-index") renderMasterIndex();
  if (state.view === "explorer") renderExplorer();
  window.requestAnimationFrame(() => window.LAPIDIS_GLOBE?.setActive(state.view === "lapidis" && state.lapidisView === "globe"));
  window.SVO_HOME_NAV?.sync();
  window.SVO_CONNECTED_GLOBE?.sync();
  window.SVO_ACTIVITY?.sync();
  if(state.view === "firstbreath") window.SVO_FIELD_LENS?.restoreDraft();
  scheduleAtlasClockPlacement();
  window.SVO_RAINBOW?.decorateView(state.view);
  window.SVO_BODY3D?.sync();
  if(state.view === "firstbreath") window.SVO_BODY_LINKS?.arrival();
}

window.addEventListener("svo-study-navigate", (event) => {
  const detail = event.detail || {};
  if (detail.view === "body" && Array.isArray(detail.meridians)) {
    const names = detail.meridians.map(name => name === "Triple Warmer" ? "Triple Burner" : name);
    setBodyMeridians(names);
    state.selectedBodyMeridian = names[0];
  }
  if (detail.view === "chakras" && chakraById(detail.chakra)) state.selectedChakra = detail.chakra;
  if (detail.view === "cosmic-clock" && Number.isInteger(detail.breath) && detail.breath >= 1 && detail.breath <= 12) window.SVO_COSMIC_CLOCK.ui.selected = detail.breath;
  if (["body", "chakras", "cosmic-clock"].includes(detail.view)) setView(detail.view);
});

document.addEventListener("click", (event) => {
  const memoryCeremony = event.target.closest("[data-memory-ceremony]");
  if (memoryCeremony) {
    state.memoryCeremonyActive = true;
    renderMemoryHearth();
  }

  const imageResonanceFilter = event.target.closest("[data-image-resonance-filter]");
  if (imageResonanceFilter) {
    state.imageResonanceFilter = imageResonanceFilter.dataset.imageResonanceFilter;
    renderImageResonanceLibrary();
    return;
  }

  const imageResonanceRecord = event.target.closest("[data-image-resonance-record]");
  if (imageResonanceRecord) {
    state.selectedImageResonance = imageResonanceRecord.dataset.imageResonanceRecord;
    renderImageResonanceLibrary();
    return;
  }

  const imageResonanceRealm = event.target.closest("[data-image-resonance-realm]");
  if (imageResonanceRealm && IMAGE_RESONANCE_VIEW_TARGETS.has(imageResonanceRealm.dataset.imageResonanceRealm)) {
    setView(imageResonanceRealm.dataset.imageResonanceRealm);
    return;
  }

  const chakraGate = event.target.closest("[data-chakra-id]");
  if (chakraGate) {
    state.selectedChakra = chakraGate.dataset.chakraId;
    renderChakraRoom();
    return;
  }

  const uiScale = event.target.closest("[data-ui-scale]");
  if (uiScale) {
    state.uiScaleMode = uiScale.dataset.uiScale;
    writeStoredJson("heartstone-ui-scale", state.uiScaleMode);
    renderUiScale();
    scheduleAtlasClockPlacement();
  }

  const firstBreathMode = event.target.closest("[data-first-breath-mode]");
  if (firstBreathMode) {
    state.firstBreathMode = firstBreathMode.dataset.firstBreathMode;
    renderFirstBreathGateway();
  }

  const firstBreathState = event.target.closest("[data-first-breath-state]");
  if (firstBreathState) {
    resetFirstBreathGuideReflection("Choose and save a new Daily Breath entry before asking the Guide.");
    state.firstBreathState = firstBreathState.dataset.firstBreathState;
    state.firstBreathDailyOpen = true;
    state.firstBreathDailyLastEntry = null;
    renderFirstBreathGateway();
  }

  if (event.target.closest("[data-first-breath-daily-open]")) {
    state.firstBreathDailyOpen = true;
    renderFirstBreathGateway();
  }

  if (event.target.closest("[data-first-breath-guide-enable]")) {
    state.firstBreathGuideEnabled = true;
    state.firstBreathGuideStatus = "Manual Guide ready. Ask the Guide sends this panel’s request. The after-save choice is separate.";
    renderFirstBreathGateway();
    return;
  }

  if (event.target.closest("[data-first-breath-guide-disable]")) {
    state.firstBreathGuideEnabled = false;
    resetFirstBreathGuideReflection();
    renderFirstBreathGateway();
    return;
  }

  const firstBreathGuideMode = event.target.closest("[data-first-breath-guide-mode]");
  if (firstBreathGuideMode && !state.firstBreathGuideStreaming) {
    state.firstBreathGuideMode = firstBreathGuideMode.dataset.firstBreathGuideMode === "deep" ? "deep" : "simple";
    state.firstBreathGuideStatus = `${state.firstBreathGuideMode === "deep" ? "Deep" : "Simple"} mode selected. Nothing has been sent.`;
    renderFirstBreathGateway();
    return;
  }

  const firstBreathGuideBody = event.target.closest("[data-first-breath-guide-body]");
  if (firstBreathGuideBody && !state.firstBreathGuideStreaming) {
    state.firstBreathGuideIncludeBody = Boolean(firstBreathGuideBody.checked);
    state.firstBreathGuideStatus = state.firstBreathGuideIncludeBody
      ? "Body Signal will be included in this request only and will not be remembered."
      : "Body Signal is excluded. Nothing has been sent.";
    syncFirstBreathGuideDom();
    return;
  }

  const firstBreathGuideMeridian = event.target.closest("[data-first-breath-guide-meridian]");
  if (firstBreathGuideMeridian && !state.firstBreathGuideStreaming) {
    state.firstBreathGuideIncludeMeridian = Boolean(firstBreathGuideMeridian.checked);
    state.firstBreathGuideStatus = "Meridian context selection updated. Nothing has been sent.";
    syncFirstBreathGuideDom();
    return;
  }

  const firstBreathGuidePulse = event.target.closest("[data-first-breath-guide-pulse]");
  if (firstBreathGuidePulse && !state.firstBreathGuideStreaming) {
    state.firstBreathGuideIncludePulse = Boolean(firstBreathGuidePulse.checked);
    state.firstBreathGuideStatus = "Pulse context selection updated. Nothing has been sent.";
    syncFirstBreathGuideDom();
    return;
  }

  const firstBreathGuidePulseStudy = event.target.closest("[data-first-breath-guide-pulse-study]");
  if (firstBreathGuidePulseStudy && !state.firstBreathGuideStreaming) {
    state.firstBreathGuideIncludePulseStudy = Boolean(firstBreathGuidePulseStudy.checked);
    state.firstBreathGuideStatus = "Pulse study context selection updated. Nothing has been sent.";
    syncFirstBreathGuideDom();
    return;
  }

  const personalMemoryChoice = event.target.closest("[data-first-breath-guide-personal-memory]");
  if (personalMemoryChoice) { state.firstBreathGuideIncludePersonalMemory = personalMemoryChoice.checked; return; }
  const bodyStudyChoice = event.target.closest("[data-first-breath-guide-body-study]");
  if (bodyStudyChoice) { state.firstBreathGuideIncludeBodyStudy = bodyStudyChoice.checked; return; }
  const firstBreathGuideCorrespondence = event.target.closest("[data-first-breath-guide-correspondence]");
  if (firstBreathGuideCorrespondence && !state.firstBreathGuideStreaming) {
    state.firstBreathGuideIncludeCorrespondence = Boolean(firstBreathGuideCorrespondence.checked);
    state.firstBreathGuideStatus = "Correspondence lookup selection updated. Nothing has been sent.";
    syncFirstBreathGuideDom();
    return;
  }
  const firstBreathGuideHistory = event.target.closest("[data-first-breath-guide-history]");
  if (firstBreathGuideHistory && !state.firstBreathGuideStreaming) {
    state.firstBreathGuideIncludeHistory = Boolean(firstBreathGuideHistory.checked);
    state.firstBreathGuideStatus = "Journal-history selection updated. Nothing has been sent.";
    syncFirstBreathGuideDom();
    return;
  }

  const firstBreathGuidePatterns = event.target.closest("[data-first-breath-guide-patterns]");
  if (firstBreathGuidePatterns && !state.firstBreathGuideStreaming) {
    state.firstBreathGuideIncludePatterns = Boolean(firstBreathGuidePatterns.checked);
    state.firstBreathGuideStatus = "Pattern-window selection updated. Nothing has been sent.";
    syncFirstBreathGuideDom();
    return;
  }

  if (event.target.closest("[data-auto-terra-recover]")) {
    window.FIRST_BREATH_AUTO.recover(state.firstBreathAutoJobId).then(updateAutomaticTerraJob).catch(error => { state.firstBreathAutoStatus = error.message; renderFirstBreathDailyPractice(window.FIRST_BREATH_DAILY.currentRay(window.FIRST_BREATH_GATEWAY)); });
    return;
  }

  if (event.target.closest("[data-first-breath-guide-ask]")) {
    askFirstBreathGuide();
    return;
  }

  if (event.target.closest("[data-first-breath-guide-stop]")) {
    window.FIRST_BREATH_AI?.stop();
    state.firstBreathGuideRequestToken += 1;
    state.firstBreathGuideStreaming = false;
    state.firstBreathGuideIncludeBody = true;
    state.firstBreathGuideStatus = "Reflection stopped. Any partial text remains temporary on this screen.";
    syncFirstBreathGuideDom();
    return;
  }

  const firstBreathMemoryEdit = event.target.closest("[data-first-breath-memory-edit]");
  if (firstBreathMemoryEdit) {
    const memory = window.FIRST_BREATH_MEMORY;
    if (!memory) {
      updateFirstBreathMemoryStatus("Guide Memory module is unavailable. Nothing was changed.");
      return;
    }
    firstBreathMemoryEditReturnFocus = firstBreathMemoryEdit;
    memory.getMemory(firstBreathMemoryEdit.dataset.firstBreathMemoryEdit)
      .then((item) => {
        if (!item) throw new Error("That local memory was not found.");
        const form = $("#first-breath-memory-form");
        const id = $("#first-breath-memory-id");
        const title = $("#first-breath-memory-title-input");
        const text = $("#first-breath-memory-text");
        const consent = $("#first-breath-memory-consent");
        const save = form?.querySelector("[data-first-breath-memory-save]");
        const cancel = form?.querySelector("[data-first-breath-memory-cancel]");
        if (id) id.value = item.id;
        if (title) title.value = item.title;
        if (text) text.value = item.text;
        if (consent) consent.checked = false;
        if (save) save.textContent = "Update this local memory";
        if (cancel) cancel.hidden = false;
        updateFirstBreathMemoryStatus(`Editing "${item.title}". Nothing has changed yet; saving requires fresh consent.`);
        title?.focus();
      })
      .catch((error) => updateFirstBreathMemoryStatus(`Edit stopped: ${error.message} Nothing was changed.`));
    return;
  }

  if (event.target.closest("[data-first-breath-memory-cancel]")) {
    const returnFocus = firstBreathMemoryEditReturnFocus;
    resetFirstBreathMemoryForm();
    firstBreathMemoryEditReturnFocus = null;
    updateFirstBreathMemoryStatus("Edit cancelled. Nothing was changed.");
    if (returnFocus?.isConnected) returnFocus.focus();
    return;
  }

  if (event.target.closest("[data-first-breath-memory-delete-cancel]")) {
    const disclosure = event.target.closest(".first-breath-memory-delete");
    const summary = disclosure?.querySelector("summary");
    if (disclosure) disclosure.open = false;
    updateFirstBreathMemoryStatus("Deletion cancelled. Nothing was changed.");
    summary?.focus();
    return;
  }

  const firstBreathMemoryDelete = event.target.closest("[data-first-breath-memory-delete]");
  if (firstBreathMemoryDelete) {
    const memory = window.FIRST_BREATH_MEMORY;
    if (!memory) {
      updateFirstBreathMemoryStatus("Guide Memory module is unavailable. Nothing was deleted.");
      return;
    }
    memory.deleteMemory(firstBreathMemoryDelete.dataset.firstBreathMemoryDelete)
      .then((deleted) => {
        if ($("#first-breath-memory-id")?.value === deleted.id) resetFirstBreathMemoryForm();
        updateFirstBreathMemoryStatus(`Deleted "${deleted.title}" from this browser.`);
        return refreshFirstBreathMemoryList();
      })
      .then(() => $("#first-breath-memory-saved-title")?.focus())
      .catch((error) => updateFirstBreathMemoryStatus(`Delete stopped: ${error.message} Nothing else was changed.`));
    return;
  }

  if (event.target.closest("[data-first-breath-memory-export]")) {
    const memory = window.FIRST_BREATH_MEMORY;
    if (!memory) {
      updateFirstBreathMemoryStatus("Guide Memory module is unavailable. No export was created.");
      return;
    }
    memory.exportMemories()
      .then((payload) => {
        downloadFirstBreathMemoryJson(payload);
        updateFirstBreathMemoryStatus(`Exported ${payload.memories.length} local memories as unencrypted JSON. No AI request was made.`);
      })
      .catch((error) => updateFirstBreathMemoryStatus(`Export stopped: ${error.message}`));
    return;
  }

  const dailyArmBridge = event.target.closest("[data-daily-body-arm]");
  if (dailyArmBridge) {
    const side = dailyArmBridge.dataset.dailyBodyArm;
    if (["right", "left"].includes(side)) window.SVO_BODY3D?.openStudy({kind:"region", id:"arm", side});
    return;
  }

  if (event.target.closest("[data-first-breath-export]")) {
    window.FIRST_BREATH_DAILY.exportEntries()
      .then((payload) => {
        const text = JSON.stringify(payload, null, 2);
        const transfer = $("#first-breath-daily-transfer");
        if (transfer) transfer.value = text;
        downloadFirstBreathDailyJson(text);
        updateFirstBreathDailyMessage(`Export prepared locally with ${payload.entries.length} entries.`);
      })
      .catch((error) => updateFirstBreathDailyMessage(`Export stopped: ${error.message}`));
  }

  if (event.target.closest("[data-first-breath-import]")) {
    const transfer = $("#first-breath-daily-transfer");
    const payload = transfer?.value?.trim();
    if (!payload) {
      updateFirstBreathDailyMessage("Import stopped: paste exported JSON first.");
    } else {
      window.FIRST_BREATH_DAILY.importEntries(payload)
        .then((result) => {
          updateFirstBreathDailyMessage(`Import merge complete: ${result.imported} entries merged by id.`);
          refreshFirstBreathDailyRecent();
        })
        .catch((error) => updateFirstBreathDailyMessage(`Import stopped: ${error.message}`));
    }
  }

  const saveResonance = event.target.closest("[data-first-breath-save-resonance]");
  if (saveResonance) {
    const entryId = saveResonance.dataset.firstBreathSaveResonance;
    const daily = window.FIRST_BREATH_DAILY;
    daily.getEntry(entryId)
      .then((entry) => {
        if (!entry) throw new Error("Daily entry not found.");
        const score = Number($("#daily-resonance-score")?.value || 0);
        entry.resonanceFeedback = {
          score,
          category: $("#daily-resonance-category")?.value || daily.categoryForScore(score).id,
          note: $("#daily-resonance-note")?.value || ""
        };
        return daily.saveEntry({ ...entry, updatedAt: new Date().toISOString() });
      })
      .then((entry) => {
        state.firstBreathDailyLastEntry = entry;
        return syncFullFirstBreathJourneyEntry(entry)
          .then(() => {
            updateFirstBreathDailyMessage("Resonance feedback saved locally and synchronized to the local shared Journey Ledger.");
            refreshFirstBreathDailyRecent();
          })
          .catch(() => {
            updateFirstBreathDailyMessage("Resonance feedback saved locally. The local shared Journey Ledger is unavailable.");
            refreshFirstBreathDailyRecent();
          });
      })
      .catch((error) => updateFirstBreathDailyMessage(`Resonance save stopped: ${error.message}`));
  }

  const tab = event.target.closest("[data-view]");
  if (tab) setView(tab.dataset.view);

  if (event.target.closest("[data-top-globe]")) {
    state.lapidisView = "globe";
    setView("lapidis");
    window.history.replaceState(null, "", "#globe");
    render();
  }

  const jump = event.target.closest("[data-jump]");
  if (jump) setView(jump.dataset.jump);

  const periodicFormula = event.target.closest("[data-periodic-formula]");
  if (periodicFormula) {
    const formula = periodicFormulaById(periodicFormula.dataset.periodicFormula);
    if (formula) {
      state.periodicFormulaFocus = formula.id;
      state.selectedPeriodicElement = formula.elementSymbols[0] || state.selectedPeriodicElement;
      setView("periodic");
    }
    return;
  }

  const periodicElement = event.target.closest("[data-periodic-element]");
  if (periodicElement) {
    const element = periodicElementBySymbol(periodicElement.dataset.periodicElement);
    if (element) {
      state.selectedPeriodicElement = element.symbol;
      state.periodicFormulaFocus = element.formulaIds[0] || state.periodicFormulaFocus;
      render();
    }
    return;
  }

  const periodicMineral = event.target.closest("[data-periodic-mineral]");
  if (periodicMineral) {
    const mineral = lapidisMineralById(periodicMineral.dataset.periodicMineral);
    if (mineral) {
      state.selectedLapidisMineral = mineral.id;
      state.lapidisView = "library";
      setView("lapidis");
    }
    return;
  }

  const periodicFieldElement = event.target.closest("[data-periodic-field-element]");
  if (periodicFieldElement) {
    const element = elementByName(periodicFieldElement.dataset.periodicFieldElement);
    if (element) {
      state.selectedElement = element.name;
      state.selectedElementBridge = element.name === "Metal" ? "quartz-metal" : null;
      setView("field");
    }
    return;
  }

  const homeRealm = event.target.closest("[data-home-realm]");
  if (homeRealm) {
    const realm = homeRealm.dataset.homeRealm;
    if (realm === "arizona") {
      state.lapidisView = "arizona";
      setView("lapidis");
    } else {
      setView(realm);
    }
  }

  const layer = event.target.closest("[data-layer]");
  if (layer) {
    const key = layer.dataset.layer;
    if (state.layers.has(key)) state.layers.delete(key);
    else state.layers.add(key);
    render();
  }

  const elementButton = event.target.closest("[data-element]");
  if (elementButton) {
    state.selectedElement = elementButton.dataset.element;
    state.selectedElementBridge = null;
    render();
  }

  const cycleButton = event.target.closest("[data-cycle]");
  if (cycleButton) {
    state.selectedCycle = cycleButton.dataset.cycle;
    render();
  }

  const twinkleButton = event.target.closest("[data-twinkle-mode]");
  if (twinkleButton) {
    state.twinkleMode = twinkleButton.dataset.twinkleMode;
    render();
  }

  const matrixModeButton = event.target.closest("[data-heart-matrix-mode]");
  if (matrixModeButton) {
    state.heartMatrixMode = matrixModeButton.dataset.heartMatrixMode;
    render();
  }

  if (event.target.closest("[data-heart-cell-names]")) {
    state.heartCellNames = !state.heartCellNames;
    render();
  }

  if (event.target.closest("[data-heart-matrix-focus]")) {
    state.heartMatrixFocus = !state.heartMatrixFocus;
    render();
    window.requestAnimationFrame(() => $("#heart-matrix-panel")?.scrollTo(0, 0));
  }

  const matrixCategoryButton = event.target.closest("[data-heart-matrix-category]");
  if (matrixCategoryButton) {
    const category = matrixCategoryButton.dataset.heartMatrixCategory;
    if (state.heartMatrixCategories.has(category)) state.heartMatrixCategories.delete(category);
    else state.heartMatrixCategories.add(category);
    state.heartMatrixMode = "selected";
    render();
  }

  if (event.target.closest("[data-heart-category-clear]")) {
    state.heartMatrixCategories.clear();
    state.heartMatrixMode = "all";
    render();
  }

  const meridianButton = event.target.closest("[data-meridian]");
  if (meridianButton) {
    state.selectedMeridian = meridianButton.dataset.meridian;
    render();
  }

  const clockModeButton = event.target.closest("[data-clock-mode]");
  if (clockModeButton) {
    state.meridianClockMode = clockModeButton.dataset.clockMode;
    render();
  }

  const bodyStudyPresetButton = event.target.closest("[data-body-study-preset]");
  if (bodyStudyPresetButton) {
    applyBodyStudyPreset(bodyStudyPresetButton.dataset.bodyStudyPreset);
    render();
  }

  const bodyViewButton = event.target.closest("[data-body-view]");
  if (bodyViewButton) {
    markBodyCustom();
    state.bodyView = bodyViewButton.dataset.bodyView;
    state.bodyZoomLevel = 0;
    state.bodyZoomCenter = { x: 200, y: 350 };
    render();
  }

  const bodyElementButton = event.target.closest("[data-body-element]");
  if (bodyElementButton) {
    markBodyCustom();
    const element = bodyElementButton.dataset.bodyElement;
    const names = atlas.meridians.filter((meridian) => meridian.element === element).map((meridian) => meridian.name);
    const allFieldsActive = state.bodyActiveMeridians.size === atlas.meridians.length;
    const allActive = names.every((name) => state.bodyActiveMeridians.has(name));
    if (allFieldsActive) {
      setBodyMeridians(names);
    } else {
      names.forEach((name) => allActive ? state.bodyActiveMeridians.delete(name) : state.bodyActiveMeridians.add(name));
    }
    state.selectedElement = element;
    state.selectedBodyMeridian = names[0] || state.selectedBodyMeridian;
    state.bodyFocusType = "meridian";
    if (state.view === "body") render();
    else setView("body");
  }

  const bodyPolarityButton = event.target.closest("[data-body-polarity]");
  if (bodyPolarityButton) {
    markBodyCustom();
    const polarity = bodyPolarityButton.dataset.bodyPolarity;
    const names = atlas.meridians.filter((meridian) => meridian.yinYang === polarity).map((meridian) => meridian.name);
    const allActive = names.every((name) => state.bodyActiveMeridians.has(name));
    names.forEach((name) => allActive ? state.bodyActiveMeridians.delete(name) : state.bodyActiveMeridians.add(name));
    render();
  }

  const bodyPairButton = event.target.closest("[data-body-pair]");
  if (bodyPairButton) {
    markBodyCustom();
    const names = bodyPairButton.dataset.bodyPair.split("::");
    const allActive = names.every((name) => state.bodyActiveMeridians.has(name));
    names.forEach((name) => allActive ? state.bodyActiveMeridians.delete(name) : state.bodyActiveMeridians.add(name));
    render();
  }

  const bodyMeridianToggle = event.target.closest("[data-body-meridian-toggle]");
  if (bodyMeridianToggle) {
    markBodyCustom();
    const name = bodyMeridianToggle.dataset.bodyMeridianToggle;
    if (state.bodyActiveMeridians.has(name)) state.bodyActiveMeridians.delete(name);
    else state.bodyActiveMeridians.add(name);
    state.selectedBodyMeridian = name;
    state.bodyFocusType = "meridian";
    render();
  }

  if (event.target.closest("[data-body-all]")) {
    markBodyCustom();
    setBodyMeridians(atlas.meridians.map((meridian) => meridian.name));
    render();
  }

  if (event.target.closest("[data-body-none]")) {
    markBodyCustom();
    setBodyMeridians([]);
    render();
  }

  if (event.target.closest("[data-body-minerals]")) {
    markBodyCustom();
    state.bodyMineralsVisible = !state.bodyMineralsVisible;
    render();
  }


  const bodyDensity = event.target.closest("[data-body-density]");
  if (bodyDensity) {
    markBodyCustom();
    state.bodyMineralDensity = bodyDensity.dataset.bodyDensity;
    writeStoredJson("heartstone-body-mineral-density", state.bodyMineralDensity);
    renderHeartstoneBody();
  }

  const bodyVesselToggle = event.target.closest("[data-body-vessel-toggle]");
  if (bodyVesselToggle) {
    markBodyCustom();
    const id = bodyVesselToggle.dataset.bodyVesselToggle;
    if (state.bodyCentralVessels.has(id)) state.bodyCentralVessels.delete(id);
    else state.bodyCentralVessels.add(id);
    state.selectedBodyVessel = id;
    state.bodyFocusType = "vessel";
    render();
  }

  const bodyPointLayer = event.target.closest("[data-body-point-layer]");
  if (bodyPointLayer) {
    markBodyCustom();
    const id = bodyPointLayer.dataset.bodyPointLayer;
    if (state.bodyPointLayers.has(id)) state.bodyPointLayers.delete(id);
    else state.bodyPointLayers.add(id);
    const firstPoint = atlas.reflexologyAtlas.points.find((point) => point.domain === id);
    if (firstPoint) {
      state.selectedReflexPoint = firstPoint.id;
      state.bodyFocusType = "reflex";
    }
    render();
  }

  if (event.target.closest("[data-body-zoom-out]")) {
    state.bodyZoomLevel = Math.max(0, state.bodyZoomLevel - 1);
    render();
  }

  if (event.target.closest("[data-body-zoom-reset]")) {
    state.bodyZoomLevel = 0;
    state.bodyZoomCenter = { x: 200, y: 350 };
    render();
  }

  if (event.target.closest("[data-body-zoom-in]")) {
    state.bodyZoomLevel = Math.min(2, state.bodyZoomLevel + 1);
    render();
  }

  const bodyPath = event.target.closest("[data-body-path]");
  if (bodyPath) {
    state.selectedBodyMeridian = bodyPath.dataset.bodyPath;
    state.bodyFocusType = "meridian";
    render();
  }

  const bodyMineral = event.target.closest("[data-body-mineral]");
  if (bodyMineral) {
    state.selectedBodyMineral = bodyMineral.dataset.bodyMineral;
    state.bodyFocusType = "mineral";
    render();
  }

  const bodyVessel = event.target.closest("[data-body-vessel]");
  if (bodyVessel) {
    state.selectedBodyVessel = bodyVessel.dataset.bodyVessel;
    state.bodyFocusType = "vessel";
    render();
  }

  const bodyReflex = event.target.closest("[data-body-reflex]");
  if (bodyReflex) {
    state.selectedReflexPoint = bodyReflex.dataset.bodyReflex;
    state.bodyFocusType = "reflex";
    render();
  }

  const bodyMeridianOpen = event.target.closest("[data-body-meridian-open]");
  if (bodyMeridianOpen) {
    const name = bodyMeridianOpen.dataset.bodyMeridianOpen;
    setBodyMeridians([name]);
    state.selectedBodyMeridian = name;
    state.bodyFocusType = "meridian";
    setView("body");
  }

  const bodyPairOpen = event.target.closest("[data-body-pair-open]");
  if (bodyPairOpen) {
    const meridian = meridianByName(bodyPairOpen.dataset.bodyPairOpen);
    const names = meridian ? [meridian.name, meridian.pair] : [];
    setBodyMeridians(names);
    state.selectedBodyMeridian = meridian?.name || state.selectedBodyMeridian;
    state.bodyFocusType = "meridian";
    setView("body");
  }

  const openBodyMineral = event.target.closest("[data-open-body-mineral]");
  if (openBodyMineral) {
    state.selectedLapidisMineral = openBodyMineral.dataset.openBodyMineral;
    setView("lapidis");
  }

  const openReflexPoint = event.target.closest("[data-open-reflex-point]");
  if (openReflexPoint) {
    const point = atlas.reflexologyAtlas.points.find((item) => item.id === openReflexPoint.dataset.openReflexPoint);
    if (point) {
      state.reflexDomain = point.domain;
      state.selectedReflexPoint = point.id;
      setView("reflexology");
    }
  }

  const showReflexOnBody = event.target.closest("[data-show-reflex-on-body]");
  if (showReflexOnBody) {
    const domain = showReflexOnBody.dataset.showReflexOnBody;
    state.bodyPointLayers.add(domain);
    const point = atlas.reflexologyAtlas.points.find((item) => item.domain === domain);
    if (point) state.selectedReflexPoint = point.id;
    state.bodyFocusType = "reflex";
    setView("body");
  }

  const bodyIndexTab = event.target.closest("[data-body-index-tab]");
  if (bodyIndexTab) {
    state.bodyStudyIndexTab = bodyIndexTab.dataset.bodyIndexTab;
    renderHeartstoneBody();
  }

  const bodyIndexMaster = event.target.closest("[data-body-index-master]");
  if (bodyIndexMaster) {
    state.masterIndexQuery = bodyIndexMaster.dataset.bodyIndexMaster;
    state.masterIndexLetter = "all";
    setView("master-index");
  }

  const bodyIndexMeridian = event.target.closest("[data-body-index-meridian]");
  if (bodyIndexMeridian) {
    const name = bodyIndexMeridian.dataset.bodyIndexMeridian;
    markBodyCustom();
    setBodyMeridians([name]);
    state.selectedBodyMeridian = name;
    state.bodyFocusType = "meridian";
    if (state.view === "body") render();
    else setView("body");
  }

  const bodyIndexPoint = event.target.closest("[data-body-index-point]");
  if (bodyIndexPoint) {
    const point = atlas.reflexologyAtlas.points.find((item) => item.id === bodyIndexPoint.dataset.bodyIndexPoint);
    if (point) {
      markBodyCustom();
      const meridianName = bodyPointMeridianName(point);
      if (meridianName) setBodyMeridians([meridianName]);
      state.bodyPointLayers.add(point.domain);
      state.selectedReflexPoint = point.id;
      state.bodyFocusType = "reflex";
      if (state.view === "body") render();
      else setView("body");
    }
  }

  const bodyIndexPointAtlas = event.target.closest("[data-body-index-point-atlas]");
  if (bodyIndexPointAtlas) {
    const point = atlas.reflexologyAtlas.points.find((item) => item.id === bodyIndexPointAtlas.dataset.bodyIndexPointAtlas);
    if (point) {
      state.reflexDomain = point.domain;
      state.selectedReflexPoint = point.id;
      setView("reflexology");
    }
  }

  const bodyIndexDomain = event.target.closest("[data-body-index-domain]");
  if (bodyIndexDomain) {
    const domain = bodyIndexDomain.dataset.bodyIndexDomain;
    markBodyCustom();
    state.bodyPointLayers.add(domain);
    const point = atlas.reflexologyAtlas.points.find((item) => item.domain === domain);
    if (point) state.selectedReflexPoint = point.id;
    state.bodyFocusType = "reflex";
    if (state.view === "body") render();
    else setView("body");
  }

  const bodyIndexDomainAtlas = event.target.closest("[data-body-index-domain-atlas]");
  if (bodyIndexDomainAtlas) {
    state.reflexDomain = bodyIndexDomainAtlas.dataset.bodyIndexDomainAtlas;
    const point = atlas.reflexologyAtlas.points.find((item) => item.domain === state.reflexDomain);
    if (point) state.selectedReflexPoint = point.id;
    setView("reflexology");
  }

  const bodyIndexVessel = event.target.closest("[data-body-index-vessel]");
  if (bodyIndexVessel) {
    markBodyCustom();
    const vesselId = bodyIndexVessel.dataset.bodyIndexVessel;
    state.bodyCentralVessels.add(vesselId);
    state.selectedBodyVessel = vesselId;
    state.bodyFocusType = "vessel";
    if (state.view === "body") render();
    else setView("body");
  }

  const bodyIndexMineral = event.target.closest("[data-body-index-mineral]");
  if (bodyIndexMineral) {
    const mineral = lapidisMineralById(bodyIndexMineral.dataset.bodyIndexMineral);
    if (mineral) {
      markBodyCustom();
      const meridianName = bodyIndexMineral.dataset.bodyIndexMineralMeridian || mineral.correspondences.meridians[0];
      setBodyMeridians(meridianName ? [meridianName] : mineral.correspondences.meridians);
      state.bodyMineralsVisible = true;
      state.bodyMineralDensity = "full";
      state.selectedBodyMineral = mineral.id;
      state.bodyFocusType = "mineral";
      if (state.view === "body") render();
      else setView("body");
    }
  }

  const bodyIndexOpenMineral = event.target.closest("[data-body-index-open-mineral]");
  if (bodyIndexOpenMineral) {
    const mineral = lapidisMineralById(bodyIndexOpenMineral.dataset.bodyIndexOpenMineral);
    if (mineral) {
      state.selectedLapidisMineral = mineral.id;
      state.lapidisView = "library";
      setView("lapidis");
    }
  }

  const bodyIndexOil = event.target.closest("[data-body-index-oil]");
  if (bodyIndexOil) {
    state.selectedOilProfile = bodyIndexOil.dataset.bodyIndexOil;
    setView("oils");
  }

  const lapidisMineralButton = event.target.closest("[data-lapidis-mineral]");
  if (lapidisMineralButton) {
    state.selectedLapidisMineral = lapidisMineralButton.dataset.lapidisMineral;
    render();
  }

  if (event.target.closest(".mineral-immersion-control[data-mineral-immersion]")) {
    const modes = ["tile", "card", "world"];
    state.mineralImmersionMode = modes[(modes.indexOf(state.mineralImmersionMode) + 1) % modes.length];
    renderLapidisDetail();
  }

  const mineralDepthButton = event.target.closest("[data-mineral-depth]");
  if (mineralDepthButton) {
    state.mineralDescriptionDepth = mineralDepthButton.dataset.mineralDepth;
    render();
  }

  const lapidisViewButton = event.target.closest("[data-lapidis-view]");
  if (lapidisViewButton) {
    state.lapidisView = lapidisViewButton.dataset.lapidisView;
    if (["globe", "arizona", "color-field", "journeys"].includes(state.lapidisView)) window.history.replaceState(null, "", `#${state.lapidisView}`);
    render();
  }

  const mineralFieldFamilyButton = event.target.closest("[data-mineral-field-family]");
  if (mineralFieldFamilyButton) {
    const family = mineralFieldFamilyButton.dataset.mineralFieldFamily;
    if (state.mineralFieldFamilies.has(family)) state.mineralFieldFamilies.delete(family);
    else state.mineralFieldFamilies.add(family);
    renderMineralColorField();
  }

  const mineralFieldZoomButton = event.target.closest("[data-mineral-field-zoom]");
  if (mineralFieldZoomButton) {
    state.mineralFieldZoom = mineralFieldZoomButton.dataset.mineralFieldZoom;
    renderMineralColorField();
  }

  const mineralFieldOrderButton = event.target.closest("[data-mineral-field-order]");
  if (mineralFieldOrderButton) {
    state.mineralFieldOrder = mineralFieldOrderButton.dataset.mineralFieldOrder;
    renderMineralColorField();
  }

  if (event.target.closest("[data-mineral-field-clear]")) {
    state.mineralFieldFamilies.clear();
    state.mineralFieldQuery = "";
    renderMineralColorField();
  }

  const mineralFieldTile = event.target.closest("[data-mineral-field-mineral]");
  if (mineralFieldTile) {
    state.selectedLapidisMineral = mineralFieldTile.dataset.mineralFieldMineral;
    renderMineralColorField();
    $("#mineral-field-inspector").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const mineralFieldLibrary = event.target.closest("[data-mineral-field-open-library]");
  if (mineralFieldLibrary) {
    state.selectedLapidisMineral = mineralFieldLibrary.dataset.mineralFieldOpenLibrary;
    state.lapidisView = "library";
    window.history.replaceState(null, "", "#lapidis");
    render();
  }

  const journeyStation = event.target.closest("[data-journey-station]");
  if (journeyStation) {
    const station = journeyStation.dataset.journeyStation;
    if (state.alexandriteJourney.has(station)) state.alexandriteJourney.delete(station);
    else state.alexandriteJourney.add(station);
    saveJourneyAndSuit();
    renderLapidisJourney();
  }

  const specimenStage = event.target.closest("[data-specimen-stage]");
  if (specimenStage) {
    state.alexandriteSpecimenStage = specimenStage.dataset.specimenStage;
    renderLapidisJourney();
  }

  const specimenRemember = event.target.closest("[data-specimen-stage-remember]");
  if (specimenRemember) {
    const stage = specimenRemember.dataset.specimenStageRemember;
    if (state.alexandriteSpecimenLadder.has(stage)) state.alexandriteSpecimenLadder.delete(stage);
    else state.alexandriteSpecimenLadder.add(stage);
    saveJourneyAndSuit();
    renderLapidisJourney();
  }

  const arizonaPilotButton = event.target.closest("[data-arizona-pilot]");
  if (arizonaPilotButton) {
    const id = arizonaPilotButton.dataset.arizonaPilot;
    state.arizonaPilotMessage = "";
    if (state.arizonaPilotIds.has(id)) {
      state.arizonaPilotIds.delete(id);
    } else if (state.arizonaPilotIds.size < 12) {
      state.arizonaPilotIds.add(id);
    } else {
      state.arizonaPilotMessage = "The twelve places are full. Remove one before choosing another.";
    }
    saveArizonaPilot();
    render();
  }

  const arizonaPilotRemove = event.target.closest("[data-arizona-pilot-remove]");
  if (arizonaPilotRemove) {
    state.arizonaPilotIds.delete(arizonaPilotRemove.dataset.arizonaPilotRemove);
    state.arizonaPilotMessage = "";
    saveArizonaPilot();
    render();
  }

  const arizonaPilotClear = event.target.closest("[data-arizona-pilot-clear]");
  if (arizonaPilotClear) {
    state.arizonaPilotIds.clear();
    state.arizonaPilotMessage = "The pilot field is open again.";
    saveArizonaPilot();
    render();
  }

  const arizonaMineralButton = event.target.closest("[data-arizona-mineral]");
  if (arizonaMineralButton) {
    state.selectedLapidisMineral = arizonaMineralButton.dataset.arizonaMineral;
    state.lapidisView = "library";
    render();
  }

  const batchMineralButton = event.target.closest("[data-batch-mineral]");
  if (batchMineralButton) {
    state.selectedLapidisMineral = batchMineralButton.dataset.batchMineral;
    state.lapidisView = "library";
    render();
  }

  const reflexDomainButton = event.target.closest("[data-reflex-domain]");
  if (reflexDomainButton) {
    state.reflexDomain = reflexDomainButton.dataset.reflexDomain;
    state.selectedReflexPoint = atlas.reflexologyAtlas.points.find((point) => point.domain === state.reflexDomain)?.id || state.selectedReflexPoint;
    render();
  }

  const reflexDisplayButton = event.target.closest("[data-reflex-display]");
  if (reflexDisplayButton) {
    state.reflexDisplay = reflexDisplayButton.dataset.reflexDisplay;
    render();
  }

  const reflexPathButton = event.target.closest("[data-reflex-path]");
  if (reflexPathButton) {
    state.reflexPathMode = reflexPathButton.dataset.reflexPath;
    render();
  }

  const reflexDepthButton = event.target.closest("[data-reflex-depth]");
  if (reflexDepthButton) {
    state.reflexProfileDepth = reflexDepthButton.dataset.reflexDepth;
    render();
  }

  const reflexPointButton = event.target.closest("[data-reflex-point]");
  if (reflexPointButton) {
    state.selectedReflexPoint = reflexPointButton.dataset.reflexPoint;
    render();
  }

  const oilTermButton = event.target.closest("[data-oil-term]");
  if (oilTermButton) {
    state.query = oilTermButton.dataset.oilTerm;
    $("#atlas-search").value = state.query;
    setView("explorer");
  }

  const oilProfileButton = event.target.closest("[data-oil-profile]");
  if (oilProfileButton) {
    state.selectedOilProfile = oilProfileButton.dataset.oilProfile;
    renderHolyOilRoom();
    $("#oil-encyclopedia-detail").scrollIntoView({ behavior: "smooth", block: "center" });
  }


  const heartPulseDepthButton = event.target.closest("[data-heart-pulse-depth]");
  if (heartPulseDepthButton) {
    state.heartPulseDepth = heartPulseDepthButton.dataset.heartPulseDepth;
    renderHeartDetail();
  }

  const heartSectionButton = event.target.closest("[data-heart-section]");
  if (heartSectionButton) {
    state.selectedHeartSection = heartSectionButton.dataset.heartSection;
    render();
  }

  const randomButton = event.target.closest("#lapidis-random");
  if (randomButton) {
    let pool = filteredLapidisMinerals();
    if (!pool.length) {
      state.query = "";
      $("#atlas-search").value = "";
      state.lapidisFilters = { classGroup: "all", crystalSystem: "all", element: "all", hardness: "all", color: "" };
      pool = atlas.lapidis.minerals;
    }
    const randomMineral = pool[Math.floor(Math.random() * pool.length)];
    state.selectedLapidisMineral = randomMineral.id;
    setView("lapidis");
  }

  const worldMapButton = event.target.closest("[data-world-map-view]");
  if (worldMapButton) {
    const lapidisView = worldMapButton.dataset.worldMapLapidisView;
    if (lapidisView) state.lapidisView = lapidisView;
    setView(worldMapButton.dataset.worldMapView);
    return;
  }

  const resultButton = event.target.closest("[data-result-index]");
  if (resultButton) {
    const item = $("#explorer-results")._items?.[Number(resultButton.dataset.resultIndex)];
    if (item?.select) item.select();
    if (item?.jump) setView(item.jump);
  }

  const indexActionButton = event.target.closest("[data-index-action]");
  if (indexActionButton) {
    const entry = masterIndexFindEntry(indexActionButton.dataset.indexActionTerm);
    if (entry) openMasterIndexAction(indexActionButton.dataset.indexAction, entry);
    return;
  }

  const indexPageButton = event.target.closest("[data-index-page]");
  if(indexPageButton){masterIndexPage=Math.max(0,masterIndexPage+Number(indexPageButton.dataset.indexPage));renderMasterIndex();return;}
  const indexTermButton = event.target.closest("[data-index-term]");
  if (indexTermButton) {
    state.selectedMasterIndexTerm = indexTermButton.dataset.indexTerm;
    renderMasterIndex();
    return;
  }

  const indexCategoryButton = event.target.closest("[data-index-category]");
  if (indexCategoryButton) {
    state.masterIndexCategory = indexCategoryButton.dataset.indexCategory;
    state.masterIndexLetter = "all";
    renderMasterIndex();
    return;
  }

  const indexLetterButton = event.target.closest("[data-index-letter]");
  if (indexLetterButton) {
    state.masterIndexLetter = indexLetterButton.dataset.indexLetter;
    state.masterIndexQuery = "";
    const masterSearch = $("#master-index-search");
    if (masterSearch) masterSearch.value = "";
    renderMasterIndex();
  }

  if (event.target.closest("[data-clear-search]")) {
    state.query = "";
    $("#atlas-search").value = "";
    render();
  }

  const bodyStage = event.target.closest("#heartstone-body-stage");
  const bodyInteractive = event.target.closest("[data-body-path], [data-body-mineral], [data-body-vessel], [data-body-reflex]");
  if (bodyStage && !bodyInteractive) {
    const focusX = Number(bodyStage.dataset.focusX);
    const focusY = Number(bodyStage.dataset.focusY);
    if (Number.isFinite(focusX) && Number.isFinite(focusY)) state.bodyZoomCenter = { x: focusX, y: focusY };
    state.bodyZoomLevel = state.bodyZoomLevel >= 2 ? 0 : state.bodyZoomLevel + 1;
    if (state.bodyZoomLevel === 0) state.bodyZoomCenter = { x: 200, y: 350 };
    render();
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.matches("#first-breath-memory-form")) {
    event.preventDefault();
    const memory = window.FIRST_BREATH_MEMORY;
    const form = event.target;
    const consent = $("#first-breath-memory-consent");
    const save = form.querySelector("[data-first-breath-memory-save]");
    if (!memory) {
      updateFirstBreathMemoryStatus("Guide Memory module is unavailable. Nothing was saved.");
      return;
    }
    if (!consent?.checked) {
      updateFirstBreathMemoryStatus("Save stopped: choose the local-storage consent checkbox first. Nothing was saved.");
      consent?.focus();
      return;
    }
    const editingId = $("#first-breath-memory-id")?.value || "";
    consent.checked = false;
    if (save) save.disabled = true;
    memory.saveMemory({
      id: editingId,
      title: $("#first-breath-memory-title-input")?.value || "",
      text: $("#first-breath-memory-text")?.value || ""
    }, { consent: true })
      .then((saved) => {
        resetFirstBreathMemoryForm();
        firstBreathMemoryEditReturnFocus = null;
        updateFirstBreathMemoryStatus(`${editingId ? "Updated" : "Saved"} "${saved.title}" in this browser only. No AI request was made.`);
        return refreshFirstBreathMemoryList();
      })
      .catch((error) => {
        if (consent) consent.checked = false;
        updateFirstBreathMemoryStatus(`Save stopped: ${error.message} Nothing was saved or sent.`);
      })
      .finally(() => { if (save?.isConnected) save.disabled = false; });
    return;
  }
  if (!event.target.matches("#first-breath-daily-form")) return;
  event.preventDefault();
  if (state.firstBreathDailySaving) return;
  const daily = window.FIRST_BREATH_DAILY;
  if (!daily) {
    updateFirstBreathDailyMessage("Daily Practice module is unavailable.");
    return;
  }
  let entry;
  try {
    entry = collectFirstBreathDailyForm(event.target);
  } catch (error) {
    updateFirstBreathDailyMessage(`Entry stopped: ${error.message}`);
    return;
  }
  const autoChoices = { enabled: event.target.elements.autoTerra?.checked === true, includeJournalHistory: event.target.elements.autoTerraHistory?.checked === true, includeBodySignal: event.target.elements.autoTerraBody?.checked === true, includeCorrespondence: event.target.elements.autoTerraCorrespondence?.checked === true, includeBodyStudy: event.target.elements.autoTerraBodyStudy?.checked === true, includePersonalMemory: event.target.elements.autoTerraPersonalMemory?.checked === true, includePulseStudy: event.target.elements.autoTerraPulseStudy?.checked === true, mode: "simple" };
  let cloudConfirmed = false;
  state.firstBreathDailySaving = true;
  daily.saveEntry(entry)
    .then((saved) => {
      state.firstBreathAutoStatus = "";
      state.firstBreathAutoResponse = "";
      state.firstBreathAutoJobId = "";
      resetFirstBreathGuideReflection();
      state.firstBreathDailyLastEntry = saved;
      return syncFullFirstBreathJourneyEntry(saved)
        .then(() => {
          cloudConfirmed = true;
          updateFirstBreathDailyMessage("Daily Breath entry saved locally and synchronized to the full local shared Journey Ledger. Triune blessing received.");
        })
        .catch(() => {
          updateFirstBreathDailyMessage("Daily Breath entry saved locally. The full local shared Journey Ledger is unavailable; Triune blessing received.");
        })
        .then(() => {
          renderFirstBreathDailyPractice(daily.currentRay(window.FIRST_BREATH_GATEWAY));
          if (autoChoices.enabled && cloudConfirmed) return startAutomaticTerraJob(saved, autoChoices);
          if (autoChoices.enabled) { state.firstBreathAutoStatus = "Automatic Svobo-Guide request was not started because cloud save was not confirmed."; renderFirstBreathDailyPractice(daily.currentRay(window.FIRST_BREATH_GATEWAY)); }
        });
    })
    .catch((error) => updateFirstBreathDailyMessage(`Save stopped: ${error.message}`))
    .finally(() => { state.firstBreathDailySaving = false; });
});

document.addEventListener("input", (event) => {
  if (event.target.matches('#first-breath-daily-form input[name="energyLevel"]')) {
    const readout = $("#daily-energy-readout");
    if (readout) readout.textContent = event.target.value;
  }
  if (event.target.matches("#daily-resonance-score")) {
    const daily = window.FIRST_BREATH_DAILY;
    const score = Number(event.target.value);
    const readout = $("#daily-resonance-readout");
    const category = $("#daily-resonance-category");
    if (readout) readout.textContent = String(score);
    if (daily && category) category.value = daily.categoryForScore(score).id;
  }
});

document.addEventListener("pointermove", (event) => {
  const stage = event.target.closest?.("#heartstone-body-stage");
  if (!stage) return;
  const svg = stage.querySelector("svg");
  const lens = stage.querySelector(".body-hover-lens");
  if (!svg || !lens) return;
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  const matrix = svg.getScreenCTM();
  if (!matrix) return;
  const local = point.matrixTransform(matrix.inverse());
  const stageRect = stage.getBoundingClientRect();
  const svgRect = svg.getBoundingClientRect();
  const viewBox = svg.viewBox.baseVal;
  const lensX = svgRect.left - stageRect.left + ((local.x - viewBox.x) / viewBox.width) * svgRect.width;
  const lensY = svgRect.top - stageRect.top + ((local.y - viewBox.y) / viewBox.height) * svgRect.height;
  const cssScaleX = stageRect.width ? stage.offsetWidth / stageRect.width : 1;
  const cssScaleY = stageRect.height ? stage.offsetHeight / stageRect.height : 1;
  stage.dataset.focusX = String(Math.max(0, Math.min(400, local.x)));
  stage.dataset.focusY = String(Math.max(0, Math.min(700, local.y)));
  lens.style.left = `${Math.max(0, Math.min(stage.offsetWidth, lensX * cssScaleX))}px`;
  lens.style.top = `${Math.max(0, Math.min(stage.offsetHeight, lensY * cssScaleY))}px`;
  lens.classList.add("is-visible");
});

document.addEventListener("pointerout", (event) => {
  const stage = event.target.closest?.("#heartstone-body-stage");
  if (!stage || stage.contains(event.relatedTarget)) return;
  stage.querySelector(".body-hover-lens")?.classList.remove("is-visible");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.heartMatrixFocus) {
    state.heartMatrixFocus = false;
    document.body.classList.remove("heart-matrix-focus");
    render();
    return;
  }
  if (!['Enter', ' '].includes(event.key)) return;
  const interactiveMapTarget = event.target.closest?.('[data-body-path], [data-body-mineral], [data-body-vessel], [data-body-reflex], [data-reflex-point]');
  if (!interactiveMapTarget) return;
  event.preventDefault();
  interactiveMapTarget.click();
});

$("#atlas-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = $("#atlas-search").value.trim();
  setView("explorer");
});

$("#atlas-search-clear").addEventListener("click", () => {
  state.query = "";
  $("#atlas-search").value = "";
  render();
});

[
  ["#heart-category-filter", "category"],
  ["#heart-trinity-filter", "trinity"],
  ["#heart-ray-filter", "ray"],
  ["#heart-rank-filter", "rank"],
  ["#heart-oddball-filter", "oddball"],
  ["#lapidis-class-filter", "classGroup"],
  ["#lapidis-system-filter", "crystalSystem"],
  ["#lapidis-element-filter", "element"],
  ["#lapidis-hardness-filter", "hardness"]
].forEach(([selector, key]) => {
  $(selector).addEventListener("change", (event) => {
    if (key in state.heartFilters) state.heartFilters[key] = event.target.value;
    else state.lapidisFilters[key] = event.target.value;
    render();
  });
});

$("#lapidis-color-filter").addEventListener("input", (event) => {
  state.lapidisFilters.color = event.target.value;
  render();
});

$("#mineral-field-search").addEventListener("input", (event) => {
  state.mineralFieldQuery = event.target.value;
  renderMineralColorField();
});

$("#crystal-suit-atelier").addEventListener("change", (event) => {
  const select = event.target.closest("[data-suit-choice]");
  if (!select) return;
  state.suitChoices[select.dataset.suitChoice] = select.value;
  saveJourneyAndSuit();
  renderLapidisJourney();
});

$("#master-index-search").addEventListener("input", (event) => {
  state.masterIndexQuery = event.target.value;
  state.masterIndexLetter = "all";
  renderMasterIndex();
});

function openMasterIndexAction(action, entry) {
  if(action === "reflex-study" && entry.reflexTarget){window.SVO_REFLEX_STUDY.open(entry.reflexTarget.tab,{id:entry.reflexTarget.id});return;}
  if(action === "realm-study" && entry.realmTarget){window.SVO_REALM_CONNECTIONS.openStudy(entry.realmTarget);return;}
  if(action === "standalone-realm" && (entry.realmTarget||entry.journeyTarget)){window.SVO_REALM_CONNECTIONS.openJourney(entry.realmTarget||entry.journeyTarget);return;}
  if(action === "viewer-instrument" && entry.destinationTarget) {window.SVO_DESTINATIONS.open(entry.destinationTarget);return;}
  if(action === "living-study" && entry.livingTarget) {window.SVO_LIVING.open(entry.livingTarget.kind,entry.livingTarget.id);return;}
  if(action === "somatic-study" && entry.somaticStudyTarget) {window.SVO_SOMATIC_STUDY.open(entry.somaticStudyTarget);return;}
  if(action === "native-anatomy" && entry.bodyStudyTarget) {window.SVO_BODY3D.openStudy(entry.bodyStudyTarget);return;}
  if(action === "rainbow-study" && entry.rainbowTarget) {window.SVO_RAINBOW.open(entry.rainbowTarget); return;}
  if (action === "classroom-term" && entry.classroomTarget) {
    window.SVO_CLASSROOM_EXPANSION.navigate("#classroom/"+entry.classroomTarget.room,entry.classroomTarget.term); return;
  }
  if (action === "temple-study" && entry.templeTarget) {
    window.SVO_TEMPLE.select(entry.templeTarget.kind, entry.templeTarget.id); setView("periodic"); return;
  }
  if(action === "aroma-constituent" && entry.aromaConstituentTarget){window.SVO_AROMA_CONSTITUENTS.select(entry.aromaConstituentTarget);return;}
  if (action === "botanical-study" && entry.botanyTarget) { window.SVO_TEMPLE.botSelect(entry.botanyTarget.kind, entry.botanyTarget.id); return; }
  state.selectedMasterIndexTerm = entry.term;
  if (action === "body-time-study" && entry.studyTarget) {
    const target = entry.studyTarget;
    if (target.breath) window.SVO_COSMIC_CLOCK.ui.selected = target.breath;
    if (target.chakra && chakraById(target.chakra)) state.selectedChakra = target.chakra;
    if (["cosmic-clock", "chakras", "northstar", "heartfield"].includes(target.view)) setView(target.view);
    if (target.categoryAnchor || target.pulseAnchor) { const el=document.getElementById(target.categoryAnchor?"hf-category-"+target.categoryAnchor:"hf-pulse-"+target.pulseAnchor);let parent=el;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}el?.scrollIntoView({block:"center"}); }
    if (target.timeAnchor) { const el=document.getElementById(target.timeAnchor); const details=el?.closest("details"); if(details)details.open=true; el?.scrollIntoView({behavior:"smooth",block:"center"}); }
    return;
  }
  if (action === "explorer") {
    if(window.SVO_RAINBOW) { window.SVO_RAINBOW.openTerm(entry.term); return; }
    state.query = entry.term;
    const atlasSearch = $("#atlas-search");
    if (atlasSearch) atlasSearch.value = state.query;
    setView("explorer");
    return;
  }
  if (action === "lapidis") {
    const mineral = indexedMineral(entry);
    if (!mineral) return;
    state.selectedLapidisMineral = mineral.id;
    state.lapidisView = "library";
    setView("lapidis");
    return;
  }
  if (action === "field") {
    const element = indexedElement(entry);
    if (!element) return;
    state.selectedElement = element.name;
    state.selectedElementBridge = null;
    setView("field");
    return;
  }
  if (action === "body-meridian") {
    const meridian = indexedMeridian(entry);
    if (!meridian) return;
    setBodyMeridians([meridian.name]);
    state.selectedBodyMeridian = meridian.name;
    state.bodyFocusType = "meridian";
    setView("body");
    return;
  }
  if (action === "body-point") {
    const point = indexedPoint(entry);
    if (!point) return;
    state.bodyPointLayers.add(point.domain);
    state.selectedReflexPoint = point.id;
    state.bodyFocusType = "reflex";
    setView("body");
    return;
  }
  if (action === "reflexology") {
    const point = indexedPoint(entry);
    if (!point) return;
    state.reflexDomain = point.domain;
    state.selectedReflexPoint = point.id;
    setView("reflexology");
    return;
  }
  if (action === "oils") {
    const oil = indexedOil(entry);
    if (!oil) return;
    if (oil.profile) state.selectedOilProfile = oil.profile.id;
    state.oilProfileQuery = entry.term;
    setView("oils");
    return;
  }
  if (action === "heartfield") {
    const target = indexedHeartTarget(entry);
    if (!target) return;
    if (target.sectionId) state.selectedHeartSection = target.sectionId;
    setView("heartfield");
  }
}

$("#oil-encyclopedia-search").addEventListener("input", (event) => {
  state.oilProfileQuery = event.target.value;
  if(window.SVO_OIL_STUDY) window.SVO_OIL_STUDY.setQuery(event.target.value); else renderHolyOilRoom();
});

function bootFromHash() {
  const requested = window.location.hash.replace("#", "");
  if (requested === "classroom/history") {
    state.view = "classroom";
    window.SVOBODAVERSE_CLASSROOM_APP?.openHistory({ updateHash: false });
    $$(".tab-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === "classroom"));
    $$('[data-view-panel]').forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === "classroom"));
    return;
  }
  const classroomHistoryRoute = requested.match(/^classroom\/history\/([a-z0-9-]+)$/);
  if (classroomHistoryRoute && window.SVOBODAVERSE_CLASSROOM_HISTORY?.recordById?.[classroomHistoryRoute[1]]) {
    state.view = "classroom";
    window.SVOBODAVERSE_CLASSROOM_APP?.openHistoryRecord(classroomHistoryRoute[1], { updateHash: false });
    $$(".tab-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === "classroom"));
    $$('[data-view-panel]').forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === "classroom"));
    return;
  }
  if (requested === "classroom/guide") {
    state.view = "classroom";
    window.SVOBODAVERSE_CLASSROOM_APP?.openGuide({ updateHash: false });
    $$(".tab-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === "classroom"));
    $$('[data-view-panel]').forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === "classroom"));
    return;
  }
  const classroomGuideRoute = requested.match(/^classroom\/guide\/([a-z0-9-]+)$/);
  if (classroomGuideRoute && window.SVOBODAVERSE_CLASSROOM_GUIDE?.articleById?.[classroomGuideRoute[1]]) {
    state.view = "classroom";
    window.SVOBODAVERSE_CLASSROOM_APP?.openGuideArticle(classroomGuideRoute[1], { updateHash: false });
    $$(".tab-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === "classroom"));
    $$('[data-view-panel]').forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === "classroom"));
    return;
  }
  const classroomRoute = requested.match(/^classroom\/([a-z0-9-]+)$/);
  if (classroomRoute) {
    const chamber = window.SVOBODAVERSE_CLASSROOM?.getChamber(classroomRoute[1]);
    if (chamber) {
      state.view = "classroom";
      window.SVOBODAVERSE_CLASSROOM_APP?.selectChamber(chamber.id, { updateHash: false });
      $$(".tab-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === "classroom"));
      $$("[data-view-panel]").forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === "classroom"));
      return;
    }
  }
  const routeAlias = requested === "index" ? "master-index" : requested;
  if (["arizona", "globe", "color-field", "journeys"].includes(routeAlias)) {
    state.view = "lapidis";
    state.lapidisView = routeAlias;
    $$(".tab-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === "lapidis"));
    $$('[data-view-panel]').forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === "lapidis"));
    return;
  }
  const initial = routeAlias === "elements" ? "field" : routeAlias === "minerals" ? "lapidis" : routeAlias;
  if (["home", "classroom", "matrix", "firstbreath", "field", "periodic", "plants", "heartfield", "meridians", "cosmic-clock", "body", "reflexology", "lapidis", "oils", "twelve", "northstar", "chakras", "master-index", "explorer", "structures", "chromophores", "phenomenal", "refraction", "gem-cuts", "remote-sensing", "earth-processes", "totems", "animal-kingdom", "image-studio", "star-lab", "audit-trail", "realm-observatory", "viewer-hub", "field-lens"].includes(initial)) {
    state.view = initial;
    $$(".tab-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === initial));
    $$("[data-view-panel]").forEach((panel) => panel.classList.toggle("is-active", panel.dataset.viewPanel === initial));
  }
}

function renderSvobodexBridgeArrival() {
  const notice = $("#svobodex-bridge-arrival");
  const firstBreathLink = $("#first-breath-standalone-link");
  if (!notice) return;
  const params = new URLSearchParams(window.location.search);
  const hearth = params.get("hearth");
  const room = params.get("room");
  const validArrival = params.get("from") === "svobodex"
    && /^(0[1-9]|1[0-2])$/.test(hearth || "")
    && room
    && room.length <= 80;
  if (!validArrival) {
    notice.hidden = true;
    return;
  }
  notice.textContent = `Arrived from SvobodeX · ${hearth} / ${room}. No notes, journal entries, or private family data were transferred.`;
  notice.hidden = false;
  if (firstBreathLink) {
    firstBreathLink.href = `/first-breath/?${new URLSearchParams({ from: "svobodex", hearth, room }).toString()}`;
  }
}

let atlasClockPlacementFrame = 0;

bootFromHash();
renderSvobodexBridgeArrival();
updateAtlasNowClock();
render();

const firstBreathMemoryDisclosure = $("#first-breath-memory-disclosure");
if (firstBreathMemoryDisclosure) {
  firstBreathMemoryDisclosure.addEventListener("toggle", () => {
    if (firstBreathMemoryDisclosure.open) refreshFirstBreathMemoryList();
  });
}

if ("IntersectionObserver" in window) {
  const bodyStage = $("#heartstone-body-stage");
  if (bodyStage) {
    new IntersectionObserver((entries) => {
      bodyStage.classList.toggle("is-paused", !entries[0]?.isIntersecting);
    }, { rootMargin: "160px" }).observe(bodyStage);
  }
}

function updateMeridianClockNow(hour, minute, second) {
  const activeName = currentQiMeridian(hour);
  const activeMeridian = meridianByName(activeName);
  const clock = $("#meridian-clock");
  if (!clock) return;
  clock.querySelectorAll("[data-meridian]").forEach((node) => node.classList.toggle("is-current", node.dataset.meridian === activeName));
  const timeNode = $("#qi-current-time");
  const meridianNode = $("#qi-current-meridian");
  const elementNode = $("#qi-current-element");
  if (timeNode) timeNode.textContent = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  if (meridianNode) meridianNode.textContent = activeName;
  if (elementNode) elementNode.textContent = state.meridianClockMode === "digital" ? activeMeridian?.element || "" : `${activeMeridian?.element || ""} / Phoenix`;
  const hourHand = $("#qi-hour-hand");
  const minuteHand = $("#qi-minute-hand");
  const secondHand = $("#qi-second-hand");
  const meridianPointer = $("#qi-meridian-pointer");
  const activeIndex = Math.max(0, QI_CLOCK_ORDER.indexOf(activeName));
  if (hourHand) hourHand.style.transform = `translateX(-50%) rotate(${hour % 12 * 30 + minute * 0.5}deg)`;
  if (minuteHand) minuteHand.style.transform = `translateX(-50%) rotate(${minute * 6 + second * 0.1}deg)`;
  if (secondHand) secondHand.style.transform = `translateX(-50%) rotate(${second * 6}deg)`;
  if (meridianPointer) meridianPointer.style.transform = `translateX(-50%) rotate(${activeIndex * 30}deg)`;
}

function scheduleAtlasClockPlacement() {
  if (atlasClockPlacementFrame) return;
  atlasClockPlacementFrame = window.requestAnimationFrame(() => {
    atlasClockPlacementFrame = 0;
    placeAtlasNowClock();
  });
}

function placeAtlasNowClock() {
  const clock = $(".atlas-now-clock");
  if (!clock) return;
  const width = clock.offsetWidth || 145;
  const height = clock.offsetHeight || 42;
  const gap = 12;
  const candidates = [
    ["bottom-right", innerWidth - width - gap, innerHeight - height - gap, 0],
    ["bottom-left", gap, innerHeight - height - gap, 12],
    ["top-left", gap, gap, 2200],
    ["top-right", innerWidth - width - gap, gap, 2400]
  ];
  const controls = $$('button:not([hidden]), input:not([hidden]), select:not([hidden]), .ui-scale-control').filter((node) => {
    if (node.closest(".atlas-now-clock")) return false;
    // Reject hidden/offscreen geometry before the more expensive style lookup.
    if(node.closest('[data-view-panel]:not(.is-active),[hidden]')) return false;
    const rect = node.getBoundingClientRect();
    if(rect.width<=0||rect.height<=0||rect.bottom<=0||rect.top>=innerHeight) return false;
    const style = getComputedStyle(node);
    return style.visibility !== "hidden" && style.display !== "none";
  });
  const scored = candidates.map(([corner, left, top, penalty]) => {
    const right = left + width;
    const bottom = top + height;
    const overlap = controls.reduce((sum, node) => {
      const rect = node.getBoundingClientRect();
      const overlapWidth = Math.max(0, Math.min(right, rect.right) - Math.max(left, rect.left));
      const overlapHeight = Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top));
      return sum + overlapWidth * overlapHeight;
    }, 0);
    return { corner, score: overlap + penalty };
  }).sort((left, right) => left.score - right.score);
  clock.dataset.corner = scored[0].corner;
}

function updateAtlasNowClock() {
  const parts = phoenixTimeParts();
  const hour = Number(parts.hour) % 24;
  const minute = Number(parts.minute);
  const second = Number(parts.second);
  $("#atlas-current-time").textContent = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
  $("#atlas-current-date").textContent = `${parts.weekday}, ${parts.month} ${parts.day} / Phoenix MST`;
  $(".atlas-now-clock")?.setAttribute("aria-label", `Current Phoenix time ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`);
  $("#atlas-hour-hand").style.transform = `translateX(-50%) rotate(${hour % 12 * 30 + minute * 0.5}deg)`;
  $("#atlas-minute-hand").style.transform = `translateX(-50%) rotate(${minute * 6 + second * 0.1}deg)`;
  $("#atlas-second-hand").style.transform = `translateX(-50%) rotate(${second * 6}deg)`;
  updateMeridianClockNow(hour, minute, second);
}

window.setInterval(updateAtlasNowClock, 1000);
window.addEventListener("scroll", scheduleAtlasClockPlacement, { passive: true });
window.addEventListener("resize", scheduleAtlasClockPlacement, { passive: true });
scheduleAtlasClockPlacement();
window.history.scrollRestoration = "manual";
window.requestAnimationFrame(() => window.scrollTo(0, 0));
window.addEventListener("load", () => window.setTimeout(() => window.scrollTo(0, 0), 0), { once: true });

window.addEventListener("lapidis-globe-open-mineral", (event) => {
  const mineral = lapidisMineralById(event.detail?.mineralId);
  if (!mineral) return;
  state.globeSelectedMineral = mineral.id;
  renderGlobeMineralDetail();
  $("#globe-mineral-detail").scrollIntoView({ behavior: "smooth", block: "start" });
});

window.addEventListener("svo-temple-navigate", (event) => {
  const d=event.detail||{};
  if(d.view==="field" && elementByName(d.phase)) state.selectedElement=d.phase;
  if(["plants","oils","field","classroom","periodic"].includes(d.view)) setView(d.view);
  if(d.view==="classroom" && d.chamber) window.SVOBODAVERSE_CLASSROOM_APP?.selectChamber(d.chamber);
});
