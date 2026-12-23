import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FREE_DELIVERY_FROM, delivery, money } from "@/lib/plates";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delivery Policy",
  description: "Tracked UK delivery in 2–5 working days (free on orders of £39.99 or more) or paid next day delivery. Same day dispatch before 2pm. We also post to Europe.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Delivery Policy" />
      <div className="prose-plate mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h2>Delivery options</h2>
        <ul>
          {delivery.map((d) => (
            <li key={d.id}>
              <strong>{d.name}</strong> ({money(d.price)}
              {d.id === "standard" && `, or FREE on orders of ${money(FREE_DELIVERY_FROM)} or more`}): {d.note}
            </li>
          ))}
        </ul>
        <h2>Dispatch times</h2>
        <p>
          Orders placed before {site.dispatchCutoff} Monday to Friday are made and dispatched the
          same working day, as long as we have received and checked your documents. Orders placed
          after {site.dispatchCutoff}, at weekends or on bank holidays are dispatched the next
          working day.
        </p>
        <h2>Collect in Romford</h2>
        <p>
          You can pick your order up in Romford for £2. Choose &quot;Collect from Romford&quot; at checkout, then wait for our message with the address and saying it&apos;s ready before you come.
        </p>
        <h2>Where we deliver</h2>
        <p>
          We deliver across the UK. Northern Ireland, the Scottish Highlands and islands, the Isle of
          Man and the Channel Islands cost £5 more (couriers charge more to reach them) and may take an
          extra 1–2 working days. We also post to Europe with tracking: £17.99 to France, Belgium, the Netherlands, Germany, Spain, Italy and Portugal. For other countries the price comes from the courier for your address and is shown at checkout. Orders outside the UK may need customs
          paperwork, which we complete for you.
        </p>
        <h2>Tracking</h2>
        <p>Every order is sent tracked. We&apos;ll email you the tracking details once your plates are on their way.</p>
        <h2>Problems with delivery</h2>
        <p>
          If your plates haven&apos;t arrived within 5 working days of dispatch (or the next working day after dispatch for Next Day Delivery) or arrive damaged, contact us
          on WhatsApp or at {site.email} and we&apos;ll sort it out.
        </p>
      </div>
    </>
  );
}
