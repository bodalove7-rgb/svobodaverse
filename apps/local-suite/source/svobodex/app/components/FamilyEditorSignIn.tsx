"use client";

import { FormEvent, useState } from "react";

export function FamilyEditorSignIn() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Sign in only if Boda has approved your family email.");
  const [sending, setSending] = useState(false);

  async function requestSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || sending) return;
    setSending(true);
    setStatus("Requesting a secure sign-in link...");
    try {
      const response = await fetch("/svobodex/api/family/request-sign-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const payload = await response.json() as { message?: string; error?: string };
      if (!response.ok) throw new Error(payload.error ?? "The secure sign-in link could not be requested.");
      setStatus(payload.message ?? "Check your email for a secure sign-in link.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "The secure sign-in link could not be requested.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="family-board__composer" onSubmit={requestSignIn}>
      <label><span className="sr-only">Approved family email</span><input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" placeholder="Approved family email" required /></label>
      <button type="submit" disabled={!email.trim() || sending}>{sending ? "Sending..." : "Email secure sign-in link"}</button>
      <p className="family-board__status" role="status">{status}</p>
    </form>
  );
}
