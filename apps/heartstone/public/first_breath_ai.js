(() => {
  "use strict";

  const ROUTE = "/api/first-breath-guide";
  let activeController = null;

  function text(value, maxLength) {
    return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
  }

  function optionalNumber(value, minimum, maximum) {
    if (value === null || value === undefined || (typeof value === "string" && !value.trim())) return null;
    const number = Number(value);
    return Number.isFinite(number) ? Math.max(minimum, Math.min(maximum, number)) : null;
  }

  function buildContext(entry, includeBodySignal = false, atlasContext = null) {
    const source = entry && typeof entry === "object" ? entry : {};
    const blessing = source.generatedBlessing && typeof source.generatedBlessing === "object"
      ? source.generatedBlessing
      : {};
    const resonance = source.resonanceFeedback && typeof source.resonanceFeedback === "object"
      ? source.resonanceFeedback
      : {};
    const ray = source.rayDay && typeof source.rayDay === "object" ? source.rayDay : {};

    const context = {
      globalState: {
        code: text(source.globalStateCode, 40),
        name: text(source.globalStateName, 80)
      },
      subState: text(source.subStateName || source.subState, 100),
      energyLevel: optionalNumber(source.energyLevel, 1, 10),
      moodTags: Array.isArray(source.moodTags)
        ? source.moodTags.slice(0, 12).map((item) => text(item, 60)).filter(Boolean)
        : [],
      mainEvent: text(source.mainEvent, 1200),
      needPrayer: text(source.needPrayer, 1200),
      freeReflection: text(source.freeReflection, 5000),
      cosmicClockPosition: text(source.cosmicClockPosition, 300),
      spiralPosition: text(source.spiralPosition, 120),
      ascensionSpiralNote: text(source.ascensionSpiralNote, 4000),
      ascensionReflection: window.SVO_ASCENSION_JOURNAL?.project(source.ascensionReflection) || source.ascensionReflection || null,
      rayDay: {
        day: text(ray.day || ray.weekday || source.rayDay, 40),
        ray: text(ray.ray || ray.name || source.rayName, 80)
      },
      deterministicBlessing: {
        power: text(blessing.power, 1200),
        wisdom: text(blessing.wisdom, 1200),
        love: text(blessing.love, 1200)
      },
      resonanceFeedback: {
        score: optionalNumber(resonance.score, 0, 10),
        category: text(resonance.category, 80),
        note: text(resonance.note, 800)
      }
    };

    if (includeBodySignal) context.bodySignal = text(source.bodySignal, 1200);
    if (atlasContext && typeof atlasContext === "object") context.atlasContext = atlasContext;
    return context;
  }

  async function responseError(response) {
    try {
      const payload = await response.json();
      if (payload && typeof payload.error === "string") return payload.error;
    } catch {
      // The public fallback below intentionally hides raw provider responses.
    }
    return `The First Breath Guide connection stopped (${response.status}).`;
  }

  function emitBlock(block, onEvent, sourceId = "") {
    const data = block
      .split("\n")
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart())
      .join("\n")
      .trim();
    if (!data || data === "[DONE]") return;
    try {
      const event = JSON.parse(data); if(event.type === "meta") { window.SVO_TERRA_STUDY?.publish(event.bodyStudy, sourceId); window.SVO_PERSONAL_STUDY?.publish(event.personalMemory); } onEvent(event);
    } catch {
      // A malformed stream event is ignored; the final status still arrives.
    }
  }

  async function ask({ entry, mode = "simple", includeBodySignal = false, includeJournalHistory = false, includePulseStudy = false, includeCorrespondence = false, includeBodyStudy = false, includePersonalMemory = false, atlasContext = null, onEvent = () => {} }) {
    stop();
    const controller = new AbortController();
    activeController = controller;

    try {
      const response = await fetch(ROUTE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "text/event-stream"
        },
        cache: "no-store",
        credentials: "same-origin",
        body: JSON.stringify({
          mode: mode === "deep" ? "deep" : "simple",
          includeBodySignal: Boolean(includeBodySignal),
          includeJournalHistory: includeJournalHistory === true,
          includePulseStudy: includePulseStudy === true,
          includeCorrespondence: includeCorrespondence === true,
          includeBodyStudy: includeBodyStudy === true,
          includePersonalMemory: includePersonalMemory === true,
          sourceEntryId: typeof entry?.id === "string" ? entry.id : "",
          atlasContext,
          context: buildContext(entry, includeBodySignal, atlasContext)
        }),
        signal: controller.signal
      });

      if (!response.ok) throw new Error(await responseError(response));
      if (!response.body) throw new Error("The First Breath Guide returned no readable stream.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
        buffer = buffer.replace(/\r\n/g, "\n");
        let boundary = buffer.indexOf("\n\n");
        while (boundary >= 0) {
          emitBlock(buffer.slice(0, boundary), onEvent, entry?.id || "");
          buffer = buffer.slice(boundary + 2);
          boundary = buffer.indexOf("\n\n");
        }
        if (done) break;
      }
      if (buffer.trim()) emitBlock(buffer, onEvent, entry?.id || "");
    } finally {
      if (activeController === controller) activeController = null;
    }
  }

  function stop() {
    if (!activeController) return false;
    activeController.abort();
    activeController = null;
    return true;
  }

  window.FIRST_BREATH_AI = Object.freeze({ ask, stop, buildContext });
})();
