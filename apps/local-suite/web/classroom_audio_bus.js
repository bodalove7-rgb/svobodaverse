(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.SVOBODAVERSE_AUDIO_BUS = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const owners = new Map();
  let activeOwnerId = null;
  let lastReason = "not_started";

  function registerOwner(ownerId, stopCallback) {
    if (typeof ownerId !== "string" || !ownerId.trim() || typeof stopCallback !== "function") return false;
    owners.set(ownerId, stopCallback);
    return true;
  }

  function unregisterOwner(ownerId) {
    if (activeOwnerId === ownerId) activeOwnerId = null;
    return owners.delete(ownerId);
  }

  function stopOwner(ownerId, reason = "another instrument began") {
    const stopCallback = owners.get(ownerId);
    if (!stopCallback) return false;
    try { stopCallback(reason); } catch { /* One instrument cannot prevent the others from stopping. */ }
    if (activeOwnerId === ownerId) activeOwnerId = null;
    lastReason = reason;
    return true;
  }

  function claim(ownerId) {
    if (!owners.has(ownerId)) return false;
    if (activeOwnerId && activeOwnerId !== ownerId) stopOwner(activeOwnerId, `stopped before ${ownerId} began`);
    activeOwnerId = ownerId;
    lastReason = `${ownerId} claimed the local audio field`;
    return true;
  }

  function release(ownerId) {
    if (activeOwnerId !== ownerId) return false;
    activeOwnerId = null;
    lastReason = `${ownerId} released the local audio field`;
    return true;
  }

  function stopAll(reason = "Stop All requested") {
    [...owners.keys()].forEach((ownerId) => stopOwner(ownerId, reason));
    activeOwnerId = null;
    lastReason = reason;
    return true;
  }

  return Object.freeze({
    version: "0.1.0",
    registerOwner,
    unregisterOwner,
    claim,
    release,
    stopAll,
    getState: () => Object.freeze({ activeOwnerId, ownerIds: Object.freeze([...owners.keys()]), lastReason }),
  });
});
