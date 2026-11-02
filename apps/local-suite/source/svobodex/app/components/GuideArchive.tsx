"use client";

import { useEffect, useState } from "react";

type Conversation = { id: string; title: string; mode: "simple" | "deep"; updatedAt: number };
type Message = { id: string; role: "user" | "assistant" | "tool"; safeContent: string };
type Memory = { id: string; safeContent: string; category: string };

export function GuideArchive({ open, onClose, onResume }: {
  open: boolean;
  onClose: () => void;
  onResume: (id: string, messages: Message[]) => void;
}) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [pending, setPending] = useState<Memory[]>([]);
  const [accepted, setAccepted] = useState<Memory[]>([]);
  const [status, setStatus] = useState("Open the archive to load your saved Guide history.");
  const [busy, setBusy] = useState(false);

  async function load() {
    setBusy(true);
    try {
      const response = await fetch("/svobodex/api/guide/archive", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "The archive could not be loaded.");
      setConversations(data.conversations ?? []); setPending(data.pendingMemories ?? []); setAccepted(data.acceptedMemories ?? []);
      setStatus("Local Guide conversations are temporary. Your existing online archive remains in hosted SvobodeX.");
    } catch (error) { setStatus(error instanceof Error ? error.message : "The archive could not be loaded."); }
    finally { setBusy(false); }
  }
  useEffect(() => { if (open) void load(); }, [open]);
  async function action(action: string, id: string, decision?: "accepted" | "dismissed") {
    setBusy(true);
    try {
      const response = await fetch("/svobodex/api/guide/archive", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, id, decision }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.error ?? "That archive action could not be completed.");
      await load();
    } catch (error) { setStatus(error instanceof Error ? error.message : "That archive action could not be completed."); setBusy(false); }
  }
  async function resume(id: string) {
    setBusy(true);
    try {
      const response = await fetch(`/svobodex/api/guide/archive?conversationId=${encodeURIComponent(id)}`, { cache: "no-store" });
      const data = await response.json(); if (!response.ok) throw new Error(data.error ?? "That conversation could not be opened.");
      onResume(id, data.messages ?? []);
    } catch (error) { setStatus(error instanceof Error ? error.message : "That conversation could not be opened."); }
    finally { setBusy(false); }
  }
  if (!open) return null;
  return <aside className="guide-archive" aria-label="Global Guide Archive">
    <header><div><small>SVOBODEX CENTER · YOUR REVIEWED HISTORY</small><h2>Guide Archive</h2></div><button onClick={onClose} aria-label="Close Guide Archive">×</button></header>
    <p className="guide-archive__boundary">Sensitive messages are intentionally not saved here. Delete permanently removes a saved ordinary conversation from your private Guide archive.</p>
    <p className="guide-archive__status">{status}</p>
    <section><h3>Conversations</h3>{!conversations.length ? <p>No durable conversations yet.</p> : conversations.map((item) => <article key={item.id}><strong>{item.title}</strong><small>{item.mode} · {new Date(item.updatedAt).toLocaleDateString()}</small><div><button disabled={busy} onClick={() => void resume(item.id)}>Open</button><button disabled={busy} onClick={() => void action("archive", item.id)}>Archive</button><button disabled={busy} onClick={() => { if (confirm("Permanently delete this saved Guide conversation?")) void action("delete", item.id); }}>Delete</button></div></article>)}</section>
    <section><h3>Memory proposals</h3>{!pending.length ? <p>The Guide has no pending memories. It will only suggest one when you ask it to remember an ordinary detail.</p> : pending.map((item) => <article key={item.id}><strong>{item.safeContent}</strong><small>{item.category}</small><div><button disabled={busy} onClick={() => void action("review", item.id, "accepted")}>Accept</button><button disabled={busy} onClick={() => void action("review", item.id, "dismissed")}>Reject</button></div></article>)}</section>
    <section><h3>Accepted memories</h3>{!accepted.length ? <p>None yet. Accepted memories remain separate from ordinary chat history.</p> : accepted.map((item) => <article key={item.id}><strong>{item.safeContent}</strong><small>{item.category}</small><div><button disabled={busy} onClick={() => void action("revoke", item.id)}>Remove</button></div></article>)}</section>
  </aside>;
}
