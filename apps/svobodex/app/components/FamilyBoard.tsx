"use client";
import {Author,authorStyle} from "./HearthCore";
import { useFamilySessionVersion } from "@/app/lib/family-session-version";

import { type FormEvent, useEffect, useMemo, useState } from "react";
import { FamilyEditorSignIn } from "@/app/components/FamilyEditorSignIn";
import { familySessionHeaders } from "@/app/lib/supabase-browser";

type BoardPost = { id: string; author: string; memberId?:string; body: string; pinned: boolean; updatedAt: number };
type Viewer = { label: string; role: "owner" | "member"; memberId?: string } | null;

export function FamilyBoard({ open, onClose }: { open: boolean; onClose: () => void }) {
  const sessionVersion = useFamilySessionVersion();
  const [posts, setPosts] = useState<BoardPost[]>([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("Open the Family Board to load the shared field.");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [viewer, setViewer] = useState<Viewer>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingDraft, setEditingDraft] = useState("");
  const orderedPosts = useMemo(() => [...posts].sort((left, right) => Number(right.pinned) - Number(left.pinned)), [posts]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setLoading(true);
    setStatus("Loading the shared family field...");
    void familySessionHeaders().then((headers) => fetch("/api/family/board", { signal: controller.signal, headers }))
      .then(async (response) => {
        const payload = await response.json() as { posts?: BoardPost[]; viewer?: Viewer; error?: string };
        if (!response.ok) throw new Error(payload.error ?? "The Family Board is not available yet.");
        setPosts(payload.posts ?? []);
        setViewer(payload.viewer ?? null);
        setStatus((payload.posts?.length ?? 0) ? "Saved family notes are shown below." : "The shared board is ready for its first note.");
      })
      .catch((error: unknown) => {
        if ((error as { name?: string }).name === "AbortError") return;
        setStatus(error instanceof Error ? error.message : "The Family Board is not available yet.");
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [open, sessionVersion]);

  async function addPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draft.trim();
    if (!body || saving || !viewer) return;
    setSaving(true);
    setStatus("Saving your note to the shared family field...");
    try {
      const response = await fetch("/api/family/board", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(await familySessionHeaders()) },
        body: JSON.stringify({ body }),
      });
      const payload = await response.json() as { post?: BoardPost; error?: string };
      if (!response.ok || !payload.post) throw new Error(payload.error ?? "That note could not be saved.");
      setPosts((current) => [payload.post!, ...current]);
      setDraft("");
      setStatus("Saved to the shared family field.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That note could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function togglePin(post: BoardPost) {
    if (saving || !viewer) return;
    setSaving(true);
    setStatus(post.pinned ? "Removing the shared pin..." : "Pinning this family note...");
    try {
      const response = await fetch("/api/family/board", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...(await familySessionHeaders()) },
        body: JSON.stringify({ id: post.id, pinned: !post.pinned }),
      });
      const payload = await response.json() as { post?: BoardPost; error?: string };
      if (!response.ok || !payload.post) throw new Error(payload.error ?? "That pin could not be updated.");
      setPosts((current) => current.map((item) => item.id === post.id ? payload.post! : item));
      setStatus("The shared board is updated.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That pin could not be updated.");
    } finally {
      setSaving(false);
    }
  }

  async function saveEdit(post: BoardPost) {
    const body = editingDraft.trim();
    if (!viewer || saving || !body) return;
    setSaving(true);
    setStatus("Saving the shared family note...");
    try {
      const response = await fetch("/api/family/board", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...(await familySessionHeaders()) },
        body: JSON.stringify({ id: post.id, body }),
      });
      const payload = await response.json() as { post?: BoardPost; error?: string };
      if (!response.ok || !payload.post) throw new Error(payload.error ?? "That note could not be updated.");
      setPosts((current) => current.map((item) => item.id === post.id ? payload.post! : item));
      setEditingId(null);
      setEditingDraft("");
      setStatus("The shared family note is saved.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That note could not be updated.");
    } finally {
      setSaving(false);
    }
  }

  async function deletePost(post: BoardPost) {
    if (!viewer || saving || !window.confirm(`Delete “${post.body}” from the shared Family Board?`)) return;
    setSaving(true);
    setStatus("Deleting the shared family note...");
    try {
      const response = await fetch("/api/family/board", {
        method: "DELETE",
        headers: { "Content-Type": "application/json", ...(await familySessionHeaders()) },
        body: JSON.stringify({ id: post.id }),
      });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "That note could not be deleted.");
      setPosts((current) => current.filter((item) => item.id !== post.id));
      setStatus("The shared family note is deleted.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That note could not be deleted.");
    } finally {
      setSaving(false);
    }
  }

  if (!open) return null;
  return (
    <aside className="family-board" aria-label="Family Board">
      <header><div><small>01 / 12 · SHARED FAMILY FIELD</small><h2>Family Board</h2></div><button type="button" onClick={onClose} aria-label="Close Family Board">×</button></header>
      <p className="family-board__boundary">Ordinary notes save to this public family board. Keep medical details, exact home locations, and credentials out of this shared space.</p>
      {!viewer ? <><p className="family-board__status">Join with your display name below. No email needed.</p><FamilyEditorSignIn /></> : <p className="family-board__status">Signed in as {viewer.label}. Every joined participant can add, edit, delete, pin, or unpin shared notes.</p>}
      <form className="family-board__composer" onSubmit={addPost}>
        <label><span className="sr-only">Write a family board note</span><textarea value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={600} rows={3} disabled={!viewer} placeholder={viewer ? "Write a calm family note..." : "Join with a display name above to write a note."} /></label>
        <button type="submit" disabled={!viewer || !draft.trim() || saving}>{saving ? "Saving..." : "Add note"}</button>
      </form>
      <p className="family-board__status" role="status">{status}</p>
      <div className="family-board__posts">
        {!loading && !orderedPosts.length ? <p className="family-board__empty">No saved notes yet. The first one becomes the beginning of the shared field.</p> : null}
        {orderedPosts.map((post) => <article style={authorStyle(post)} key={post.id} className={"author-card "+(post.pinned ? "is-pinned" : "")}><div><Author record={post}/>{post.pinned?<span>PINNED</span>:null}{viewer ? <span className="family-board__actions"><button type="button" disabled={saving} onClick={() => togglePin(post)}>{post.pinned ? "Unpin" : "Pin"}</button><button type="button" disabled={saving} onClick={() => { setEditingId(post.id); setEditingDraft(post.body); }}>Edit</button><button type="button" disabled={saving} onClick={() => deletePost(post)}>Delete</button></span> : null}</div>{editingId === post.id ? <div className="family-board__edit"><textarea value={editingDraft} maxLength={600} rows={3} onChange={(event) => setEditingDraft(event.target.value)} /><span><button type="button" disabled={saving || !editingDraft.trim()} onClick={() => saveEdit(post)}>Save</button><button type="button" disabled={saving} onClick={() => { setEditingId(null); setEditingDraft(""); }}>Cancel</button></span></div> : <p>{post.body}</p>}</article>)}
      </div>
    </aside>
  );
}
