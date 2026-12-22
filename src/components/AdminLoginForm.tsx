"use client";

import { useState } from "react";

type Step = { kind: "password" } | { kind: "code"; pending: string } | { kind: "setup"; pending: string; qr: string; secret: string };

export function AdminLoginForm() {
  const [step, setStep] = useState<Step>({ kind: "password" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [remember, setRemember] = useState(true);

  async function send(body: object) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (data.redirect) {
        window.location.href = data.redirect;
        return;
      }
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        if (data.restart) setStep({ kind: "password" });
        return;
      }
      if (data.step === "code") setStep({ kind: "code", pending: data.pending });
      if (data.step === "setup") setStep({ kind: "setup", pending: data.pending, qr: data.qr, secret: data.secret });
    } catch {
      setError("Couldn't reach the website. Check your connection.");
    } finally {
      setBusy(false);
    }
  }

  if (step.kind === "password")
    return (
      <form
        key="password"
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          send({ email: f.get("email"), password: f.get("password") });
        }}
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Email</span>
          <input className="field" name="email" type="email" autoComplete="username" required />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Password</span>
          <input className="field" name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
        <button className="btn btn-gold" disabled={busy}>{busy ? "Checking…" : "Next"}</button>
      </form>
    );

  return (
    <form
      key={step.pending}
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        send({ step: "code", pending: step.pending, code: f.get("code"), remember });
      }}
    >
      {step.kind === "setup" && (
        <div className="rounded-xl bg-[#f5f8ff] p-4 text-sm">
          <p className="font-bold">One-time set-up (about a minute)</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>Install <strong>Google Authenticator</strong> or <strong>Microsoft Authenticator</strong> on your phone.</li>
            <li>In the app, tap <strong>+</strong> and scan this code:</li>
          </ol>
          {/* eslint-disable-next-line @next/next/no-img-element -- a generated QR code */}
          <img src={step.qr} alt="QR code for your authenticator app" width={200} height={200} className="mx-auto my-3 rounded-lg bg-white p-2" />
          <p className="text-xs text-muted">
            Can&apos;t scan? Enter this key in the app instead: <span className="font-mono font-semibold break-all">{step.secret}</span>
          </p>
          <p className="mt-2">3. Type the 6-digit code the app shows below.</p>
        </div>
      )}
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">6-digit code from your authenticator app</span>
        <input className="field text-center font-mono text-2xl tracking-[0.4em]" name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} required autoFocus />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
        Trust this browser for 30 days (no code needed here until then)
      </label>
      {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
      <button className="btn btn-gold" disabled={busy}>{busy ? "Checking…" : "Log in"}</button>
    </form>
  );
}
