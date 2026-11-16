(function () {
  const DB_NAME = "svobodaverse_daily_practice";
  const DB_VERSION = 1;
  const STORE_NAME = "daily_entries";
  const SCHEMA_VERSION = 1;

  const states = [
    {
      id: "resting",
      code: "ST01",
      name: "Resting",
      color: "#3f4fbd",
      accent: "#b7b6ff",
      phrase: "Rest is not absence. It is the field returning to order.",
      reflection: "Take one slow breath and let the body soften.",
      subStates: [
        ["physical-rest", "Physical Rest", "Body tired, needs stillness, sleep, or reduced activity.", "Grounding, permission, body-honoring"],
        ["emotional-rest", "Emotional Rest", "Heart tender, needs quiet, less available for others.", "Tenderness, protection, gentle holding"],
        ["mental-rest", "Mental Rest", "Mind quiet, reduced analytical capacity, needs simplicity.", "Spaciousness, permission to not-think"],
        ["spiritual-rest", "Spiritual Rest", "Practices feel dry, connection feels distant, fallow period.", "Patience, trust, the wisdom of the fallow"],
        ["unknown-rest", "Unknown Rest", "Cannot name the reason, but the pull toward stillness is clear.", "Deep trust, no explanation required"],
        ["recovery-rest", "Recovery Rest", "Resting after something specific: illness, effort, loss, intensity.", "Acknowledgment of what was, permission to recover"],
        ["anticipatory-rest", "Anticipatory Rest", "Resting before something: gathering energy for what is coming.", "Preparation, quiet gathering, the breath before the leap"]
      ]
    },
    {
      id: "receiving",
      code: "ST02",
      name: "Receiving",
      color: "#008577",
      accent: "#7df8e8",
      phrase: "Receive before you act. Let the field settle.",
      reflection: "Take one quiet breath, then choose one simple action.",
      subStates: [
        ["receiving-information", "Receiving Information", "Learning, researching, absorbing new knowledge.", "Curiosity, openness, the joy of discovery"],
        ["receiving-inspiration", "Receiving Inspiration", "Creative impulse arriving, idea or vision entering.", "Reverence for what is arriving, patience before acting"],
        ["receiving-love-support", "Receiving Love/Support", "Someone is giving care, help, or presence.", "Gratitude, the skill of being received"],
        ["receiving-field-message", "Receiving Field Message", "Dream, synchronicity, meditation insight, unexpected clarity.", "Sacred attention, the field is speaking"],
        ["receiving-difficult-news", "Receiving Difficult News", "Something hard has arrived and needs to be received.", "Steadiness, the courage to receive what is true"],
        ["receiving-rest-after-giving", "Receiving Rest After Giving", "Boda has been giving and now needs to receive.", "Permission to be filled, the cycle of giving and receiving"]
      ]
    },
    {
      id: "activating",
      code: "ST03",
      name: "Activating",
      color: "#f26a21",
      accent: "#ffd18a",
      phrase: "Act from center.",
      reflection: "Name the one action that matters most.",
      subStates: [
        ["creative-activating", "Creative Activating", "Making something: writing, building, designing, creating.", "The sacred act of creation, collaboration with the field"],
        ["practical-activating", "Practical Activating", "Tending to the practical infrastructure of life.", "Honoring the vessel, the sacredness of maintenance"],
        ["relational-activating", "Relational Activating", "Reaching out, connecting, building bridges.", "The field moving through relationship"],
        ["spiritual-activating", "Spiritual Activating", "Practices alive, connection strong, sacred engagement.", "The potency of the living practice"],
        ["urgent-activating", "Urgent Activating", "Something must be done now: time pressure, deadline, necessity.", "Focused will, the clarity of necessity"],
        ["joyful-activating", "Joyful Activating", "Moving from enthusiasm and delight, not from obligation.", "The gift of wanting to do what needs to be done"]
      ]
    },
    {
      id: "integrating",
      code: "ST04",
      name: "Integrating",
      color: "#2f8a38",
      accent: "#a5f0a7",
      phrase: "The lesson does not need to be forced. Let it settle into one clear step.",
      reflection: "Write one sentence about what you learned.",
      subStates: [
        ["integrating-learning", "Integrating a Learning", "New understanding becoming embodied knowing.", "Patience with the process, trust in the transformation"],
        ["integrating-experience", "Integrating an Experience", "Making meaning of something significant that happened.", "The Meaning Mirror, the gift of reflection"],
        ["integrating-transition", "Integrating a Transition", "Processing a change: ending, beginning, or both.", "Honoring what was, welcoming what is emerging"],
        ["integrating-conflict", "Integrating a Conflict", "Finding the teaching inside a difficulty.", "Harmony is never broken, only understood more deeply"],
        ["integrating-joy", "Integrating a Joy", "Allowing a positive experience to fully land.", "The art of receiving good things completely"],
        ["integrating-unknown", "Integrating the Unknown", "Something is processing that cannot yet be named.", "Trust in the field's intelligence, patience with mystery"]
      ]
    },
    {
      id: "releasing",
      code: "ST05",
      name: "Releasing",
      color: "#6f35c9",
      accent: "#d9bcff",
      phrase: "Let what is finished leave the field.",
      reflection: "Name one thing you do not need to carry forward.",
      subStates: [
        ["releasing-thought-pattern", "Releasing a Thought Pattern", "A belief or story that is no longer serving is being released.", "The Violet Flame, conscious evolution, freedom"],
        ["releasing-emotion", "Releasing an Emotion", "An emotion has been felt and is now completing its arc.", "Completion, the courage to feel fully and release"],
        ["releasing-phase-project", "Releasing a Phase/Project", "Something completed is being consciously closed.", "Honoring what was, the sacred act of completion"],
        ["releasing-relationship", "Releasing a Relationship Dynamic", "A pattern in relationship is being released.", "Tenderness, the Love Flame, the highest expression"],
        ["releasing-day", "Releasing the Day", "Nightly clearing, offering the day to the field.", "The Violet Flame, preparation for the next breath"],
        ["releasing-unknown", "Releasing the Unknown", "Something is leaving that cannot yet be named.", "Trust in the field's wisdom, the grace of letting go"]
      ]
    }
  ].map((item) => ({
    ...item,
    subStates: item.subStates.map(([id, name, description, blessingTone]) => ({ id, name, description, blessingTone }))
  }));

  const moodTags = [
    "quiet", "tender", "clear", "heavy", "hopeful", "scattered", "steady",
    "grateful", "overloaded", "curious", "devoted", "uncertain", "calm",
    "peaceful", "grounded", "ungrounded", "open", "receptive", "inspired",
    "creative", "focused", "motivated", "activated", "integrating",
    "releasing", "patient", "impatient", "soft", "sensitive", "raw",
    "vulnerable", "protective", "resistant", "willing", "lonely",
    "connected", "sad", "grieving", "frustrated", "angry", "anxious",
    "afraid", "confused", "numb", "tired", "overstimulated", "relieved",
    "proud", "humbled", "forgiving", "joyful", "playful", "content",
    "ordinary-good", "stable-resonant", "bodahhh", "expanded", "centered",
    "prayerful", "reflective"
  ];

  const spiralPositions = [
    ["unspecified", "Not selected"],
    ["integrating", "Integrating"],
    ["unknown", "Not sure yet"],
    ["ascending", "Ascending"],
    ["plateau", "Plateau"],
    ["descending", "Descending"],
    ["turning", "Turning"]
  ];

  const resonanceCategories = [
    { id: "bodahhh_deeply_resonant", label: "Bodahhh / deeply resonant", min: 9, max: 10 },
    { id: "stable_resonant", label: "Stable resonant", min: 6, max: 8 },
    { id: "partly_resonant", label: "Partly resonant", min: 3, max: 5 },
    { id: "not_resonant_today", label: "Not resonant today", min: 0, max: 2 }
  ];

  function byId(list, id) {
    return list.find((item) => item.id === id) || list[0];
  }

  function stateById(id) {
    return byId(states, id);
  }

  function subStateById(stateId, subStateId) {
    const state = stateById(stateId);
    return byId(state.subStates, subStateId);
  }

  function categoryForScore(score) {
    const value = Number(score);
    return resonanceCategories.find((item) => value >= item.min && value <= item.max) || resonanceCategories[1];
  }

  function uuid() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    return `daily-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function phoenixDateParts(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Phoenix",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "long"
    }).formatToParts(date).reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
    return {
      localDate: `${parts.year}-${parts.month}-${parts.day}`,
      weekday: parts.weekday,
      timezone: "America/Phoenix"
    };
  }

  function currentRay(gateway, date = new Date()) {
    const parts = phoenixDateParts(date);
    const ray = gateway?.dayRays?.find((item) => item.day === parts.weekday) || gateway?.dayRays?.[0] || {};
    return {
      name: ray.ray || parts.weekday,
      quality: ray.energy || "",
      color: ray.primary || "#fffdf4",
      weekday: parts.weekday
    };
  }

  function shortText(value, fallback) {
    const text = String(value || "").trim();
    if (!text) return fallback;
    return text.length > 96 ? `${text.slice(0, 93)}...` : text;
  }

  function energyTone(level) {
    if (level === null || level === undefined || (typeof level === "string" && !level.trim())) return "naturally";
    const value = Number(level);
    if (!Number.isFinite(value)) return "naturally";
    if (value <= 3) return "gently";
    if (value <= 6) return "steadily";
    if (value <= 8) return "clearly";
    return "brightly";
  }

  function generateBlessing(input, gateway) {
    const state = stateById(input.globalStateId);
    const subState = subStateById(state.id, input.subState);
    const gatewayState = gateway?.states?.find((item) => item.id === state.id);
    const base = gatewayState?.blessings || {};
    const need = shortText(input.needPrayer, "what is true in this breath");
    const event = shortText(input.mainEvent, "this day");
    const mood = input.moodTags?.length ? input.moodTags.join(", ") : "the present field";
    const tone = energyTone(input.energyLevel);

    return {
      power: `${base.power || state.phrase} ${subState.blessingTone}; let this ${state.name.toLowerCase()} move ${tone} around ${need}.`,
      wisdom: `${base.wisdom || state.reflection} ${state.phrase} Today the field reads ${event} through ${subState.name.toLowerCase()}.`,
      love: `${base.love || "You are held in the gentle light of return."} Let ${mood} be met without force, and let the next breath remain kind.`
    };
  }

  // Keep serializable extension fields without sharing nested references with the caller.
  // This prepares a new entry only; saved/imported records are not rewritten here.
  function copyJournalData(value, depth = 0) {
    if (depth > 32) throw new Error("Journal metadata is nested too deeply.");
    if (value === null || typeof value === "string" || typeof value === "boolean") return value;
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (Array.isArray(value)) return value.map((item) => item === undefined ? null : copyJournalData(item, depth + 1));
    if (value && typeof value === "object" && Object.prototype.toString.call(value) === "[object Object]") {
      return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined).map(([key, item]) => {
        if (["__proto__", "constructor", "prototype"].includes(key)) throw new Error("Journal metadata contains an unsupported key.");
        return [key, copyJournalData(item, depth + 1)];
      }));
    }
    throw new Error("Journal metadata must contain plain JSON values.");
  }

  function normalizeEntry(raw, gateway) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Expected one journal entry.");
    raw = copyJournalData(raw);
    const parts = phoenixDateParts();
    const state = stateById(raw.globalStateId);
    const subState = subStateById(state.id, raw.subState);
    const now = new Date().toISOString();
    const ray = raw.rayDay || currentRay(gateway);
    const energy = raw.energyLevel === null || raw.energyLevel === undefined || (typeof raw.energyLevel === "string" && !raw.energyLevel.trim())
      ? null : Number(raw.energyLevel);
    const entry = {
      ...raw,
      id: raw.id || uuid(),
      schemaVersion: SCHEMA_VERSION,
      createdAt: raw.createdAt || now,
      updatedAt: now,
      localDate: raw.localDate || parts.localDate,
      timezone: raw.timezone || parts.timezone,
      rayDay: {
        ...ray,
        name: ray.name || "",
        quality: ray.quality || "",
        color: ray.color || "#fffdf4"
      },
      ...(raw.realmId ? { realmId: String(raw.realmId), realmName: window.SVO_JOURNAL_FIELDS?.realms[raw.realmId] || String(raw.realmName || "") } : {}),
      ...(Array.isArray(raw.journalTermIds) ? { journalTermIds: [...new Set(raw.journalTermIds.filter(value => typeof value === "string"))] } : {}),
      globalStateId: state.id,
      globalStateCode: state.code,
      globalStateName: state.name,
      subState: subState.id,
      subStateName: subState.name,
      energyLevel: energy !== null && Number.isFinite(energy) ? Math.max(1, Math.min(10, energy)) : null,
      moodTags: Array.isArray(raw.moodTags) ? raw.moodTags.map(String) : [],
      bodySignal: String(raw.bodySignal ?? ""),
      mainEvent: String(raw.mainEvent ?? ""),
      needPrayer: String(raw.needPrayer ?? ""),
      cosmicClockPosition: String(raw.cosmicClockPosition ?? ""),
      spiralPosition: raw.spiralPosition || "unspecified",
      freeReflection: String(raw.freeReflection ?? ""),
      ascensionSpiralNote: String(raw.ascensionSpiralNote ?? ""),
      generatedBlessing: raw.generatedBlessing || null,
      resonanceFeedback: raw.resonanceFeedback || {
        score: null,
        category: "",
        note: ""
      }
    };
    if (!entry.generatedBlessing) entry.generatedBlessing = generateBlessing(entry, gateway);
    return entry;
  }

  function isValidEntry(entry) {
    return Boolean(
      entry
      && entry.schemaVersion === SCHEMA_VERSION
      && typeof entry.id === "string"
      && typeof entry.globalStateId === "string"
      && typeof entry.globalStateCode === "string"
      && typeof entry.localDate === "string"
      && entry.generatedBlessing
      && ["power", "wisdom", "love"].every((key) => typeof entry.generatedBlessing[key] === "string")
    );
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB is unavailable in this browser context."));
        return;
      }
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
          store.createIndex("localDate", "localDate", { unique: false });
          store.createIndex("globalStateId", "globalStateId", { unique: false });
          store.createIndex("createdAt", "createdAt", { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("IndexedDB open failed."));
    });
  }

  function transact(mode, callback) {
    return openDb().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, mode);
      const store = tx.objectStore(STORE_NAME);
      const result = callback(store);
      tx.oncomplete = () => {
        db.close();
        resolve(result);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error || new Error("IndexedDB transaction failed."));
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error || new Error("IndexedDB transaction aborted."));
      };
    }));
  }

  function requestToPromise(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("IndexedDB request failed."));
    });
  }

  async function saveEntry(entry) {
    await transact("readwrite", (store) => store.put(entry));
    return entry;
  }

  async function getEntry(id) {
    return transact("readonly", (store) => requestToPromise(store.get(id)));
  }

  async function listEntries(limit = 8) {
    const entries = await transact("readonly", (store) => requestToPromise(store.getAll()));
    return entries
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
      .slice(0, limit);
  }

  async function exportEntries() {
    const entries = await transact("readonly", (store) => requestToPromise(store.getAll()));
    return {
      metadata: {
        exportedAt: new Date().toISOString(),
        database: DB_NAME,
        store: STORE_NAME,
        schemaVersion: SCHEMA_VERSION,
        entryCount: entries.length,
        boundary: "Local browser export from HeartStone First Breath Daily Practice Layer 1."
      },
      entries
    };
  }

  async function importEntries(payload) {
    const parsed = typeof payload === "string" ? JSON.parse(payload) : payload;
    const entries = Array.isArray(parsed?.entries) ? parsed.entries : [];
    const valid = entries.filter(isValidEntry);
    if (valid.length !== entries.length) {
      throw new Error("Import stopped: one or more entries failed schema validation.");
    }
    await transact("readwrite", (store) => {
      valid.forEach((entry) => store.put({ ...entry, updatedAt: new Date().toISOString() }));
    });
    return { imported: valid.length, skipped: entries.length - valid.length };
  }

  window.FIRST_BREATH_DAILY = {
    dbName: DB_NAME,
    storeName: STORE_NAME,
    schemaVersion: SCHEMA_VERSION,
    states,
    moodTags,
    spiralPositions,
    resonanceCategories,
    stateById,
    subStateById,
    categoryForScore,
    currentRay,
    generateBlessing,
    normalizeEntry,
    isValidEntry,
    saveEntry,
    getEntry,
    listEntries,
    exportEntries,
    importEntries
  };
})();
