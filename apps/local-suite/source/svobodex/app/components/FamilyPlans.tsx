"use client";

import { type FormEvent, useEffect, useState } from "react";

type Plan = { id: string; title: string; when: string; confirmed: boolean; author: string; updatedAt: number };

export function FamilyPlans({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [title, setTitle] = useState("");
  const [when, setWhen] = useState("");
  const [status, setStatus] = useState("Open Calendar & Plans to load the shared field.");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setLoading(true);
    setStatus("Loading local family plans…");
    fetch("/svobodex/api/family/plans", { signal: controller.signal })
      .then(async (response) => {
        const payload = await response.json() as { plans?: Plan[]; error?: string };
        if (!response.ok) throw new Error(payload.error ?? "Calendar & Plans is not available yet.");
        setPlans(payload.plans ?? []);
        setStatus((payload.plans?.length ?? 0) ? "Saved family plans are shown below." : "The shared plan field is ready for its first plan.");
      })
      .catch((error: unknown) => {
        if ((error as { name?: string }).name === "AbortError") return;
        setStatus(error instanceof Error ? error.message : "Calendar & Plans is not available yet.");
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [open]);

  async function addPlan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !when.trim() || saving) return;
    setSaving(true);
    setStatus("Saving this shared plan…");
    try {
      const response = await fetch("/svobodex/api/family/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), when: when.trim() }),
      });
      const payload = await response.json() as { plan?: Plan; error?: string };
      if (!response.ok || !payload.plan) throw new Error(payload.error ?? "That plan could not be saved.");
      setPlans((current) => [payload.plan!, ...current]);
      setTitle(""); setWhen("");
      setStatus("Saved to the local family plan field.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That plan could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleConfirmed(plan: Plan) {
    if (saving) return;
    setSaving(true);
    setStatus(plan.confirmed ? "Returning this plan to draft…" : "Confirming this shared plan…");
    try {
      const response = await fetch("/svobodex/api/family/plans", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: plan.id, confirmed: !plan.confirmed }),
      });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "That plan could not be updated.");
      setPlans((current) => current.map((item) => item.id === plan.id ? { ...item, confirmed: !item.confirmed } : item));
      setStatus("The shared plan field is updated.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "That plan could not be updated.");
    } finally {
      setSaving(false);
    }
  }

  if (!open) return null;
  return (
    <aside className="family-board family-plans" aria-label="Calendar and Plans">
      <header><div><small>02 / 12 · SHARED FAMILY FIELD</small><h2>Calendar & Plans</h2></div><button type="button" onClick={onClose} aria-label="Close Calendar and Plans">×</button></header>
      <p className="family-board__boundary">Plans save for approved family members. Calendar connections remain off; this is a shared planning board, not an outside calendar.</p>
      <form className="family-board__composer" onSubmit={addPlan}>
        <label><span className="sr-only">Plan title</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={100} placeholder="Plan title" /></label>
        <label><span className="sr-only">When</span><input value={when} onChange={(event) => setWhen(event.target.value)} maxLength={100} placeholder="When or where" /></label>
        <button type="submit" disabled={!title.trim() || !when.trim() || saving}>{saving ? "Saving…" : "Add plan"}</button>
      </form>
      <p className="family-board__status" role="status">{status}</p>
      <div className="family-board__posts">{!loading && !plans.length ? <p className="family-board__empty">No saved plans yet. Add a calm first plan when you are ready.</p> : null}{plans.map((plan) => <article key={plan.id} className={plan.confirmed ? "is-pinned" : ""}><div><span>{plan.confirmed ? "CONFIRMED" : plan.author}</span><button type="button" disabled={saving} onClick={() => toggleConfirmed(plan)}>{plan.confirmed ? "Unconfirm" : "Confirm"}</button></div><p><strong>{plan.title}</strong><br />{plan.when}</p></article>)}</div>
    </aside>
  );
}
