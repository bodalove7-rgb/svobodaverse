import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { applyReviewedGuideProposal } from "../app/lib/ai/guide-proposal-state.mjs";

async function render(pathname = "/", init = undefined) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, init ?? {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the SvobodeX family world", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>The SvobodeX Family Field<\/title>/i);
  assert.match(html, /Harmony is never broken/);
  assert.match(html, /Family Field/);
  assert.match(html, /Family Board/);
  assert.match(html, /Health &amp; Care/);
  assert.match(html, /Global Guide/);
  assert.match(html, /Twelve hearths around the globe/);
  assert.match(html, /Astronomical sky/);
  assert.match(html, /Bonnie/);
  assert.match(html, /Mark/);
  assert.match(html, /HYG catalog stars/);
  assert.match(html, /Everything goes with everything/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps family location data broad until Google is configured", async () => {
  const response = await render("/api/local-context?member=uncle");
  assert.equal(response.status, 200);
  const payload = await response.json();
  assert.equal(payload.mode, "sample");
  assert.match(payload.detail, /sample only/i);
  assert.equal(payload.humidity, null);
  assert.doesNotMatch(JSON.stringify(payload), /latitude|longitude|address/i);
});

test("reports Grounding Lite readiness without exposing a credential", async () => {
  const response = await render("/api/maps/grounding");
  assert.equal(response.status, 200);
  const payload = await response.json();
  assert.equal(typeof payload.configured, "boolean");
  assert.match(payload.privacy, /Exact home and cabin coordinates are excluded/i);
  assert.doesNotMatch(JSON.stringify(payload), /AIza|api[_ -]?key/i);
});

test("keeps the NASA globe fallback when a browser map credential is absent", async () => {
  const response = await render("/api/maps/browser-config");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control") ?? "", /no-store/i);
  const payload = await response.json();
  assert.equal(payload.configured, false);
  assert.match(payload.detail, /fallback/i);
  assert.doesNotMatch(JSON.stringify(payload), /AIza/i);
});

test("keeps the Weather server key out of URLs and responses", { concurrency: false }, async () => {
  const testKey = "unit-test-weather-key";
  const previousKey = process.env.GOOGLE_MAPS_SERVER_API_KEY;
  const originalFetch = globalThis.fetch;
  let capturedUrl = "";
  let capturedHeader = "";

  process.env.GOOGLE_MAPS_SERVER_API_KEY = testKey;
  globalThis.fetch = async (input, init) => {
    capturedUrl = input instanceof Request ? input.url : String(input);
    capturedHeader = new Headers(init?.headers).get("X-Goog-Api-Key") ?? "";
    return Response.json({
      currentTime: "2026-07-16T12:00:00Z",
      weatherCondition: { description: { text: "Clear" } },
      temperature: { degrees: 99, unit: "FAHRENHEIT" },
      feelsLikeTemperature: { degrees: 101, unit: "FAHRENHEIT" },
      relativeHumidity: 22,
      precipitation: { probability: { percent: 3, type: "RAIN" } },
      wind: { direction: { cardinal: "WEST" }, speed: { value: 7, unit: "MILES_PER_HOUR" } },
    });
  };

  try {
    const response = await render("/api/local-context?member=boda");
    assert.equal(response.status, 200);
    const payload = await response.json();
    assert.equal(payload.mode, "live");
    assert.equal(payload.humidity, 22);
    assert.equal(capturedHeader, testKey);
    assert.doesNotMatch(capturedUrl, /(?:[?&]key=|unit-test-weather-key)/i);
    assert.doesNotMatch(JSON.stringify(payload), /unit-test-weather-key/i);
  } finally {
    globalThis.fetch = originalFetch;
    if (previousKey === undefined) delete process.env.GOOGLE_MAPS_SERVER_API_KEY;
    else process.env.GOOGLE_MAPS_SERVER_API_KEY = previousKey;
  }
});

test("publishes plain-language privacy and terms pages for live providers and Guide boundaries", async () => {
  const privacy = await render("/privacy");
  assert.equal(privacy.status, 200);
  const privacyHtml = await privacy.text();
  assert.match(privacyHtml, /broad family regions/i);
  assert.match(privacyHtml, /Global Guide and OpenAI/i);
  assert.match(privacyHtml, /Public web search is off by default/i);
  assert.match(privacyHtml, /Reviewed long-term memory is prepared but not active/i);

  const terms = await render("/terms");
  assert.equal(terms.status, 200);
  const termsHtml = await terms.text();
  assert.match(termsHtml, /Google Maps Platform Terms of Service/i);
  assert.match(termsHtml, /A proposal changes nothing until the family member presses Apply/i);
  assert.match(termsHtml, /do not diagnose, prescribe, recommend treatment/i);
});

test("runs the development-only Guide acceptance path without a provider key or state change", { concurrency: false }, async () => {
  const previousKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;

  try {
    const response = await render("/api/guide", {
      method: "POST",
      headers: {
        accept: "text/event-stream",
        "content-type": "application/json",
        "x-svobodex-guide-mock": "acceptance",
      },
      body: JSON.stringify({
        message: "Open the detailed Ground Map for 3816 N. 83rd Avenue.",
        mode: "simple",
        webSearch: false,
        conversationId: "qa_mock_acceptance",
        history: [],
        context: {
          globeMode: "cosmic",
          mapPreset: "world",
          selectedMemberId: null,
          gateNumber: "01",
          gateTitle: "Family Sky",
        },
      }),
    });
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/event-stream/i);

    const stream = await response.text();
    assert.match(stream, /Terra Medium \(simulated\)/);
    assert.match(stream, /mock-no-provider/);
    assert.match(stream, /local acceptance response/i);
    assert.match(stream, /mock-ground-map-proposal/);
    assert.match(stream, /"action":"set_globe_mode"/);
    assert.match(stream, /"target":"ground"/);
    assert.match(stream, /"inputTokens":0/);
    assert.match(stream, /"outputTokens":0/);
    assert.doesNotMatch(stream, /3816|83rd|Avenue|latitude|longitude|address/i);
  } finally {
    if (previousKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousKey;
  }
});

test("keeps the provider safety identifier inside the API length boundary", async () => {
  const root = new URL("..", import.meta.url);
  const [safetyId, guideRoute] = await Promise.all([
    readFile(new URL("app/lib/ai/safety-id.ts", root), "utf8"),
    readFile(new URL("app/api/guide/route.ts", root), "utf8"),
  ]);
  assert.match(safetyId, /return ownerHash\.slice\(0, 64\);/);
  assert.match(guideRoute, /safety_identifier: createProviderSafetyIdentifier\(ownerHash\)/);
});

test("stages a replaceable private Local Qwen provider without exposing localhost", async () => {
  const root = new URL("..", import.meta.url);
  const [registry, guideRoute, envExample] = await Promise.all([
    readFile(new URL("app/lib/ai/model-registry.ts", root), "utf8"),
    readFile(new URL("app/api/guide/route.ts", root), "utf8"),
    readFile(new URL(".env.example", root), "utf8"),
  ]);
  assert.match(registry, /"ollama_local"/);
  assert.match(registry, /private-local-gateway/);
  assert.match(registry, /Boda Local Qwen fallback/);
  assert.match(guideRoute, /resolveGuideProvider/);
  assert.match(guideRoute, /private local connection to be enabled/);
  assert.match(envExample, /SVOBODEX_GUIDE_PROVIDER=openai/);
  assert.match(envExample, /SVOBODEX_LOCAL_GUIDE_GATEWAY_TOKEN=/);
  assert.doesNotMatch(envExample, /http:\/\/localhost:11434/);
});

test("keeps Terra, Local Qwen, and AI-off choices honest while creation tools stay reviewed", async () => {
  const root = new URL("..", import.meta.url);
  const [guide, route, types] = await Promise.all([
    readFile(new URL("app/components/GlobalGuide.tsx", root), "utf8"),
    readFile(new URL("app/api/guide/route.ts", root), "utf8"),
    readFile(new URL("app/lib/ai/types.ts", root), "utf8"),
  ]);
  assert.match(types, /GuideEngine = "terra" \| "qwen" \| "off"/);
  assert.match(guide, /Terra online/);
  assert.match(guide, /Local Qwen/);
  assert.match(guide, /AI off/);
  assert.match(guide, /Document Studio/);
  assert.match(guide, /Image Studio/);
  assert.match(guide, /create only after approval/);
  assert.match(route, /Local Qwen is not connected to the private family network yet/);
  assert.match(route, /Global Guide is off for this session/);
});

test("saves non-sensitive Global Guide conversations and renders simple emphasis", async () => {
  const root = new URL("..", import.meta.url);
  const [guideRoute, guideClient] = await Promise.all([
    readFile(new URL("app/api/guide/route.ts", root), "utf8"),
    readFile(new URL("app/components/GlobalGuide.tsx", root), "utf8"),
  ]);
  assert.match(guideRoute, /async function preparePersistence/);
  assert.match(guideRoute, /preparePersistableGuideText/);
  assert.match(guideRoute, /appendMessage\(/);
  assert.match(guideClient, /function renderGuideText/);
  assert.match(guideClient, /renderGuideText\(message\.content\)/);
  assert.match(guideClient, /Saved in your Guide history/);
});

test("changes Globe state only through an explicit reviewed Guide proposal", () => {
  const untouched = {
    globeMode: "cosmic",
    selectedMemberId: null,
    cosmicPreset: "world",
    mapPreset: "world",
    skyOpen: false,
    guideOpen: true,
  };

  assert.deepEqual(untouched, {
    globeMode: "cosmic",
    selectedMemberId: null,
    cosmicPreset: "world",
    mapPreset: "world",
    skyOpen: false,
    guideOpen: true,
  });
  assert.deepEqual(
    applyReviewedGuideProposal(untouched, { action: "set_globe_mode", target: "ground" }),
    { ...untouched, globeMode: "ground" },
  );
  assert.deepEqual(
    applyReviewedGuideProposal(untouched, { action: "focus_family", target: "uncle" }),
    { ...untouched, selectedMemberId: "uncle", cosmicPreset: "selected", mapPreset: "place" },
  );
  assert.deepEqual(
    applyReviewedGuideProposal(untouched, { action: "set_map_preset", target: "near" }),
    { ...untouched, globeMode: "ground", mapPreset: "near" },
  );
  assert.deepEqual(
    applyReviewedGuideProposal(untouched, { action: "open_family_sky", target: "sky" }),
    { ...untouched, skyOpen: true, guideOpen: false },
  );
  assert.deepEqual(untouched, {
    globeMode: "cosmic",
    selectedMemberId: null,
    cosmicPreset: "world",
    mapPreset: "world",
    skyOpen: false,
    guideOpen: true,
  });
});

test("keeps Guide Apply, Discard, Stop, resize, and fullscreen contracts visible in the client", async () => {
  const root = new URL("..", import.meta.url);
  const [guide, globe, styles] = await Promise.all([
    readFile(new URL("app/components/GlobalGuide.tsx", root), "utf8"),
    readFile(new URL("app/components/CosmicGlobe.tsx", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);
  assert.match(guide, /onApplyProposal\(proposal\); setProposal\(null\);/);
  assert.match(guide, /onClick=\{\(\) => setProposal\(null\)\}>Discard/);
  assert.match(guide, /onClick=\{\(\) => abortRef\.current\?\.abort\(\)\}/);
  assert.match(guide, /x-svobodex-guide-mock/);
  assert.match(guide, /Local simulator: zero provider calls, zero stored memory, and zero usage cost/);
  assert.match(await readFile(new URL("app/page.tsx", root), "utf8"), /guideTest.*===\s*['"]1['"]/);
  assert.match(globe, /window\.visualViewport\?\.addEventListener\("resize"/);
  assert.match(globe, /document\.addEventListener\("fullscreenchange"/);
  assert.match(styles, /@media \(max-width: 520px\)/);
});

test("connects the Family Board to the durable private family field", async () => {
  const board = await readFile(new URL("app/components/FamilyBoard.tsx", new URL("..", import.meta.url)), "utf8");
  assert.match(board, /SHARED FAMILY FIELD/);
  assert.match(board, /\/api\/family\/board/);
  assert.match(board, /Keep medical details, exact home locations, and credentials out/);
  assert.match(board, /Add note/);
  assert.match(board, /Unpin/);
  assert.doesNotMatch(board, /localStorage|sessionStorage|indexedDB/i);
});

test("connects Calendar and Plans to durable shared planning while external calendars stay off", async () => {
  const plans = await readFile(new URL("app/components/FamilyPlans.tsx", new URL("..", import.meta.url)), "utf8");
  assert.match(plans, /separate from outside calendars/);
  assert.match(plans, /\/api\/family\/plans/);
  assert.match(plans, /Add plan/);
  assert.match(plans, /Confirm/);
  assert.doesNotMatch(plans, /localStorage|sessionStorage|indexedDB/i);
});

test("saves Family Room bios without exposing a photo upload path", async () => {
  const rooms = await readFile(new URL("app/components/FamilyRooms.tsx", new URL("..", import.meta.url)), "utf8");
  assert.match(rooms, /\/api\/family\/profiles/);
  assert.match(rooms, /Photos stay off for now/);
  assert.match(rooms, /SHARED ROOM BIO/);
  assert.match(rooms, /Save shared bio/);
  assert.doesNotMatch(rooms, /localStorage|sessionStorage|indexedDB|input[^>]+type=.file./i);
});

test("keeps a drawer above its blurred click-to-close backdrop", async () => {
  const styles = await readFile(new URL("app/globals.css", new URL("..", import.meta.url)), "utf8");
  assert.match(styles, /\.family-board \{ position: fixed; z-index: 101;/);
  assert.match(styles, /\.drawer-scrim \{\s*position: fixed;\s*z-index: 100;/);
});

test("blocks public web search before sending sensitive content to a provider", { concurrency: false }, async () => {
  const previousKey = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = "test-key-present-but-never-used";
  try {
    const response = await render("/api/guide", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "oai-authenticated-user-email": "policy-test@svobodex.invalid",
      },
      body: JSON.stringify({
        message: "Can you search the web about my upcoming lumbar surgery?",
        mode: "simple",
        webSearch: true,
        conversationId: "qa_sensitive_web_boundary",
        history: [],
        context: {
          globeMode: "cosmic",
          mapPreset: "world",
          selectedMemberId: null,
          gateNumber: "11",
          gateTitle: "Health & Care",
        },
      }),
    });
    assert.equal(response.status, 400);
    assert.match((await response.json()).error, /Public web search is off for sensitive requests/i);
  } finally {
    if (previousKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousKey;
  }
});

test("keeps the Global Guide inside the configured family email list", { concurrency: false }, async () => {
  const previousAllowlist = process.env.SVOBODEX_FAMILY_ALLOWED_EMAILS;
  const previousKey = process.env.OPENAI_API_KEY;
  process.env.SVOBODEX_FAMILY_ALLOWED_EMAILS = "boda@example.com,mark@example.com";
  process.env.OPENAI_API_KEY = "test-key-present-but-never-used";
  try {
    const response = await render("/api/guide", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "oai-authenticated-user-email": "outside@example.com",
      },
      body: JSON.stringify({
        message: "Show the globe.",
        mode: "simple",
        webSearch: false,
        conversationId: "qa_family_allowlist",
        history: [],
        context: {
          globeMode: "cosmic",
          mapPreset: "world",
          selectedMemberId: null,
          gateNumber: "01",
          gateTitle: "Family Board",
        },
      }),
    });
    assert.equal(response.status, 403);
    assert.match((await response.json()).error, /not enabled for this ChatGPT account/i);
  } finally {
    if (previousAllowlist === undefined) delete process.env.SVOBODEX_FAMILY_ALLOWED_EMAILS;
    else process.env.SVOBODEX_FAMILY_ALLOWED_EMAILS = previousAllowlist;
    if (previousKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousKey;
  }
});
