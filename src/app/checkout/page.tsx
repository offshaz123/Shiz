"use client";

import { currentSeason } from "@/lib/seasonal";
import { FreePlateOffer } from "@/components/FreePlateOffer";
import Link from "next/link";
import { site } from "@/lib/site";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { orderSource, trackBeginCheckout, trackPay } from "@/lib/track";
import { AddressFields } from "@/components/AddressFields";
import { type DeliveryId, FREE_DELIVERY_FROM, KEEPSAKE_PRICE, bonusShowPlate, comebackDeliveryPrice, delivery, deliveryPrice as basePrice, describe, money, unitPrice } from "@/lib/plates";
import { type Comeback, clearComeback, readComeback } from "@/lib/comeback";
import { OpenOrderNote, rememberOpenOrder } from "@/components/OpenOrderNote";
import { REMOTE_SURCHARGE, WEST_PRICE, countries, flatInternational, isRemoteUk } from "@/lib/shipping";
import { KlarnaNote } from "@/components/Klarna";
import { suggestEmail } from "@/lib/email-typo";

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-white p-5 sm:p-7">
      <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
        <span className="gold-bg flex h-9 w-9 items-center justify-center rounded-full text-lg">{n}</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

// The email box, with a "Did you mean …@gmail.com?" fix for common typos.
function EmailField() {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">Email</span>
      <input
        ref={input}
        className="field"
        name="email"
        type="email"
        autoComplete="email"
        required
        onBlur={(e) => setSuggestion(suggestEmail(e.target.value))}
        onChange={() => setSuggestion(null)}
      />
      <span className="mt-1 block text-xs text-muted">If you don&apos;t finish, we&apos;ll email your basket back to you. Every email has a link to stop them.</span>
      {suggestion && (
        <span className="mt-1.5 block text-sm">
          Did you mean <strong>{suggestion}</strong>?{" "}
          <button
            type="button"
            className="font-semibold text-gold underline"
            onClick={() => {
              if (input.current) input.current.value = suggestion;
              setSuggestion(null);
            }}
          >
            Yes, fix it
          </button>
        </span>
      )}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required = true,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-semibold">
        {label}
        {!required && <span className="font-normal text-muted"> (optional)</span>}
      </span>
      <input className="field" name={name} type={type} autoComplete={autoComplete} required={required} />
    </label>
  );
}

type Account = { name: string; email: string; phone: string; address1: string; address2: string; town: string; postcode: string };

export default function CheckoutPage() {
  const router = useRouter();
  const { items, ready, subtotal } = useCart();
  const [deliveryId, setDeliveryId] = useState<DeliveryId>("standard");
  // Where it's going: the UK (fixed prices, a little extra for remote areas)
  // or Europe (Packlink's price for the address, asked for as they type).
  const [country, setCountry] = useState("GB");
  const [postcode, setPostcode] = useState("");
  const [quote, setQuote] = useState<{ state: "idle" | "loading" | "ok" | "error"; price?: number; name?: string; error?: string }>({ state: "idle" });
  const abroad = country !== "GB";
  useEffect(() => {
    if (!abroad) return;
    // Western Europe: one fixed price, shown straight away.
    const flat = flatInternational(country);
    if (flat) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- a fixed price, no courier lookup needed
      setQuote({ state: "ok", price: flat, name: `International Tracked (${countries.find((c) => c.code === country)?.name ?? "Europe"})` });
      return;
    }
    const pc = postcode.trim();
    if (pc.length < 3) {
      setQuote({ state: "idle" });
      return;
    }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setQuote({ state: "loading" });
      try {
        const res = await fetch("/api/delivery-quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ country, postcode: pc, items }),
          signal: ctrl.signal,
        });
        const data = await res.json().catch(() => ({}));
        setQuote(res.ok ? { state: "ok", price: data.price, name: data.name } : { state: "error", error: data.error ?? "We couldn't price delivery to that address." });
      } catch {
        if (!ctrl.signal.aborted) setQuote({ state: "error", error: "We couldn't price delivery right now." });
      }
    }, 700);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [abroad, country, postcode, items]);
  // Documents are uploaded after paying unless the customer chooses to add them now.
  const [later, setLater] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const leadSent = useRef("");
  const [savedAddress, setSavedAddress] = useState<{ address1: string; address2: string; town: string; postcode: string }>();
  // undefined = still checking, null = not logged in.
  const [account, setAccount] = useState<Account | null | undefined>(undefined);
  // Discount code: what's typed, and the code once it's been accepted.
  const [typedCode, setCodeInput] = useState("");
  const codeInput = typedCode;
  // The reminder email's offer (free tracked delivery + free show plate), if still open.
  const [comeback, setComeback] = useState<Comeback | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the saved offer after hydration
    setComeback(readComeback());
  }, []);
  const priceFor = (id: DeliveryId, sub: number) => (comeback ? comebackDeliveryPrice(id, sub) : basePrice(id, sub));
  const [applied, setApplied] = useState<{ code: string; label: string; discount: number } | null>(null);
  const [codeError, setCodeError] = useState("");
  // Arriving from the basket with ?code=…: the code is applied for them, once.
  const autoCode = useRef(false);
  useEffect(() => {
    if (autoCode.current || !items.length) return;
    autoCode.current = true;
    const code = new URLSearchParams(window.location.search).get("code");
    if (code) applyCode(code.slice(0, 40));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the basket has loaded
  }, [items.length]);

  const [checkingCode, setCheckingCode] = useState(false);

  // Logged-in customers get their saved details filled in; everyone else
  // checks out as a guest straight away (logging in is optional).
  useEffect(() => {
    fetch("/api/account")
      .then((r) => r.json())
      .then(({ user }) => setAccount(user ?? null))
      .catch(() => setAccount(null));
  }, []);

  // Count the start of checkout once, when the basket has loaded.
  const counted = useRef(false);
  useEffect(() => {
    if (!ready || items.length === 0 || counted.current) return;
    counted.current = true;
    trackBeginCheckout(items, subtotal);
  }, [ready, items, subtotal]);

  // Fill in saved details once the form is on screen.
  useEffect(() => {
    const form = formRef.current;
    if (!account || !form) return;
    for (const key of ["name", "email", "phone"] as const) {
      const input = form.elements.namedItem(key) as HTMLInputElement | null;
      if (input && !input.value && account[key]) input.value = account[key];
    }
    setSavedAddress({ address1: account.address1, address2: account.address2, town: account.town, postcode: account.postcode });
  }, [account]);

  if (!ready) return <div className="min-h-[50vh]" />;
  if (items.length === 0)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-bold uppercase">Your basket is empty</h1>
        <Link href="/design" className="btn btn-gold mt-8">
          Design Your Plate
        </Link>
      </div>
    );

  if (account === undefined) return <div className="min-h-[50vh]" />;

  const discount = applied?.discount ?? 0;
  // Free delivery is judged on the plates after any discount (as the server does).
  const remote = !abroad && deliveryId !== "collect" && isRemoteUk(postcode);
  const surcharge = remote ? REMOTE_SURCHARGE : 0;
  const deliveryPrice = abroad ? (quote.price ?? 0) : priceFor(deliveryId, subtotal - discount) + surcharge;
  const total = subtotal - discount + deliveryPrice;
  // What this order saves, shown under the total: the free show plate (at the
  // price one sells for), the discount code and free tracked delivery.
  const savedPlate = items.filter((i) => i.freePlate).length * KEEPSAKE_PRICE;
  const savedDelivery = !abroad && deliveryId === "standard" && deliveryPrice === 0 ? delivery[0].price : 0;
  const saving = savedPlate + discount + savedDelivery;
  const canPay = !abroad || quote.state === "ok";

  async function applyCode(tapped?: string) {
    const codeInput = tapped ?? typedCode;
    if (!codeInput.trim()) return;
    setCheckingCode(true);
    setCodeError("");
    const email = (formRef.current?.elements.namedItem("email") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/discount", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeInput, email, items }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "That code isn't valid.");
      setApplied({ code: data.code, label: data.label, discount: data.discount });
      setCodeInput("");
    } catch (err) {
      setApplied(null);
      setCodeError(err instanceof Error ? err.message : "That code isn't valid.");
    } finally {
      setCheckingCode(false);
    }
  }
  // Only road-legal plates need documents; show plates don't.
  const needsDocs = items.some((i) => i.type !== "show");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError("");
    const form = new FormData(e.currentTarget);
    form.set("items", JSON.stringify(items));
    form.set("delivery", deliveryId);
    form.set("country", country);
    form.set("discount", applied?.code ?? "");
    form.set("src", orderSource() ?? "");
    trackPay(items);
    if (comeback) form.set("comeback", comeback.t);
    try {
      const res = await fetch("/api/order", { method: "POST", body: form });
      const data = await res.json();
      if (data.comeback === "ended") {
        // The offer ran out or was used: carry on at the normal price.
        clearComeback();
        setComeback(null);
      }
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      if (data.paymentUrl) {
        if (data.resumeUrl) rememberOpenOrder(data.ref, data.resumeUrl);
        window.location.href = data.paymentUrl;
        return;
      }
      router.push(`/order-confirmed?ref=${encodeURIComponent(data.ref)}${needsDocs && later ? "&docs=later" : ""}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSending(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <OpenOrderNote />
      <h1 className="font-display text-4xl font-bold uppercase">Checkout</h1>
      <p className="mt-2 text-sm text-muted">
        {account ? (
          <>
            Checking out as <strong className="text-ink">{account.name}</strong> ({account.email})
          </>
        ) : (
          <>
            No account needed. Have one?{" "}
            <Link href="/login?next=/checkout" className="font-semibold text-gold underline">
              Log in
            </Link>
          </>
        )}
      </p>
      <FreePlateOffer />
      {needsDocs && (
        <p className="mt-4 rounded-xl border border-[#cfe6d4] bg-[#f1faf3] px-4 py-3 text-sm">
          ✅ <strong>Pay now, send your V5C later.</strong> It takes a minute after you&apos;ve paid, and we make your plates as soon as we have it.
        </p>
      )}
      <form
        data-clarity-mask="true"
        ref={formRef}
        onSubmit={onSubmit}
        onBlur={(e) => {
          // Once the email is typed, note it with the basket so that if they
          // leave without paying they get one reminder (lib/checkout-leads).
          const t = e.target as unknown as HTMLInputElement;
          if (t.name !== "email" && t.name !== "phone") return;
          const val = (n: string) => (formRef.current?.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? "";
          const email = val("email");
          const sig = `${email}|${val("phone")}`;
          if (!/^\S+@\S+\.\S+$/.test(email) || leadSent.current === sig) return;
          leadSent.current = sig;
          fetch("/api/checkout-lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, name: val("name"), phone: val("phone"), items }),
            keepalive: true,
          }).catch(() => {});
        }} className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="space-y-6">
          <Section n={1} title="Your details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" autoComplete="name" className="sm:col-span-2" />
              <EmailField />
              <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" />
            </div>
          </Section>

          <Section n={2} title="Delivery address">
            <label className="mb-4 block">
              <span className="mb-1.5 block text-sm font-semibold">Country</span>
              <select className="field" name="country-select" value={country} onChange={(e) => setCountry(e.target.value)} autoComplete="country">
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            {abroad && (
              <p className="mb-4 rounded-xl bg-[#f5f8ff] p-3 text-sm">
                🌍 We post to Europe with tracking. France, Belgium, the Netherlands, Germany, Spain, Italy and Portugal are {money(WEST_PRICE)}. For other countries the price comes from the courier, shown below once you add your postcode. Use your phone number with its country code (e.g. +32…).
              </p>
            )}
            <AddressFields initial={savedAddress} country={country} onPostcode={setPostcode} />
            <fieldset className="mt-6">
              <legend className="mb-2 text-sm font-semibold">Delivery option</legend>
              {abroad ? (
                <div className="option" aria-pressed="true">
                  <span className="flex justify-between font-semibold">
                    {quote.name ?? "International Tracked"}
                    <span>{quote.state === "ok" && quote.price ? money(quote.price) : quote.state === "loading" ? "Checking…" : "-"}</span>
                  </span>
                  <span className="block text-sm text-muted">
                    {quote.state === "error" ? quote.error : quote.state === "idle" ? "Add your postcode to see the price." : "Tracked, usually 3–7 working days."}
                  </span>
                </div>
              ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {delivery.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className="option"
                    aria-pressed={deliveryId === d.id}
                    onClick={() => setDeliveryId(d.id)}
                  >
                    <span className="flex justify-between font-semibold">
                      {d.name}
                      <span>{priceFor(d.id, subtotal - discount) + (d.id === "collect" ? 0 : surcharge) ? money(priceFor(d.id, subtotal - discount) + (d.id === "collect" ? 0 : surcharge)) : "FREE"}</span>
                    </span>
                    <span className="block text-sm text-muted">{d.note}</span>
                  </button>
                ))}
              </div>
              )}
              {remote && (
                <p className="mt-2 text-sm font-semibold text-[#8a4a12]">
                  +{money(REMOTE_SURCHARGE)} for your area (Northern Ireland, Highlands &amp; islands): couriers charge more to reach it.
                </p>
              )}
              {!abroad && deliveryId === "collect" && (
                <p className="mt-2 rounded-xl bg-[#f5f8ff] p-3 text-sm">
                  📍 Collect in Romford, {site.hours}. Please wait for our message with the address and saying it&apos;s ready before you come.
                  We still need your address above for our records.
                </p>
              )}
              {!abroad && <p className="mt-2 text-sm text-muted">
                {subtotal - discount >= FREE_DELIVERY_FROM
                  ? "Your order qualifies for FREE tracked delivery."
                  : `Free tracked delivery on orders of ${money(FREE_DELIVERY_FROM)} or more (after any discount). Spend ${money(FREE_DELIVERY_FROM - (subtotal - discount))} more to qualify.`}
              </p>}
            </fieldset>
          </Section>

          <Section n={3} title="Confirm your order">
            <label className="mb-5 block">
              <span className="mb-1.5 block text-sm font-semibold">
                Notes for us <span className="font-normal text-muted">(optional)</span>
              </span>
              <textarea name="note" maxLength={600} rows={3} className="field min-h-24 w-full py-3" placeholder="Anything you want us to know, or anything extra you'd like. For example: it's a gift, or please call before sending." />
              <span className="mt-1 block text-xs text-muted">We read every note before we make your plates. Road-legal plates must keep the legal font and spacing.</span>
            </label>
            {needsDocs ? (
            <>
            <div className="rounded-2xl border border-[#cfe6d4] bg-[#f1faf3] p-4">
              <p className="font-semibold">📄 Documents: after you pay</p>
              <p className="mt-1 text-sm text-muted">
                Road-legal plates need a photo of your V5C logbook (or new keeper slip) and your ID. You&apos;ll upload them
                on the next page after paying. It takes a minute from your phone, and we make your plates as soon as we
                have them.
              </p>
              {later ? (
                <button type="button" className="mt-2 text-sm font-semibold text-gold underline" onClick={() => setLater(false)}>
                  Got them to hand? Upload now instead
                </button>
              ) : (
                <button type="button" className="mt-2 text-sm font-semibold text-gold underline" onClick={() => setLater(true)}>
                  Upload them after paying instead
                </button>
              )}
            </div>
            {later && <input type="hidden" name="docsLater" value="1" />}
            {!later && (
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="block rounded-2xl border-2 border-dashed border-line bg-surface p-4">
                  <span className="block font-semibold">Proof you own the reg</span>
                  <span className="mb-3 block text-sm text-muted">V5C logbook, new keeper slip, V750 or V778</span>
                  <input name="entitlement" type="file" accept="image/*,application/pdf" required className="block w-full text-sm" />
                </label>
                <label className="block rounded-2xl border-2 border-dashed border-line bg-surface p-4">
                  <span className="block font-semibold">ID in your name</span>
                  <span className="mb-3 block text-sm text-muted">Driving licence, passport, or utility bill</span>
                  <input name="identity" type="file" accept="image/*,application/pdf" required className="block w-full text-sm" />
                </label>
              </div>
            )}
            </>
            ) : (
              <p className="rounded-xl border border-[#f1c9a5] bg-[#fff5ec] p-3 text-sm text-[#8a4a12]">
                Your basket only has show plates, so no documents are needed. Show plates are for
                display and off-road use only and are not road legal.
              </p>
            )}
            <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
              <input type="checkbox" name="entitled" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#8a6812]" />
              <span>
                {needsDocs
                  ? "I confirm I am entitled to display these registration numbers"
                  : "I understand show plates are not road legal and won't use them on the road"}
                . I&apos;ve checked my plate details are correct and understand personalised plates can&apos;t be refunded if
                entered wrong. I agree to the{" "}
                <Link href="/terms-conditions" className="underline" target="_blank">
                  terms &amp; conditions
                </Link>
                .
              </span>
            </label>
          </Section>
        </div>

        {/* Summary */}
        <aside className="rounded-3xl border border-line bg-surface p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl font-bold">Order summary</h2>
          <ul className="mt-4 divide-y divide-line">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3 py-3">
                <span>
                  <span className="block font-semibold">
                    <span className="whitespace-pre">{i.reg}</span> {i.qty > 1 && `× ${i.qty}`}
                  </span>
                  <span className="block text-xs text-muted">{describe(i)}</span>
                  {i.type === "show" && (
                    <span className="mt-1 inline-block rounded-full bg-[#fdecec] px-2 py-0.5 text-[11px] font-bold text-[#b42318]">⚠ Show plate: not for road use</span>
                  )}
                </span>
                <span className="font-semibold">{i.freePlate ? <span className="text-[#1f7a3d]">FREE</span> : money(unitPrice(i) * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-line pt-3">
            {applied ? (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#e7f6ec] px-3 py-2 text-sm text-[#1f7a3d]">
                <span>
                  ✓ <strong>{applied.code}</strong> applied · {applied.label}
                </span>
                <button type="button" className="py-1 font-semibold underline" onClick={() => setApplied(null)}>
                  Remove
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  className="mb-3 flex w-full items-center justify-between gap-2 rounded-xl border-2 border-dashed border-[#1f7a3d] bg-[#f1faf3] p-3 text-left text-sm font-semibold text-[#1f5f33]"
                  onClick={() => applyCode(currentSeason().code)}
                  disabled={checkingCode}
                >
                  <span>💷 Tap to take {currentSeason().percent}% off with {currentSeason().code}</span>
                  <span className="shrink-0 rounded-full bg-[#1f7a3d] px-3 py-1 text-white">{checkingCode ? "…" : "Apply"}</span>
                </button>
                <label htmlFor="discount-code" className="text-sm font-semibold">
                  Discount code
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    id="discount-code"
                    className="field uppercase"
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value.toUpperCase());
                      setCodeError("");
                    }}
                    onKeyDown={(e) => {
                      // Enter applies the code instead of placing the order.
                      if (e.key === "Enter") {
                        e.preventDefault();
                        applyCode();
                      }
                    }}
                    placeholder={`e.g. ${currentSeason().code}`}
                    autoComplete="off"
                    maxLength={40}
                    aria-invalid={!!codeError}
                    aria-describedby={codeError ? "code-error" : undefined}
                  />
                  <button type="button" className="btn btn-white shrink-0 px-5" onClick={() => applyCode()} disabled={checkingCode || !codeInput.trim()}>
                    {checkingCode ? "…" : "Apply"}
                  </button>
                </div>
                {codeError && (
                  <p id="code-error" className="mt-1 text-sm font-medium text-red-700">
                    {codeError}
                  </p>
                )}
              </>
            )}
          </div>
          {comeback && (
            <p className="mt-3 rounded-xl bg-[#f1faf3] p-3 text-sm font-semibold text-[#1f5f33]">
              🎁 Welcome back offer: FREE tracked delivery
              {bonusShowPlate(items) ? ` + a FREE show plate of ${bonusShowPlate(items)?.reg}, added to your order when you pay` : ""}. Use{" "}
              {comeback.emailHint || "the email we sent it to"}.
            </p>
          )}
          <dl className="mt-3 space-y-1 border-t border-line pt-3">
            {applied && (
              <div className="flex justify-between text-[#1f7a3d]">
                <dt>Discount ({applied.code})</dt>
                <dd>−{money(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted">Delivery</dt>
              <dd>{deliveryPrice ? money(deliveryPrice) : "FREE"}</dd>
            </div>
            <div className="flex justify-between pt-1">
              <dt className="font-display text-xl font-bold">Total</dt>
              <dd className="font-display text-2xl font-bold">{money(total)}</dd>
            </div>
          </dl>
          {saving > 0 && (
            <div className="mt-3 rounded-xl border border-[#cfe6d4] bg-[#f1faf3] p-3 text-sm text-[#1f5f33]">
              <p className="text-base font-bold">🎉 You&apos;re saving {money(saving)} today</p>
              <ul className="mt-1 space-y-0.5">
                {savedPlate > 0 && (
                  <li className="flex justify-between">
                    <span>FREE show plate</span>
                    <span>worth {money(savedPlate)}</span>
                  </li>
                )}
                {discount > 0 && (
                  <li className="flex justify-between">
                    <span>Discount code</span>
                    <span>{money(discount)}</span>
                  </li>
                )}
                {savedDelivery > 0 && (
                  <li className="flex justify-between">
                    <span>FREE tracked delivery</span>
                    <span>worth {money(savedDelivery)}</span>
                  </li>
                )}
              </ul>
            </div>
          )}
          {error && (
            <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          <KlarnaNote amount={total} className="mt-4" />
          <button type="submit" className="btn btn-gold mt-5 w-full" disabled={sending || !canPay}>
            {sending ? "Placing order…" : `Pay ${money(total)}`}
          </button>
          <p className="mt-3 text-center text-xs text-muted">Secure checkout. Choose card, Apple Pay, Google Pay or Klarna on the next page.{needsDocs ? " Your documents are only used to verify your order." : ""}</p>
        </aside>
      </form>
    </div>
  );
}
