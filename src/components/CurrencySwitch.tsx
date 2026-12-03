"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import {
  CURRENCIES,
  currencyForCountry,
  inCurrency,
  RATE_SET_ON,
  USD_PER_GBP,
  type Currency,
} from "@/lib/currency";

/**
 * The pound/dollar switch, and the prices that follow it.
 *
 * Shaz works for businesses in Britain and America, and an American
 * reading "From £499" has to go and look it up before they know
 * whether to carry on reading. That is a sentence of friction in the
 * one place a visitor is deciding whether we are affordable.
 *
 * What this is not: a second price list. Everything is sold, invoiced
 * and contracted in pounds. The dollar figure is the same price shown
 * in a currency the reader can judge, the rate is printed underneath,
 * and the page says billing is in pounds. Inventing dollar prices was
 * the alternative and it was not acceptable — a made-up figure is one
 * we would have to honour when somebody rang up quoting it.
 *
 * The guess comes from the country header and the choice is
 * remembered, in that order, because a guess that cannot be overridden
 * is worse than no guess: a British visitor behind an American VPN
 * should be one tap from the prices they actually pay.
 */

const CurrencyContext = createContext<{
  currency: Currency;
  setCurrency: (c: Currency) => void;
}>({ currency: "GBP", setCurrency: () => {} });

const REMEMBERED = "smg-currency";

/**
 * The remembered choice, as something React can subscribe to.
 *
 * useSyncExternalStore rather than an effect that calls setState,
 * because that is what this is: a value that lives outside React
 * (localStorage) and reads differently on the server than on the
 * client. Done with an effect it works, but it is the pattern React
 * now warns about, and the warning is fair — the page renders once in
 * pounds and then corrects itself, which is a visible flicker on a
 * price.
 */
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changing it should change it here too.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function remembered(): Currency | null {
  try {
    const saved = window.localStorage.getItem(REMEMBERED);
    return saved === "GBP" || saved === "USD" ? saved : null;
  } catch {
    // Private browsing, or storage switched off. Only the remembering
    // is lost; the guess below still works.
    return null;
  }
}

export function CurrencyProvider({
  country,
  children,
}: {
  /** What the CDN thinks, from the server. A guess, nothing more. */
  country?: string | null;
  children: React.ReactNode;
}) {
  const guess = currencyForCountry(country);

  const currency = useSyncExternalStore(
    subscribe,
    // On the client: what they chose last time, or the guess.
    useCallback(() => remembered() ?? guess, [guess]),
    // On the server: the guess, so the markup the visitor is sent
    // already has the right prices in it and nothing flickers.
    useCallback(() => guess, [guess]),
  );

  const setCurrency = useCallback((next: Currency) => {
    try {
      window.localStorage.setItem(REMEMBERED, next);
    } catch {
      // Not being able to remember it is not a reason to refuse the change.
    }
    for (const listener of listeners) listener();
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

/** Any text with pound amounts in it, shown in the chosen currency. */
export function Price({ children }: { children: string }) {
  const { currency } = useCurrency();
  return <>{inCurrency(children, currency)}</>;
}

export function CurrencySwitch({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className={`inline-flex flex-col items-center gap-1.5 ${className}`}>
      <div
        role="group"
        aria-label="Show prices in pounds or dollars"
        className="inline-flex rounded-full border border-border bg-surface p-1"
      >
        {(["GBP", "USD"] as const).map((code) => {
          const here = currency === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              aria-pressed={here}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                here
                  ? "brand-gradient-bg text-white"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {CURRENCIES[code].symbol} {CURRENCIES[code].name}
            </button>
          );
        })}
      </div>

      {/* Said plainly, every time dollars are on screen. A converted
          price that does not say it is converted is a quote, and this
          is not one. */}
      {currency === "USD" && (
        <p className="max-w-xs text-center text-[11px] leading-relaxed text-muted">
          A guide, converted at about ${USD_PER_GBP.toFixed(2)} to the pound ({RATE_SET_ON}).
          We bill in pounds, so your bank&rsquo;s rate on the day is what you pay.
        </p>
      )}
    </div>
  );
}
