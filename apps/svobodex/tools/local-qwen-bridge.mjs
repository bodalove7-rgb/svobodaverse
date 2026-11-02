/**
 * SvobodeX private Local Qwen bridge.
 *
 * This process intentionally listens only on 127.0.0.1. Tailscale Serve is
 * the only supported way to make it reachable by approved family devices;
 * Serve injects identity headers that a LAN client cannot spoof directly.
 * Never use Tailscale Funnel or bind this bridge to 0.0.0.0.
 */
import { createServer } from "node:http";

const port = Number(process.env.SVOBODEX_LOCAL_GUIDE_PORT ?? 3210);
const ollamaBaseUrl = process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434";
const allowedOrigin = process.env.SVOBODEX_SITE_ORIGIN ?? "https://svobodex-family-world.bodalove7.chatgpt.site";
const allowedEmails = new Set(
  (process.env.SVOBODEX_LOCAL_GUIDE_ALLOWED_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);
const model = process.env.SVOBODEX_LOCAL_QWEN_MODEL ?? "qwen3-vl:4b-instruct";

if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error("SVOBODEX_LOCAL_GUIDE_PORT must be a local non-privileged port.");
}
if (!allowedEmails.size) {
  throw new Error("SVOBODEX_LOCAL_GUIDE_ALLOWED_EMAILS must list at least one approved family email.");
}

function send(response, status, payload, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  if (origin === allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = allowedOrigin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
  }
  response.writeHead(status, headers);
  response.end(JSON.stringify(payload));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 16_000) request.destroy(new Error("Request too large."));
    });
    request.on("end", () => {
      try { resolve(JSON.parse(body)); } catch { reject(new Error("Invalid JSON.")); }
    });
    request.on("error", reject);
  });
}

function text(value, maximum) {
  return typeof value === "string" ? value.trim().slice(0, maximum) : "";
}

const system = `You are the SvobodeX Global Guide running locally on Boda's laptop.
You help adult family members communicate, plan, learn, and prepare drafts.
Be honest about uncertainty. Never claim you created, saved, sent, or changed anything.
Do not diagnose medical conditions. Keep responses practical and concise.`;

const server = createServer(async (request, response) => {
  const origin = request.headers.origin;
  if (request.method === "OPTIONS") {
    if (origin !== allowedOrigin) return send(response, 403, { error: "This origin is not allowed." }, origin);
    return send(response, 204, {}, origin);
  }
  if (request.method !== "POST" || request.url !== "/v1/guide") {
    return send(response, 404, { error: "Not found." }, origin);
  }
  if (origin !== allowedOrigin) return send(response, 403, { error: "This origin is not allowed." }, origin);

  // Tailscale Serve removes externally supplied copies of this header and adds
  // the authenticated tailnet user's login before proxying to localhost.
  const caller = text(request.headers["tailscale-user-login"], 320).toLowerCase();
  if (!caller || !allowedEmails.has(caller)) {
    return send(response, 403, { error: "This family device is not approved for Boda Local Qwen." }, origin);
  }

  try {
    const input = await readJson(request);
    const message = text(input?.message, 4_000);
    const mode = input?.mode === "deep" ? "deep" : "simple";
    if (!message) return send(response, 400, { error: "A short Guide message is required." }, origin);

    const ollamaResponse = await fetch(`${ollamaBaseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        stream: false,
        options: { num_predict: mode === "deep" ? 700 : 350 },
        messages: [{ role: "system", content: system }, { role: "user", content: message }],
      }),
      signal: AbortSignal.timeout(mode === "deep" ? 300_000 : 180_000),
    });
    if (!ollamaResponse.ok) {
      return send(response, 502, { error: "Boda Local Qwen could not complete this response." }, origin);
    }
    const output = await ollamaResponse.json();
    const answer = text(output?.message?.content, 24_000);
    if (!answer) return send(response, 502, { error: "Boda Local Qwen returned no usable text." }, origin);
    return send(response, 200, { text: answer, model, provider: "ollama_local" }, origin);
  } catch (error) {
    const message = error instanceof Error && /too large|Invalid JSON/.test(error.message)
      ? error.message
      : "Boda Local Qwen is unavailable. Confirm that Ollama is running on Boda's laptop.";
    return send(response, 503, { error: message }, origin);
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`SvobodeX Local Qwen bridge is listening only on http://127.0.0.1:${port}`);
});
