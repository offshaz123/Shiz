"use client";

import { useState } from "react";

export function ForgotPasswordForm() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  if (msg) return <p className="rounded-xl bg-[#f1faf3] p-4 text-sm font-semibold text-[#1f5f33]">{msg}</p>;
  return (
    <form
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const email = new FormData(e.currentTarget).get("email");
        const res = await fetch("/api/auth/forgot", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
        const data = await res.json().catch(() => ({}));
        setBusy(false);
        setMsg(data.message ?? data.error ?? "Please try again.");
      }}
    >
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Your account email</span>
        <input className="field" name="email" type="email" autoComplete="email" required />
      </label>
      <button className="btn btn-gold" disabled={busy}>{busy ? "Sending…" : "Email me a reset link"}</button>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        if (f.get("password") !== f.get("again")) return setError("The two passwords don't match.");
        setBusy(true);
        setError("");
        const res = await fetch("/api/auth/reset", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, password: f.get("password") }),
        });
        const data = await res.json().catch(() => ({}));
        setBusy(false);
        if (data.redirect) window.location.href = data.redirect;
        else setError(data.error ?? "Please try again.");
      }}
    >
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">New password</span>
        <input className="field" name="password" type="password" autoComplete="new-password" minLength={8} required />
        <span className="mt-1 block text-xs text-muted">At least 8 characters</span>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Type it again</span>
        <input className="field" name="again" type="password" autoComplete="new-password" minLength={8} required />
      </label>
      {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
      <button className="btn btn-gold" disabled={busy}>{busy ? "Saving…" : "Save my new password"}</button>
    </form>
  );
}
