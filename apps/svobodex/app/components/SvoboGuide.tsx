"use client";

import { useEffect, useRef, useState } from "react";
import { GlobalGuide as LegacyGlobalGuide, type GlobalGuideProps } from "./GlobalGuide";
import { sharedGuideUrl } from "../lib/ai/shared-guide-doorway.mjs";

/** A shared conversation doorway, not a second implementation or memory migration. */
export function SvoboGuide(props: GlobalGuideProps) {
  const [started, setStarted] = useState(false);
  const [legacyOpen, setLegacyOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const active = props.open && !legacyOpen;

  useEffect(() => {
    if (!props.open) return;
    setStarted(true);
    if (active) closeRef.current?.focus();
  }, [props.open, active]);

  useEffect(() => {
    if (!active) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) props.onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [active, props.onClose]);

  return <>
    {active ? <button className="drawer-scrim" type="button" aria-label="Close Svobo-Guide overlay" onClick={props.onClose} /> : null}
    <aside className="svobo-guide-shared" hidden={!active} role="dialog" aria-modal={active ? true : undefined} aria-label="Svobo-Guide shared conversation">
      <header>
        <div><small>ONE PRIVATE COMPANION · SHARED HEARTSTONE CONVERSATION</small><h2>Svobo-Guide</h2></div>
        <button ref={closeRef} type="button" onClick={props.onClose} aria-label="Close Svobo-Guide">×</button>
      </header>
      <nav aria-label="Svobo-Guide doors">
        <a href={sharedGuideUrl(false)} target="_blank" rel="noopener noreferrer">Open full Svobo-Guide chat ↗</a>
        <a href="https://svobodaverse-heartstone.bodalove7.chatgpt.site/image-studio/" target="_blank" rel="noopener noreferrer">Image Resonance ↗</a>
      </nav>
      <p className="svobo-guide-shared-note">Chat here with the same hosted Svobo-Guide and saved conversations used by HeartStone. Opening this window makes no model request. Your SvobodeX room and archive are separate until a reviewed context or memory handoff is connected.</p>
      <div className="svobo-guide-shared-frame">
        {started ? <iframe src={sharedGuideUrl(true)} title="Svobo-Guide shared saved conversation" referrerPolicy="strict-origin-when-cross-origin" /> : <p>Open the Guide to load your shared chat.</p>}
      </div>
      <details className="svobo-guide-legacy-tools">
        <summary>SvobodeX archive, Local Qwen & legacy tools</summary>
        <p>Your older Guide is retained for its local controls, archived conversations and reviewed globe/document proposals. Its Local Qwen option is staged; it is not the Image Resonance Qwen bridge. Choosing it does not install or connect a model.</p>
        <div><button type="button" onClick={() => setLegacyOpen(true)}>Open legacy Guide controls & existing archive</button></div>
        <p>If the shared chat cannot sign in inside this window, use Open full Svobo-Guide chat. No private context is copied into a URL or cross-origin message.</p>
      </details>
    </aside>
    <LegacyGlobalGuide {...props} open={props.open && legacyOpen} onClose={() => { setLegacyOpen(false); props.onClose(); }} />
  </>;
}
