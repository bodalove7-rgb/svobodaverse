"use client";
import {Author,authorStyle} from "./HearthCore";
import { useFamilySessionVersion } from "@/app/lib/family-session-version";

import { useEffect, useMemo, useState } from "react";
import { familySessionHeaders } from "@/app/lib/supabase-browser";

export type HearthCard = { eyebrow: string; title: string; detail: string };
type StoredCard = HearthCard & { cardIndex: number; hidden: boolean; updatedBy?:string; memberId?:string };
type Viewer = { label: string } | null;

function mergeCards(defaults: HearthCard[], saved: StoredCard[]) {
  return defaults.map((card, cardIndex) => {
    const replacement = saved.find((candidate) => candidate.cardIndex === cardIndex);
    return replacement ? { ...card, ...replacement, cardIndex } : { ...card, cardIndex, hidden: false };
  });
}

export function HearthCards({ hearthNumber, defaults }: { hearthNumber: string; defaults: HearthCard[] }) {
  const sessionVersion = useFamilySessionVersion();
  const [cards, setCards] = useState(() => mergeCards(defaults, []));
  const [viewer, setViewer] = useState<Viewer>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<HearthCard | null>(null);
  const [status, setStatus] = useState("Starter cards are visible to everyone. Join with a display name to update shared cards.");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setCards(mergeCards(defaults, []));
    setEditingIndex(null);
    setDraft(null);
    void familySessionHeaders().then((headers) => fetch(`/api/family/hearth-cards?hearth=${hearthNumber}`, { signal: controller.signal, headers }))
      .then(async (response) => {
        const payload = await response.json() as { cards?: StoredCard[]; viewer?: Viewer; error?: string };
        if (!response.ok) throw new Error(payload.error ?? "Shared hearth cards are not available yet.");
        setCards(mergeCards(defaults, payload.cards ?? []));
        setViewer(payload.viewer ?? null);
        setStatus(payload.viewer ? "Signed in for shared family editing." : "Join with a display name in the Family Board to edit shared cards.");
      })
      .catch((error: unknown) => {
        if ((error as { name?: string }).name !== "AbortError") setStatus(error instanceof Error ? error.message : "Shared hearth cards are not available yet.");
      });
    return () => controller.abort();
  }, [defaults, hearthNumber, sessionVersion]);

  const visibleCards = useMemo(() => cards.filter((card) => !card.hidden), [cards]);

  function startEdit(card: StoredCard) {
    if (!viewer) return;
    setEditingIndex(card.cardIndex);
    setDraft({ eyebrow: card.eyebrow, title: card.title, detail: card.detail });
    setStatus("Edit this shared hearth card, then save for the family.");
  }

  async function saveCard(cardIndex: number) {
    if (!viewer || !draft || saving) return;
    setSaving(true);
    setStatus("Saving the shared hearth card...");
    try {
      const response = await fetch("/api/family/hearth-cards", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...(await familySessionHeaders()) },
        body: JSON.stringify({ hearthNumber, cardIndex, ...draft }),
      });
      const payload = await response.json() as { card?: StoredCard; error?: string };
      if (!response.ok || !payload.card) throw new Error(payload.error ?? "That card could not be saved.");
      setCards((current) => current.map((card) => card.cardIndex === cardIndex ? payload.card! : card));
      setEditingIndex(null);
      setDraft(null);
      setStatus("The shared hearth card is saved.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That card could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function hideCard(card: StoredCard) {
    if (!viewer || saving || !window.confirm(`Remove “${card.title}” from this shared hearth? You can restore its starter wording later.`)) return;
    setSaving(true);
    setStatus("Removing the shared hearth card...");
    try {
      const response = await fetch("/api/family/hearth-cards", {
        method: "DELETE",
        headers: { "Content-Type": "application/json", ...(await familySessionHeaders()) },
        body: JSON.stringify({ hearthNumber, cardIndex: card.cardIndex }),
      });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "That card could not be removed.");
      setCards((current) => current.map((item) => item.cardIndex === card.cardIndex ? { ...item, hidden: true } : item));
      setStatus("The shared hearth card is removed from view.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That card could not be removed.");
    } finally {
      setSaving(false);
    }
  }

  async function restoreCard(card: StoredCard) {
    if (!viewer || saving) return;
    setSaving(true);
    setStatus("Restoring the starter hearth card...");
    try {
      const response = await fetch("/api/family/hearth-cards", {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...(await familySessionHeaders()) },
        body: JSON.stringify({ hearthNumber, cardIndex: card.cardIndex }),
      });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "That card could not be restored.");
      setCards((current) => mergeCards(defaults, current.filter((item) => item.cardIndex !== card.cardIndex)));
      setStatus("The starter hearth card is restored.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That card could not be restored.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="room-cards room-cards--editable" aria-label="Shared hearth cards">
      {visibleCards.map((card) => (
        <article key={card.cardIndex} className="room-card author-card" style={authorStyle({memberId:card.memberId,author:card.updatedBy})}>
          {editingIndex === card.cardIndex && draft ? (
            <div className="hearth-card-editor">
              <label><span>LABEL</span><input value={draft.eyebrow} maxLength={48} onChange={(event) => setDraft({ ...draft, eyebrow: event.target.value })} /></label>
              <label><span>TITLE</span><input value={draft.title} maxLength={120} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
              <label><span>DETAIL</span><textarea value={draft.detail} maxLength={180} rows={2} onChange={(event) => setDraft({ ...draft, detail: event.target.value })} /></label>
              <div><button type="button" disabled={saving} onClick={() => saveCard(card.cardIndex)}>Save card</button><button type="button" disabled={saving} onClick={() => { setEditingIndex(null); setDraft(null); }}>Cancel</button></div>
            </div>
          ) : (
            <>
              {card.updatedBy?<Author record={{memberId:card.memberId,author:card.updatedBy}}/>:null}<span>{card.eyebrow}</span><strong>{card.title}</strong><small>{card.detail}</small>
              {viewer ? <div className="room-card__actions"><button type="button" onClick={() => startEdit(card)} disabled={saving}>Edit</button><button type="button" onClick={() => hideCard(card)} disabled={saving}>Remove</button></div> : null}
            </>
          )}
        </article>
      ))}
      {!visibleCards.length ? <p className="room-cards__empty">This hearth has no visible cards right now.</p> : null}
      {viewer ? cards.filter((card) => card.hidden).map((card) => <button key={`restore-${card.cardIndex}`} className="room-cards__restore" type="button" disabled={saving} onClick={() => restoreCard(card)}>Restore starter card {card.cardIndex + 1}</button>) : null}
      <p className="room-cards__status" role="status">{status}</p>
    </section>
  );
}
