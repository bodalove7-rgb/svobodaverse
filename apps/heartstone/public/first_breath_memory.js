(function () {
  const DB_NAME = "svobodaverse_first_breath_memory";
  const DB_VERSION = 1;
  const STORE_NAME = "guide_memories";
  const SCHEMA_VERSION = 1;
  const MAX_MEMORIES = 144;
  const MAX_TITLE_LENGTH = 80;
  const MAX_TEXT_LENGTH = 1200;
  const MAX_RECORD_BYTES = 8192;
  const MAX_EXPORT_BYTES = 2 * 1024 * 1024;

  function uuid() {
    if (window.crypto?.randomUUID) return `fbm_${window.crypto.randomUUID()}`;
    return `fbm_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }

  function requiredText(value, label, maximum) {
    const text = String(value || "").trim();
    if (!text) throw new Error(`${label} is required.`);
    if (text.length > maximum) throw new Error(`${label} must be ${maximum} characters or fewer.`);
    return text;
  }

  function validTimestamp(value) {
    return typeof value === "string" && Number.isFinite(Date.parse(value));
  }

  function recordBytes(value) {
    return new Blob([JSON.stringify(value)], { type: "application/json" }).size;
  }

  function pickMemory(memory) {
    return {
      id: memory.id,
      schemaVersion: memory.schemaVersion,
      title: memory.title,
      text: memory.text,
      createdAt: memory.createdAt,
      updatedAt: memory.updatedAt
    };
  }

  function normalizeMemory(raw, existing = null) {
    const now = new Date().toISOString();
    const memory = {
      id: existing?.id || uuid(),
      schemaVersion: SCHEMA_VERSION,
      title: requiredText(raw?.title, "Memory title", MAX_TITLE_LENGTH),
      text: requiredText(raw?.text, "Memory", MAX_TEXT_LENGTH),
      createdAt: existing?.createdAt || now,
      updatedAt: now
    };
    if (recordBytes(memory) > MAX_RECORD_BYTES) throw new Error("Memory is too large to save safely.");
    return memory;
  }

  function isValidMemory(memory) {
    if (!memory || typeof memory !== "object" || Array.isArray(memory)) return false;
    const keys = Object.keys(memory).sort().join(",");
    if (keys !== "createdAt,id,schemaVersion,text,title,updatedAt") return false;
    return Boolean(
      memory.schemaVersion === SCHEMA_VERSION
      && typeof memory.id === "string"
      && /^fbm_[a-zA-Z0-9_-]+$/.test(memory.id)
      && typeof memory.title === "string"
      && memory.title.length >= 1
      && memory.title.length <= MAX_TITLE_LENGTH
      && typeof memory.text === "string"
      && memory.text.length >= 1
      && memory.text.length <= MAX_TEXT_LENGTH
      && validTimestamp(memory.createdAt)
      && validTimestamp(memory.updatedAt)
      && recordBytes(memory) <= MAX_RECORD_BYTES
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
          store.createIndex("updatedAt", "updatedAt", { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Guide Memory database open failed."));
      request.onblocked = () => reject(new Error("Guide Memory database is busy in another tab."));
    });
  }

  function requestToPromise(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Guide Memory request failed."));
    });
  }

  function transact(mode, callback) {
    return openDb().then((db) => new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, mode);
      const store = transaction.objectStore(STORE_NAME);
      let result;
      try {
        result = callback(store);
      } catch (error) {
        transaction.abort();
        db.close();
        reject(error);
        return;
      }
      transaction.oncomplete = () => {
        db.close();
        resolve(result);
      };
      transaction.onerror = () => {
        db.close();
        reject(transaction.error || new Error("Guide Memory transaction failed."));
      };
      transaction.onabort = () => {
        db.close();
        reject(transaction.error || new Error("Guide Memory transaction was stopped."));
      };
    }));
  }

  async function getMemory(id) {
    const memoryId = String(id || "");
    if (!/^fbm_[a-zA-Z0-9_-]+$/.test(memoryId)) return null;
    const memory = await transact("readonly", (store) => requestToPromise(store.get(memoryId)));
    if (!memory) return null;
    if (!isValidMemory(memory)) throw new Error("A stored memory failed the supported schema check.");
    return pickMemory(memory);
  }

  async function listMemories() {
    const memories = await transact("readonly", (store) => requestToPromise(store.getAll()));
    if (!memories.every(isValidMemory)) throw new Error("One or more stored memories failed the supported schema check.");
    return memories
      .map(pickMemory)
      .sort((left, right) => String(right.updatedAt).localeCompare(String(left.updatedAt)));
  }

  async function countMemories() {
    return transact("readonly", (store) => requestToPromise(store.count()));
  }

  async function saveMemory(raw, options = {}) {
    if (options?.consent !== true) {
      throw new Error("Explicit local-storage consent is required for every save or edit.");
    }
    const requestedId = String(raw?.id || "").trim();
    const existing = requestedId ? await getMemory(requestedId) : null;
    if (requestedId && !existing) throw new Error("The memory selected for editing no longer exists.");
    if (!existing && await countMemories() >= MAX_MEMORIES) {
      throw new Error(`The Cabinet holds ${MAX_MEMORIES} memories. Export or delete one before saving another.`);
    }
    const memory = normalizeMemory(raw, existing);
    await transact("readwrite", (store) => existing ? store.put(memory) : store.add(memory));
    const verified = await getMemory(memory.id);
    if (!verified || verified.updatedAt !== memory.updatedAt) throw new Error("Memory save could not be verified.");
    return verified;
  }

  async function deleteMemory(id) {
    const existing = await getMemory(id);
    if (!existing) throw new Error("The memory selected for deletion no longer exists.");
    await transact("readwrite", (store) => store.delete(existing.id));
    if (await getMemory(existing.id)) throw new Error("Memory deletion could not be verified.");
    return existing;
  }

  async function exportMemories() {
    const memories = await listMemories();
    const payload = {
      metadata: {
        format: "svobodaverse.first_breath_manual_memory",
        formatVersion: 1,
        schemaVersion: SCHEMA_VERSION,
        exportedAt: new Date().toISOString(),
        memoryCount: memories.length,
        boundary: "Manual browser-local Guide Memory Cabinet export. Not AI memory and not included in Guide requests."
      },
      memories: memories.map(pickMemory)
    };
    if (recordBytes(payload) > MAX_EXPORT_BYTES) throw new Error("The Cabinet export is too large to prepare safely.");
    return payload;
  }

  window.FIRST_BREATH_MEMORY = Object.freeze({
    dbName: DB_NAME,
    storeName: STORE_NAME,
    schemaVersion: SCHEMA_VERSION,
    maxMemories: MAX_MEMORIES,
    maxTitleLength: MAX_TITLE_LENGTH,
    maxTextLength: MAX_TEXT_LENGTH,
    normalizeMemory,
    isValidMemory,
    saveMemory,
    getMemory,
    listMemories,
    deleteMemory,
    exportMemories
  });
})();
