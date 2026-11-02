"use client";

import {
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  GuideCitation,
  GuideContext,
  GuideEngine,
  GuideHistoryMessage,
  GuideMode,
  GuideProposal,
  GuideSseEvent,
  StudioProposal,
} from "@/app/lib/ai/types";
import { exportStudioDocument } from "@/app/lib/studio/document-export";
import { GuideArchive } from "@/app/components/GuideArchive";

type GuideMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: GuideCitation[];
  pending?: boolean;
  error?: boolean;
};

type GlobalGuideProps = {
  open: boolean;
  localTestMode: boolean;
  context: GuideContext;
  contextLabel: string;
  onClose: () => void;
  onApplyProposal: (proposal: GuideProposal) => void;
};

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function parseSseBlock(block: string): GuideSseEvent | null {
  const data = block
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trimStart())
    .join("\n");
  if (!data) return null;
  try {
    return JSON.parse(data) as GuideSseEvent;
  } catch {
    return null;
  }
}

function proposalLabel(proposal: GuideProposal) {
  if (proposal.action === "set_globe_mode") {
    return proposal.target === "ground" ? "Open detailed Ground Map" : "Return to Cosmic Earth";
  }
  if (proposal.action === "focus_family") return `Focus on ${proposal.target}`;
  if (proposal.action === "set_map_preset") return `Use ${proposal.target} map view`;
  return "Open Family Sky";
}

function renderGuideText(content: string) {
  return content.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${index}-${part}`}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export function GlobalGuide({
  open,
  localTestMode,
  context,
  contextLabel,
  onClose,
  onApplyProposal,
}: GlobalGuideProps) {
  const [mode, setMode] = useState<GuideMode>("simple");
  const [engine, setEngine] = useState<GuideEngine>("off");
  const [webSearch, setWebSearch] = useState(false);
  const [reviewCards, setReviewCards] = useState({ documents: true, images: true });
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<GuideMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Good evening. I can help with this room, a family region, or the globe. Any navigation I suggest will wait for your approval.",
    },
  ]);
  const [proposal, setProposal] = useState<GuideProposal | null>(null);
  const [studioProposal, setStudioProposal] = useState<StudioProposal | null>(null);
  const [studioResult, setStudioResult] = useState<string | null>(null);
  const [privateBridgeUrl, setPrivateBridgeUrl] = useState("");
  const [bridgeImage, setBridgeImage] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [modelLabel, setModelLabel] = useState("Terra");
  const [isConnected, setIsConnected] = useState(localTestMode);
  const [persistence, setPersistence] = useState<"durable" | "temporary">("temporary");
  const [usage, setUsage] = useState<{ input: number; output: number } | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const conversationIdRef = useRef<string>(makeId());
  const abortRef = useRef<AbortController | null>(null);
  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      conversationRef.current?.scrollTo({
        top: conversationRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [messages, open, proposal]);

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    setPrivateBridgeUrl(window.localStorage.getItem("svobodex-private-image-bridge") ?? "");
  }, []);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || isStreaming) return;

    const history: GuideHistoryMessage[] = messages
      .filter((message) => message.id !== "welcome" && !message.error && message.content.trim())
      .slice(-10)
      .map((message) => ({ role: message.role, content: message.content }));
    const userMessage: GuideMessage = { id: makeId(), role: "user", content: text };
    const assistantId = makeId();
    setMessages((current) => [
      ...current,
      userMessage,
      { id: assistantId, role: "assistant", content: "", pending: true },
    ]);
    setInput("");
    setProposal(null);
    setStudioProposal(null);
    setStudioResult(null);
    setUsage(null);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;
    let receivedText = false;
    let receivedProposal = false;
    try {
      const response = await fetch("/svobodex/api/guide", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(localTestMode ? { "x-svobodex-guide-mock": "acceptance" } : {}),
        },
        cache: "no-store",
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          mode,
          engine,
          webSearch,
          conversationId: conversationIdRef.current,
          history,
          context,
        }),
      });
      if (!response.ok || !response.body) {
        const payload = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(payload?.error ?? "The Global Guide is unavailable right now.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const blocks = buffer.split("\n\n");
        buffer = blocks.pop() ?? "";
        for (const block of blocks) {
          const guideEvent = parseSseBlock(block);
          if (!guideEvent) continue;
          if (guideEvent.type === "meta") {
            setModelLabel(guideEvent.modelLabel);
            setIsConnected(true);
            setPersistence(guideEvent.persistence);
          } else if (guideEvent.type === "text") {
            receivedText = true;
            setMessages((current) => current.map((message) =>
              message.id === assistantId
                ? { ...message, content: message.content + guideEvent.delta, pending: false }
                : message,
            ));
          } else if (guideEvent.type === "citation") {
            setMessages((current) => current.map((message) => {
              if (message.id !== assistantId) return message;
              const citations = message.citations ?? [];
              return citations.some((citation) => citation.url === guideEvent.citation.url)
                ? message
                : { ...message, citations: [...citations, guideEvent.citation] };
            }));
          } else if (guideEvent.type === "proposal") {
            receivedProposal = true;
            setProposal(guideEvent.proposal);
          } else if (guideEvent.type === "studio_proposal") {
            receivedProposal = true;
            setStudioProposal(guideEvent.proposal);
          } else if (guideEvent.type === "usage") {
            setUsage({ input: guideEvent.inputTokens, output: guideEvent.outputTokens });
          } else if (guideEvent.type === "memory_proposal") {
            setMessages((current) => current.map((message) => message.id === assistantId
              ? { ...message, content: `${message.content}\n\nI prepared an opt-in memory proposal. Review it in Guide Archive before anything is remembered.` }
              : message));
          } else if (guideEvent.type === "error") {
            throw new Error(guideEvent.message);
          }
        }
        if (done) break;
      }

      setMessages((current) => current.map((message) => {
        if (message.id !== assistantId) return message;
        if (receivedText || message.content) return { ...message, pending: false };
        if (receivedProposal) return { ...message, content: "I prepared a globe suggestion for your review.", pending: false };
        return { ...message, content: "I completed the request without a text response. Please try rephrasing it.", pending: false };
      }));
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setMessages((current) => current.map((message) =>
          message.id === assistantId
            ? { ...message, content: message.content || "Response stopped.", pending: false }
            : message,
        ));
      } else {
        const message = error instanceof Error ? error.message : "The Global Guide is unavailable right now.";
        setMessages((current) => current.map((candidate) =>
          candidate.id === assistantId
            ? { ...candidate, content: message, pending: false, error: true }
            : candidate,
        ));
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setIsStreaming(false);
    }
  }

  const estimatedCost = usage
    ? usage.input * 0.0000025 + usage.output * 0.000015
    : null;

  async function createApprovedDocument() {
    if (!studioProposal || studioProposal.action !== "prepare_document") return;
    setIsExporting(true);
    try {
      await exportStudioDocument(studioProposal);
      setStudioResult("Your approved file was created and downloaded.");
    } catch {
      setStudioResult("The document could not be created in this browser. Your reviewed draft remains visible.");
    } finally {
      setIsExporting(false);
    }
  }

  function savePrivateBridgeUrl() {
    const normalized = privateBridgeUrl.trim().replace(/\/$/, "");
    setPrivateBridgeUrl(normalized);
    window.localStorage.setItem("svobodex-private-image-bridge", normalized);
    setStudioResult(normalized ? "Private generator saved on this device." : "Private generator address cleared from this device.");
  }

  async function generateWithPrivateBridge() {
    if (!studioProposal || studioProposal.action !== "prepare_image") return;
    const bridge = privateBridgeUrl.trim().replace(/\/$/, "");
    if (!bridge) {
      setStudioResult("Paste and save your private Tailscale bridge address first.");
      return;
    }
    setIsGeneratingImage(true);
    setBridgeImage(null);
    setStudioResult("Your laptop is generating one private image. This can take a while on CPU.");
    try {
      const response = await fetch(`${bridge}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: studioProposal.prompt,
          negativePrompt: studioProposal.negativePrompt,
          width: studioProposal.width,
          height: studioProposal.height,
          steps: studioProposal.steps,
          cfgScale: 6,
        }),
      });
      const payload = await response.json().catch(() => null) as { image?: string; error?: string } | null;
      if (!response.ok || !payload?.image) throw new Error(payload?.error ?? "The private generator did not return an image.");
      setBridgeImage(`data:image/png;base64,${payload.image}`);
      setStudioResult("Private image complete. It stayed on your laptop and this device.");
    } catch (error) {
      setStudioResult(error instanceof Error ? error.message : "The private generator could not be reached.");
    } finally {
      setIsGeneratingImage(false);
    }
  }

  return (
    <>
      <aside
        className={`guide-drawer ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        aria-label="Global Guide"
      >
        <div className="guide-header">
          <div className="guide-identity">
            <span className="guide-orb"><i /></span>
            <span><small>SVOBODEX CENTER · LIVE PILOT</small><strong>Global Guide</strong></span>
          </div>
          <div><button type="button" className="guide-archive-button" onClick={() => { setArchiveOpen(true); onClose(); }}>Guide Archive</button><button type="button" onClick={onClose} aria-label="Close Global Guide">×</button></div>
        </div>

        <div className="guide-runtime-strip" aria-label="Global Guide runtime status">
          <span><i className={engine === "off" ? "is-off" : localTestMode ? "is-local" : isConnected ? "is-live" : "is-pending"} /> {engine === "off" ? "Guide off" : engine === "qwen" ? "Local Qwen · optional" : localTestMode ? "Local simulator" : isConnected ? `${modelLabel} connected` : `${modelLabel} · not connected`}</span>
          <span>Review cards {reviewCards.documents || reviewCards.images ? "on" : "off"}</span>
          <span>Actions require approval</span>
        </div>

        {localTestMode ? (
          <p className="guide-local-test-note">Local simulator: zero provider calls, zero stored memory, and zero usage cost.</p>
        ) : null}

        <div className="mode-switch" aria-label="Response depth">
          <button className={mode === "simple" ? "is-active" : ""} onClick={() => setMode("simple")}>
            <strong>Simple</strong><small>Short · one next step</small>
          </button>
          <button className={mode === "deep" ? "is-active" : ""} onClick={() => setMode("deep")}>
            <strong>Deep</strong><small>Context · sources · paths</small>
          </button>
        </div>

        <section className="guide-engine-switch" aria-label="Guide engine">
          <span>GUIDE ENGINE</span>
          <div>
            <button type="button" className={engine === "terra" ? "is-active" : ""} onClick={() => setEngine("terra")} disabled={isStreaming}>Terra online</button>
            <button type="button" className={engine === "qwen" ? "is-active" : ""} onClick={() => setEngine("qwen")} disabled={isStreaming}>Local Qwen</button>
            <button type="button" className={engine === "off" ? "is-active" : ""} onClick={() => setEngine("off")} disabled={isStreaming}>AI off</button>
          </div>
          <small>{engine === "terra"
            ? "Open hosted SvobodeX for its existing online Guide. Local saves do not invoke it."
            : engine === "qwen"
              ? "Uses an already installed model on this laptop. Select its model name in Suite settings."
              : "The app stays fully usable without an AI Guide."}</small>
        </section>

        <section className="guide-workbench" aria-label="Reviewed creation tools">
          <div><span>REVIEWED CREATION TOOLS</span><small>Prepare first · create only after approval</small></div>
          <label><input type="checkbox" checked={reviewCards.documents} onChange={() => setReviewCards((cards) => ({ ...cards, documents: !cards.documents }))} /> Document Studio <em>drafts for Word, Excel, and PowerPoint</em></label>
          <label><input type="checkbox" checked={reviewCards.images} onChange={() => setReviewCards((cards) => ({ ...cards, images: !cards.images }))} /> Image Studio <em>prompt and settings cards</em></label>
        </section>

        <div className="guide-context">
          <span>Using</span><b>{contextLabel}</b><i>＋</i><b>{webSearch ? "Live public sources" : "App context only"}</b>
        </div>

        <div ref={conversationRef} className="guide-conversation" aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={`guide-message guide-message--${message.role === "assistant" ? "guide" : "you"} ${message.error ? "is-error" : ""}`}>
              <span>{message.role === "assistant" ? "GUIDE" : "YOU"}</span>
              <p>{message.pending && !message.content ? <em>Thinking with {modelLabel}…</em> : renderGuideText(message.content)}</p>
              {message.citations?.length ? (
                <div className="guide-citations" aria-label="Sources">
                  {message.citations.map((citation) => (
                    <a key={citation.url} href={citation.url} target="_blank" rel="noreferrer">{citation.title}</a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}

          {!isStreaming && messages.length === 1 ? (
            <div className="starter-chips">
              <button type="button" onClick={() => setInput("What is the cabin weather and Moon like this weekend?")}>Cabin weather + Moon</button>
              <button type="button" onClick={() => setInput("Show me how the Cosmic Earth and detailed Ground Map work together")}>Explain the two globe modes</button>
            </div>
          ) : null}

          {proposal ? (
            <section className="guide-action-proposal" aria-label="Proposed globe action">
              <span>ACTION PREVIEW · NOTHING CHANGED YET</span>
              <strong>{proposalLabel(proposal)}</strong>
              <p>{proposal.explanation}</p>
              <div>
                <button type="button" onClick={() => { onApplyProposal(proposal); setProposal(null); }}>Apply</button>
                <button type="button" onClick={() => setProposal(null)}>Discard</button>
              </div>
            </section>
          ) : null}

          {studioProposal ? (
            <section className="guide-studio-proposal" aria-label="Reviewed creation proposal">
              <span>{studioProposal.action === "prepare_document" ? "DOCUMENT STUDIO · REVIEW BEFORE CREATE" : "IMAGE STUDIO · REVIEW BEFORE GENERATE"}</span>
              <strong>{studioProposal.title}</strong>
              {studioProposal.action === "prepare_document" ? (
                <>
                  <p>{studioProposal.summary}</p>
                  <ul>{studioProposal.sections.map((section) => <li key={section.heading}><b>{section.heading}</b><small>{section.body}</small></li>)}</ul>
                  <div>
                    <button type="button" onClick={createApprovedDocument} disabled={isExporting}>{isExporting ? "Creating…" : `Create ${studioProposal.kind === "word" ? "Word file" : studioProposal.kind === "excel" ? "Excel file" : "PowerPoint file"}`}</button>
                    <button type="button" onClick={() => { setStudioProposal(null); setStudioResult(null); }}>Discard</button>
                  </div>
                </>
              ) : (
                <>
                  <p><b>Prompt:</b> {studioProposal.prompt}</p>
                  <p><b>Avoid:</b> {studioProposal.negativePrompt}</p>
                  <small>{studioProposal.width} × {studioProposal.height} · {studioProposal.steps} steps · This sends one approved request to Boda's private laptop generator.</small>
                  <label className="private-bridge-field"><span>Private generator address</span><input value={privateBridgeUrl} onChange={(event) => setPrivateBridgeUrl(event.target.value)} placeholder="https://your-laptop.tailnet.ts.net" inputMode="url" /></label>
                  <small>Available only while the laptop, Stable Diffusion, and the private family network are on.</small>
                  <div><button type="button" onClick={savePrivateBridgeUrl}>Save bridge</button><button type="button" onClick={generateWithPrivateBridge} disabled={isGeneratingImage}>{isGeneratingImage ? "Generating…" : "Generate privately"}</button></div>
                  <div><button type="button" onClick={() => navigator.clipboard?.writeText(studioProposal.prompt)}>Copy prompt</button><button type="button" onClick={() => { setStudioProposal(null); setStudioResult(null); setBridgeImage(null); }}>Discard</button></div>
                  {bridgeImage ? <img className="private-bridge-image" src={bridgeImage} alt="Image generated by Boda's private local Stable Diffusion server" /> : null}
                </>
              )}
              {studioResult ? <em>{studioResult}</em> : null}
            </section>
          ) : null}

          <section className="guide-memory-state" aria-label="Memory status">
            <span>MEMORY</span>
            <strong>{persistence === "durable" ? "Saved in your Guide history" : "Temporary for this sensitive message"}</strong>
            <p>{persistence === "durable"
              ? "This conversation is saved for your signed-in family account. A shared Family Guide Archive will make saved conversations easy for the whole family to revisit."
              : "This message stays out of saved history because it may contain sensitive details or identifiers."}</p>
          </section>
        </div>

        <form className="guide-composer" onSubmit={sendMessage}>
          <label>
            <span className="sr-only">Ask Global Guide</span>
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={engine === "off" ? "Turn on an engine to ask the Guide…" : engine === "qwen" ? "Ask your selected local model…" : "Ask, find, compare, or prepare…"}
              rows={2}
              maxLength={4_000}
              disabled={isStreaming || engine === "off"}
            />
          </label>
          <div>
            <button
              type="button"
              className={`tool-button ${webSearch ? "is-active" : ""}`}
              aria-pressed={webSearch}
              onClick={() => setWebSearch((current) => !current)}
              disabled={isStreaming || engine === "off"}
            >
              ⊕ Public web <span>{webSearch ? "on" : "off"}</span>
            </button>
            {isStreaming ? (
              <button type="button" className="send-button is-stop" onClick={() => abortRef.current?.abort()} aria-label="Stop Global Guide">■</button>
            ) : (
              <button type="submit" className="send-button" aria-label="Send to Global Guide" disabled={!input.trim() || engine === "off"}>↑</button>
            )}
          </div>
        </form>
        <p className="guide-boundary">
          Review before action · {usage ? `${usage.input + usage.output} text tokens` : "usage shown after response"}
          {estimatedCost !== null ? ` · about $${estimatedCost.toFixed(4)} text cost` : ""}
        </p>
      </aside>
      {open ? <button className="drawer-scrim" onClick={onClose} aria-label="Close Global Guide" /> : null}
      <GuideArchive open={archiveOpen} onClose={() => setArchiveOpen(false)} onResume={(id, restored) => {
        conversationIdRef.current = id;
        setMessages(restored.map((message) => ({ id: message.id, role: message.role === "assistant" ? "assistant" : "user", content: message.safeContent })));
        setArchiveOpen(false);
      }} />
    </>
  );
}
