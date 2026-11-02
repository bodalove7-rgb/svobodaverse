"use client";

import { useEffect, useState } from "react";
import { familyLocations, type FamilyLocation } from "@/app/lib/family-locations";
import { FamilyEditorSignIn } from "@/app/components/FamilyEditorSignIn";
import { familySessionHeaders } from "@/app/lib/supabase-browser";

const startingBios: Record<FamilyLocation["id"], string> = {
  boda: "Field studio for geology, gemology, and building the Svobodaverse.",
  mom: "A warm reading room for books, care, and family wisdom.",
  brother: "A music and mindfulness room for guitar, practice, and presence.",
  uncle: "A forest room for entomology, field notes, and high-country life.",
};

type Viewer = { label: string; role: "owner" | "member"; memberId?: FamilyLocation["id"] } | null;

export function FamilyRooms({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [selectedId, setSelectedId] = useState<FamilyLocation["id"]>("boda");
  const [bios, setBios] = useState(startingBios);
  const [status, setStatus] = useState("Open Family Rooms to load shared bios.");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [viewer, setViewer] = useState<Viewer>(null);
  const member = familyLocations.find((candidate) => candidate.id === selectedId) ?? familyLocations[0];
  const canEdit = Boolean(viewer && (viewer.role === "owner" || viewer.memberId === selectedId));

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setLoading(true);
    setStatus("Loading local family bios...");
    void familySessionHeaders().then((headers) => fetch("/svobodex/api/family/profiles", { signal: controller.signal, headers }))
      .then(async (response) => {
        const payload = await response.json() as { profiles?: Array<{ memberId: FamilyLocation["id"]; bio: string }>; viewer?: Viewer; error?: string };
        if (!response.ok) throw new Error(payload.error ?? "Family Rooms is not available yet.");
        setBios((current) => {
          const next = { ...current };
          for (const profile of payload.profiles ?? []) next[profile.memberId] = profile.bio;
          return next;
        });
        setViewer(payload.viewer ?? null);
        setStatus((payload.profiles?.length ?? 0) ? "Saved family bios are shown here." : "Choose a room and save its first shared bio.");
      })
      .catch((error: unknown) => {
        if ((error as { name?: string }).name === "AbortError") return;
        setStatus(error instanceof Error ? error.message : "Family Rooms is not available yet.");
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [open]);

  async function saveBio() {
    if (saving || !canEdit) return;
    setSaving(true);
    setStatus(`Saving ${member.name}'s shared room bio...`);
    try {
      const response = await fetch("/svobodex/api/family/profiles", {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...(await familySessionHeaders()) },
        body: JSON.stringify({ memberId: selectedId, bio: bios[selectedId] }),
      });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "That room bio could not be saved.");
      setStatus(`${member.name}'s room bio is saved for the local family field.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That room bio could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  if (!open) return null;
  return (
    <aside className="family-board family-rooms" aria-label="Family Rooms">
      <header><div><small>03 / 12 · SHARED FAMILY FIELD</small><h2>Family Rooms</h2></div><button type="button" onClick={onClose} aria-label="Close Family Rooms">×</button></header>
      <p className="family-board__boundary">Shared bios save for approved family members. Photos stay off for now, and this is not a place for medical details or exact home locations.</p>
      {!viewer ? <><p className="family-board__status">Read-only family view. Each approved family editor can sign in below and update only their own bio.</p><FamilyEditorSignIn /></> : null}
      <div className="family-room-tabs" aria-label="Choose a family room">
        {familyLocations.map((candidate) => <button key={candidate.id} type="button" className={candidate.id === selectedId ? "is-active" : ""} onClick={() => setSelectedId(candidate.id)}>{candidate.initials}<span>{candidate.name}</span></button>)}
      </div>
      <section className="family-room-editor">
        <span style={{ background: member.color }} className="family-room-editor__mark">{member.initials}</span>
        <div><small>{member.region}</small><h3>{member.name}'s room</h3><p>{member.note}</p></div>
        <label><span>SHARED ROOM BIO</span><textarea value={bios[selectedId]} disabled={!canEdit} onChange={(event) => setBios((current) => ({ ...current, [selectedId]: event.target.value.slice(0, 500) }))} rows={6} /></label>
        <button className="family-room-editor__save" type="button" disabled={saving || loading || !canEdit} onClick={saveBio}>{saving ? "Saving..." : "Save shared bio"}</button>
        <p className="family-room-editor__status" role="status">{status}</p>
      </section>
    </aside>
  );
}
