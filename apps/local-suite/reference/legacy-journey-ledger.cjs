"use strict";

// Local-only Shared Journey Ledger v2.1.0.
// HeartStone and First Breath share user-authorized journey records here.
// Verbatim Guide responses live in a separate local archive so future Guide
// context can use summaries without silently replaying full transcripts.
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");

const SCHEMA_VERSION = "2.1.0";
const TRANSCRIPT_ARCHIVE_SCHEMA_VERSION = "1.0.0";
const ledgerDirectory = process.env.SVOBODAVERSE_SHARED_LEDGER_DIR
  ? path.resolve(process.env.SVOBODAVERSE_SHARED_LEDGER_DIR)
  : path.join(os.homedir(), "Svobodaverse_Shared");
const ledgerPath = path.join(ledgerDirectory, "journey_ledger.json");
const archivePath = path.join(ledgerDirectory, "guide_transcript_archive.json");
const lockPath = path.join(ledgerDirectory, "journey_ledger.lock");
const archiveLockPath = path.join(ledgerDirectory, "guide_transcript_archive.lock");

class LedgerError extends Error {
  constructor(message, status = 503) {
    super(message);
    this.name = "LedgerError";
    this.status = status;
  }
}

function text(value, maximum = 240) {
  return typeof value === "string" ? value.replace(/\u0000/g, "").trim().slice(0, maximum) : "";
}

function number(value, minimum, maximum) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(minimum, Math.min(maximum, parsed)) : null;
}

function list(value, maximumItems, maximumText) {
  return Array.isArray(value)
    ? value.slice(0, maximumItems).map((item) => text(item, maximumText)).filter(Boolean)
    : [];
}

function id(value, prefix = "") {
  const normalized = text(value, 160);
  return normalized && /^[a-zA-Z0-9_-]{8,160}$/.test(normalized) ? normalized : `${prefix}${crypto.randomUUID()}`;
}

function defaultLedger() {
  return {
    schema_version: SCHEMA_VERSION,
    last_written_by: "",
    last_written_at: "",
    canonical_context: {
      ray_day: { name: "", quality: "", color: "", day: "" },
      cosmic_clock_position: "",
      current_global_state: "",
      current_global_state_label: "",
      ascension_spiral_position: "",
      current_pulse_recommendations: [],
      atlas_context: {
        meridian: null,
        selected_pulse: null,
        boundary: "Atlas context is an optional reflective study lens, not medical diagnosis or treatment."
      }
    },
    journey_ledger: {
      entries: [],
      boundary: "User-authorized First Breath journey fields only. Browser data, credentials, unrelated apps, and automatic transcript replay are excluded."
    }
  };
}

function defaultArchive() {
  return {
    archive_schema_version: TRANSCRIPT_ARCHIVE_SCHEMA_VERSION,
    last_written_at: "",
    transcripts: [],
    boundary: "Verbatim First Breath Guide responses are archived locally for review. They are not automatically inserted into future Guide context."
  };
}

function normalizeCanonical(value) {
  const source = value && typeof value === "object" ? value : {};
  const ray = source.ray_day && typeof source.ray_day === "object" ? source.ray_day : {};
  return {
    ray_day: {
      name: text(ray.name, 80), quality: text(ray.quality, 120), color: text(ray.color, 32), day: text(ray.day, 24)
    },
    cosmic_clock_position: text(source.cosmic_clock_position, 160),
    current_global_state: text(source.current_global_state, 24),
    current_global_state_label: text(source.current_global_state_label, 80),
    ascension_spiral_position: text(source.ascension_spiral_position, 40),
    current_pulse_recommendations: list(source.current_pulse_recommendations, 3, 80),
    atlas_context: normalizeAtlasContext(source.atlas_context)
  };
}

function normalizeAtlasContext(value) {
  const source = value && typeof value === "object" ? value : {};
  const meridian = source.meridian && typeof source.meridian === "object" ? source.meridian : null;
  const pulse = source.selected_pulse && typeof source.selected_pulse === "object" ? source.selected_pulse : null;
  return {
    meridian: meridian ? {
      name: text(meridian.name, 80), time_window: text(meridian.time_window, 48), element: text(meridian.element, 48), pair: text(meridian.pair, 80),
      reflection: text(meridian.reflection, 280), boundary: text(meridian.boundary, 280)
    } : null,
    selected_pulse: pulse ? {
      id: text(pulse.id, 120), title: text(pulse.title, 160), short_portrait: text(pulse.short_portrait, 700),
      status: text(pulse.status, 80), source_label: text(pulse.source_label, 120), boundary: text(pulse.boundary, 420), open_path: text(pulse.open_path, 240)
    } : null,
    boundary: text(source.boundary, 280) || "Atlas context is an optional reflective study lens, not medical diagnosis or treatment."
  };
}

function migrateLedger(value) {
  if (!value || typeof value !== "object") throw new LedgerError("The shared journey ledger has an invalid structure and was left unchanged.", 409);
  if (value.schema_version === SCHEMA_VERSION) return value;
  if (value.schema_version === "2.0.0" && value.canonical_context && value.journey_ledger && Array.isArray(value.journey_ledger.entries)) {
    return {
      ...value,
      schema_version: SCHEMA_VERSION,
      canonical_context: normalizeCanonical(value.canonical_context)
    };
  }
  if (value.schema_version === "1.0.0" && value.canonical_context && value.journey_ledger && Array.isArray(value.journey_ledger.entries)) {
    return {
      schema_version: SCHEMA_VERSION,
      last_written_by: text(value.last_written_by, 40),
      last_written_at: text(value.last_written_at, 40),
      canonical_context: normalizeCanonical(value.canonical_context),
      journey_ledger: {
        entries: value.journey_ledger.entries,
        boundary: "User-authorized First Breath journey fields only. Browser data, credentials, unrelated apps, and automatic transcript replay are excluded."
      }
    };
  }
  throw new LedgerError("The shared journey ledger needs a compatible update before either app can read or write it.", 409);
}

function validateLedger(value) {
  const ledger = migrateLedger(value);
  if (!ledger.canonical_context || !ledger.journey_ledger || !Array.isArray(ledger.journey_ledger.entries)) {
    throw new LedgerError("The shared journey ledger has an invalid structure and was left unchanged.", 409);
  }
  return ledger;
}

function validateArchive(value) {
  if (!value || typeof value !== "object" || value.archive_schema_version !== TRANSCRIPT_ARCHIVE_SCHEMA_VERSION || !Array.isArray(value.transcripts)) {
    throw new LedgerError("The local Guide transcript archive has an invalid structure and was left unchanged.", 409);
  }
  return value;
}

function ensureDirectory() { fs.mkdirSync(ledgerDirectory, { recursive: true }); }

function readJson(filePath, createValue, createIfMissing) {
  ensureDirectory();
  if (!fs.existsSync(filePath)) return createIfMissing ? createValue() : createValue();
  try { return JSON.parse(fs.readFileSync(filePath, "utf8")); }
  catch { throw new LedgerError(`The local ${path.basename(filePath)} file could not be read and was left unchanged.`, 409); }
}

function acquireLock(target) {
  ensureDirectory();
  try { return fs.openSync(target, "wx"); }
  catch (error) {
    if (error && error.code === "EEXIST") throw new LedgerError("The shared journey ledger is busy. No data was changed; try again in a moment.", 423);
    throw error;
  }
}

function atomicWrite(filePath, lockTarget, payload) {
  const handle = acquireLock(lockTarget);
  const temporary = path.join(ledgerDirectory, `${path.basename(filePath)}.${process.pid}.${Date.now()}.tmp`);
  try {
    fs.writeFileSync(temporary, `${JSON.stringify(payload, null, 2)}\n`, { encoding: "utf8", mode: 0o600 });
    fs.renameSync(temporary, filePath);
  } finally {
    try { if (fs.existsSync(temporary)) fs.unlinkSync(temporary); } catch {}
    try { fs.closeSync(handle); } catch {}
    try { fs.unlinkSync(lockTarget); } catch {}
  }
}

function readLedger(createIfMissing = false) {
  const raw = readJson(ledgerPath, defaultLedger, createIfMissing);
  const ledger = validateLedger(raw);
  if (raw.schema_version !== SCHEMA_VERSION && createIfMissing) atomicWrite(ledgerPath, lockPath, ledger);
  return ledger;
}

function writeLedger(ledger) { atomicWrite(ledgerPath, lockPath, validateLedger(ledger)); }

function readArchive(createIfMissing = false) {
  const archive = validateArchive(readJson(archivePath, defaultArchive, createIfMissing));
  return archive;
}

function writeArchive(archive) { atomicWrite(archivePath, archiveLockPath, validateArchive(archive)); }

function updateCanonicalContext(context, writer) {
  const ledger = readLedger(false);
  ledger.canonical_context = normalizeCanonical(context);
  ledger.last_written_by = writer === "firstbreath" ? "firstbreath" : "heartstone";
  ledger.last_written_at = new Date().toISOString();
  writeLedger(ledger);
  return ledger.canonical_context;
}

function sessionSummary(entry) {
  return {
    format: "first_breath_structured_summary_v1",
    selected_state: entry.selected_state,
    selected_state_label: entry.selected_state_label,
    sub_state: entry.sub_state,
    energy_level: entry.energy_level,
    mood_tags: entry.mood_tags,
    ray_day: entry.ray_day,
    spiral_position: entry.spiral_position,
    resonance: entry.resonance_feedback,
    guide_response_excerpt: ""
  };
}

function normalizeFullSession(value) {
  const source = value && typeof value === "object" ? value : {};
  const sourceEntryId = id(source.source_entry_id || source.id || source.entry_id, "first-breath-");
  const createdAt = text(source.created_at || source.createdAt, 40) || new Date().toISOString();
  const updatedAt = text(source.updated_at || source.updatedAt, 40) || createdAt;
  const localDate = text(source.completed_breath_date || source.localDate, 24);
  const selectedState = text(source.selected_state || source.globalStateCode, 24);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(localDate) || !/^ST0[1-5]$/.test(selectedState)) {
    throw new LedgerError("The complete First Breath record was not valid and was not written.", 400);
  }
  const ray = source.ray_day || source.rayDay || {};
  const blessing = source.generated_blessing || source.generatedBlessing || {};
  const resonance = source.resonance_feedback || source.resonanceFeedback || {};
  const entry = {
    entry_id: `jl_${sourceEntryId}`,
    source_entry_id: sourceEntryId,
    timestamp: updatedAt,
    written_by: "firstbreath",
    entry_type: "first_breath_session",
    record_version: 2,
    completed_breath_date: localDate,
    timezone: text(source.timezone, 64),
    selected_state: selectedState,
    selected_state_label: text(source.selected_state_label || source.globalStateName, 80),
    sub_state: { id: text(source.sub_state_id || source.subState, 100), label: text(source.sub_state_label || source.subStateName, 120) },
    energy_level: number(source.energy_level ?? source.energyLevel, 1, 10),
    mood_tags: list(source.mood_tags || source.moodTags, 24, 60),
    body_signal: text(source.body_signal ?? source.bodySignal, 2400),
    main_event: text(source.main_event ?? source.mainEvent, 2400),
    need_prayer: text(source.need_prayer ?? source.needPrayer, 2400),
    free_reflection: text(source.free_reflection ?? source.freeReflection, 8000),
    cosmic_clock_position: text(source.cosmic_clock_position ?? source.cosmicClockPosition, 320),
    spiral_position: text(source.spiral_position ?? source.spiralPosition, 120),
    ascension_spiral_note: text(source.ascension_spiral_note ?? source.ascensionSpiralNote, 3000),
    ray_day: { name: text(ray.name, 80), quality: text(ray.quality, 120), color: text(ray.color, 32), day: text(ray.day || ray.weekday, 40) },
    generated_blessing: { power: text(blessing.power, 2400), wisdom: text(blessing.wisdom, 2400), love: text(blessing.love, 2400) },
    resonance_feedback: { score: number(resonance.score, 0, 10), category: text(resonance.category, 100), note: text(resonance.note, 1200) },
    guide_summary: { format: "first_breath_guide_summary_v1", mode: "", created_at: "", response_excerpt: "" },
    atlas_context_snapshot: null,
    pattern_windows: {},
    archived: false
  };
  entry.session_summary = sessionSummary(entry);
  return entry;
}

function timestampFor(entry) {
  const date = new Date(entry?.timestamp || entry?.created_at || entry?.completed_breath_date || 0);
  return Number.isFinite(date.getTime()) ? date.getTime() : 0;
}

function summarizeWindow(entries, days, now = Date.now()) {
  const floor = now - (days * 24 * 60 * 60 * 1000);
  const included = entries.filter((entry) => timestampFor(entry) >= floor && !entry.archived);
  const energy = included.map((entry) => Number(entry.energy_level)).filter(Number.isFinite);
  const moods = new Map();
  included.forEach((entry) => (entry.mood_tags || []).forEach((tag) => moods.set(tag, (moods.get(tag) || 0) + 1)));
  return {
    days,
    entry_count: included.length,
    average_energy: energy.length ? Math.round((energy.reduce((sum, value) => sum + value, 0) / energy.length) * 10) / 10 : null,
    common_mood_tags: [...moods.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 3).map(([tag]) => tag),
    boundary: "Reflective pattern summary from structured journey records; not a diagnosis, prediction, or conclusion about Boda."
  };
}

function buildGuideContext(sourceEntryId, selection) {
  const ledger = readLedger(true);
  const entries = ledger.journey_ledger.entries.filter((entry) => entry && entry.entry_type === "first_breath_session" && entry.written_by === "firstbreath");
  const entry = entries.find((candidate) => candidate.source_entry_id === text(sourceEntryId, 160)) || null;
  const requested = selection && typeof selection === "object" ? selection : {};
  const canonical = normalizeCanonical(ledger.canonical_context);
  const atlas = canonical.atlas_context;
  const context = {
    format: "first_breath_atlas_context_v1",
    source_entry_id: entry?.source_entry_id || text(sourceEntryId, 160),
    ray_day: canonical.ray_day,
    meridian_context: requested.include_meridian && atlas.meridian ? atlas.meridian : null,
    pulse_context: requested.include_pulse && atlas.selected_pulse ? atlas.selected_pulse : null,
    pattern_windows: requested.include_patterns ? {
      days_3: summarizeWindow(entries, 3), days_7: summarizeWindow(entries, 7), days_30: summarizeWindow(entries, 30), days_90: summarizeWindow(entries, 90)
    } : {},
    selections: {
      include_meridian: Boolean(requested.include_meridian && atlas.meridian),
      include_pulse: Boolean(requested.include_pulse && atlas.selected_pulse),
      include_patterns: Boolean(requested.include_patterns)
    },
    boundary: atlas.boundary
  };
  if (entry) {
    entry.atlas_context_snapshot = context;
    entry.pattern_windows = context.pattern_windows;
    ledger.last_written_by = "guide-context";
    ledger.last_written_at = new Date().toISOString();
    writeLedger(ledger);
  }
  return context;
}

function appendFirstBreathCompletion(value) {
  return upsertFirstBreathSession({ completed_breath_date: value?.completed_breath_date, selected_state: value?.selected_state, source_entry_id: crypto.randomUUID() });
}

function upsertFirstBreathSession(value) {
  const incoming = normalizeFullSession(value);
  const ledger = readLedger(false);
  const index = ledger.journey_ledger.entries.findIndex((entry) => entry && entry.entry_type === "first_breath_session" && entry.source_entry_id === incoming.source_entry_id);
  if (index >= 0) {
    const prior = ledger.journey_ledger.entries[index];
    incoming.entry_id = prior.entry_id || incoming.entry_id;
    if (prior.guide_summary && prior.guide_summary.response_excerpt) incoming.guide_summary = prior.guide_summary;
    ledger.journey_ledger.entries[index] = incoming;
  } else {
    ledger.journey_ledger.entries.push(incoming);
  }
  ledger.last_written_by = "firstbreath";
  ledger.last_written_at = new Date().toISOString();
  writeLedger(ledger);
  return incoming;
}

function appendGuideTranscript(value) {
  const source = value && typeof value === "object" ? value : {};
  const sourceEntryId = id(source.source_entry_id, "first-breath-");
  const response = text(source.assistant_response, 12000);
  if (!response) throw new LedgerError("The Guide transcript had no response text and was not archived.", 400);
  const transcript = {
    transcript_id: `gta_${crypto.randomUUID()}`,
    source_entry_id: sourceEntryId,
    created_at: new Date().toISOString(),
    mode: source.mode === "deep" ? "deep" : "simple",
    body_signal_included: Boolean(source.body_signal_included),
    conversation: [
      { role: "user", content: "First Breath Guide reflection requested for the linked local journey record." },
      { role: "assistant", content: response }
    ]
  };
  const archive = readArchive(false);
  archive.transcripts.push(transcript);
  archive.transcripts = archive.transcripts.slice(-288);
  archive.last_written_at = transcript.created_at;
  writeArchive(archive);

  const ledger = readLedger(false);
  const session = ledger.journey_ledger.entries.find((entry) => entry && entry.entry_type === "first_breath_session" && entry.source_entry_id === sourceEntryId);
  if (session) {
    session.guide_summary = {
      format: "first_breath_guide_summary_v1",
      mode: transcript.mode,
      created_at: transcript.created_at,
      response_excerpt: text(response, 900)
    };
    session.session_summary = { ...sessionSummary(session), guide_response_excerpt: text(response, 360) };
    ledger.last_written_by = "firstbreath";
    ledger.last_written_at = transcript.created_at;
    writeLedger(ledger);
  }
  return transcript;
}

function listFirstBreathCompletions() {
  return readLedger(true).journey_ledger.entries
    .filter((entry) => entry && entry.entry_type === "first_breath_session" && entry.written_by === "firstbreath")
    .slice(-24).reverse()
    .map((entry) => ({ entry_id: text(entry.entry_id, 160), source_entry_id: text(entry.source_entry_id, 160), timestamp: text(entry.timestamp, 40), completed_breath_date: text(entry.completed_breath_date, 24), selected_state: text(entry.selected_state, 24), selected_state_label: text(entry.selected_state_label, 80), energy_level: number(entry.energy_level, 1, 10), mood_tags: list(entry.mood_tags, 24, 60) }));
}

function listFirstBreathSessions(limit = 24) {
  return readLedger(true).journey_ledger.entries
    .filter((entry) => entry && entry.entry_type === "first_breath_session" && entry.written_by === "firstbreath")
    .slice(-Math.max(1, Math.min(144, Number(limit) || 24))).reverse();
}

function listGuideTranscripts(limit = 24) {
  return readArchive(true).transcripts.slice(-Math.max(1, Math.min(144, Number(limit) || 24))).reverse();
}

function getCanonicalContext() { return readLedger(true).canonical_context; }

module.exports = {
  SCHEMA_VERSION,
  TRANSCRIPT_ARCHIVE_SCHEMA_VERSION,
  LedgerError,
  getCanonicalContext,
  updateCanonicalContext,
  appendFirstBreathCompletion,
  upsertFirstBreathSession,
  appendGuideTranscript,
  listFirstBreathCompletions,
  listFirstBreathSessions,
  listGuideTranscripts,
  buildGuideContext,
  ledgerPath,
  archivePath
};
