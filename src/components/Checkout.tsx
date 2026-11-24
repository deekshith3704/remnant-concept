"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { setQty, useBag } from "@/lib/bag";
import BagThumb from "@/components/BagThumb";
import { site } from "@/data/site";

/* Delivery options — placeholder prices until the real shipping rates are set */
const SHIPPING = [
  { id: "standard", label: "Standard", detail: "5–8 working days", price: 6, freeOver: 100 },
  { id: "express", label: "Express", detail: "2–3 working days", price: 14 },
] as const;

const COUNTRIES = [
  "United States", "Canada", "United Kingdom", "Ireland", "Australia", "New Zealand", "India",
  "Singapore", "United Arab Emirates", "Germany", "France", "Netherlands", "Spain", "Italy",
  "Sweden", "Denmark", "Japan",
];

type Fields = {
  email: string;
  name: string;
  address1: string;
  address2: string;
  city: string;
  postcode: string;
  country: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { email: "", name: "", address1: "", address2: "", city: "", postcode: "", country: "United States" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter an email we can send your receipt to.";
  if (f.name.trim().length < 2) e.name = "Enter the name for the delivery.";
  if (f.address1.trim().length < 4) e.address1 = "Enter the street address.";
  if (f.city.trim().length < 2) e.city = "Enter the town or city.";
  if (f.postcode.trim().length < 3) e.postcode = "Enter the postcode or ZIP.";
  return e;
}

/** Form section, numbered like a film reel */
function Step({ no, title, children }: { no: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-paper/10 pt-8">
      <legend className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.26em] text-paper/70">
        <span className="font-display text-2xl tracking-normal text-ember">{no}</span>
        {title}
      </legend>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Field({
  id,
  label,
  error,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="block font-mono text-[0.66rem] uppercase tracking-[0.22em] text-paper/55">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 font-mono text-[0.7rem] text-ember-soft">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "mt-2 block h-12 w-full border-b border-paper/25 bg-transparent font-mono text-[0.95rem] text-paper outline-none transition-colors placeholder:text-paper/25 focus:border-ember aria-[invalid=true]:border-ember-soft";

export default function Checkout() {
  const { items, count, subtotal } = useBag();
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [ship, setShip] = useState<(typeof SHIPPING)[number]["id"]>("standard");
  const [ready, setReady] = useState(false);

  const method = SHIPPING.find((s) => s.id === ship)!;
  const shipping = "freeOver" in method && subtotal >= method.freeOver ? 0 : method.price;
  const total = subtotal + shipping;

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    setReady(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(f);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`co-${first}`)?.focus();
      setReady(false);
      return;
    }
    // TODO: create the order and hand off to the payment provider (e.g. Stripe Checkout) here.
    setReady(true);
  };

  const input = (k: keyof Fields, props: Record<string, string> = {}) => (
    <input
      id={`co-${k}`}
      value={f[k]}
      onChange={set(k)}
      aria-invalid={!!errors[k]}
      aria-describedby={errors[k] ? `co-${k}-error` : undefined}
      className={inputCls}
      {...props}
    />
  );

  if (count === 0) {
    return (
      <section className="flex min-h-[70vh] flex-col items-start justify-center px-5 md:px-10 lg:px-16">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/60">Checkout</p>
        <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.9] text-paper">
          Your bag is <span className="font-serif normal-case italic text-ember-soft">empty.</span>
        </h1>
        <Link
          href="/shop"
          className="mt-8 inline-flex h-12 items-center bg-paper px-6 font-mono text-[0.75rem] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ember"
        >
          Choose a memory →
        </Link>
      </section>
    );
  }

  return (
    <div className="grid gap-12 px-5 pb-24 pt-10 md:px-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:px-16 lg:pt-16">
      {/* ── The form ── */}
      <form onSubmit={onSubmit} noValidate className="order-2 space-y-10 lg:order-1">
        <h1 className="font-display text-[clamp(2.6rem,5vw,4.5rem)] uppercase leading-[0.9] text-paper">
          Almost <span className="font-serif normal-case italic text-ember-soft">yours.</span>
        </h1>

        <Step no="01" title="Contact">
          <Field id="co-email" label="Email" error={errors.email} wide>
            {input("email", { type: "email", autoComplete: "email", placeholder: "you@example.com" })}
          </Field>
        </Step>

        <Step no="02" title="Delivery address">
          <Field id="co-name" label="Full name" error={errors.name} wide>
            {input("name", { autoComplete: "name" })}
          </Field>
          <Field id="co-address1" label="Street address" error={errors.address1} wide>
            {input("address1", { autoComplete: "address-line1" })}
          </Field>
          <Field id="co-address2" label="Apartment, floor (optional)" wide>
            {input("address2", { autoComplete: "address-line2" })}
          </Field>
          <Field id="co-city" label="Town or city" error={errors.city}>
            {input("city", { autoComplete: "address-level2" })}
          </Field>
          <Field id="co-postcode" label="Postcode / ZIP" error={errors.postcode}>
            {input("postcode", { autoComplete: "postal-code" })}
          </Field>
          <Field id="co-country" label="Country" wide>
            <select
              id="co-country"
              value={f.country}
              onChange={set("country")}
              autoComplete="country-name"
              className={`${inputCls} cursor-pointer [&>option]:bg-ink`}
            >
              {COUNTRIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
        </Step>

        <Step no="03" title="Delivery">
          <div role="radiogroup" aria-label="Delivery speed" className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
            {SHIPPING.map((s) => {
              const free = "freeOver" in s && subtotal >= s.freeOver;
              const on = ship === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setShip(s.id)}
                  className={`relative flex items-center justify-between border px-5 py-4 text-left transition-colors ${
                    on ? "border-paper bg-paper/[0.06]" : "border-paper/15 hover:border-paper/40"
                  }`}
                >
                  {on && <span className="absolute inset-y-0 left-0 w-[4px] bg-ember" />}
                  <span>
                    <span className="block font-mono text-[0.8rem] font-bold uppercase tracking-[0.16em] text-paper">{s.label}</span>
                    <span className="block text-[0.85rem] text-paper/55">{s.detail}</span>
                  </span>
                  <span className="font-display text-xl text-paper">{free ? "Free" : `$${s.price}`}</span>
                </button>
              );
            })}
          </div>
          {"freeOver" in SHIPPING[0] && subtotal < SHIPPING[0].freeOver && (
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-paper/45 sm:col-span-2">
              Standard delivery is free over ${SHIPPING[0].freeOver}. You&rsquo;re ${SHIPPING[0].freeOver - subtotal} away.
            </p>
          )}
        </Step>

        <Step no="04" title="Payment">
          <div className="border border-dashed border-paper/25 p-5 sm:col-span-2">
            <p className="font-mono text-[0.78rem] font-bold uppercase tracking-[0.16em] text-paper">
              A portfolio concept
            </p>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-paper/60">
              REMNANT isn&rsquo;t a real store, so there&rsquo;s no card form here. On a live site, placing the
              order would open a secure payment page (Stripe or Shopify).
            </p>
          </div>
        </Step>

        {ready && (
          <p role="status" className="border-l-4 border-ember bg-paper/[0.06] px-5 py-4 text-[0.95rem] leading-relaxed text-paper">
            Everything checks out. This is where payment would open on a live store. REMNANT is a concept
            project by {site.designer}, so no order was placed and nothing was charged.
          </p>
        )}

        <button
          type="submit"
          className="group relative flex h-16 w-full items-center justify-between overflow-hidden bg-paper px-6 text-ink active:scale-[0.99]"
        >
          <span className="absolute inset-y-0 left-0 w-[5px] bg-ember transition-[width] duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:w-full" />
          <span className="relative pl-2 font-mono text-[0.85rem] font-bold uppercase tracking-[0.2em]">Place order</span>
          <span className="relative font-display text-2xl">${total}</span>
        </button>
      </form>

      {/* ── The order, like a receipt ── */}
      <aside aria-label="Your order" className="order-1 lg:order-2">
        <div className="bg-paper p-6 text-ink lg:sticky lg:top-8 md:p-8">
          <div className="flex items-baseline justify-between border-b border-dashed border-ink/25 pb-4 font-mono text-[0.66rem] uppercase tracking-[0.26em] text-ink/55">
            <span>Your order</span>
            <span>
              {count} {count === 1 ? "item" : "items"}
            </span>
          </div>

          <ul className="divide-y divide-dashed divide-ink/20">
            {items.map((l) => (
              <li key={l.id} className="flex items-center gap-4 py-4">
                <BagThumb line={l} className="h-16 w-14 bg-ink" />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-ink/50">No.{l.no}</p>
                  <p className="font-display text-lg uppercase leading-tight">{l.name}</p>
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink/55">
                    {l.size} · ×{l.qty}
                  </p>
                  {l.note && <p className="mt-1 truncate font-serif text-[0.92rem] italic text-ink/60">&ldquo;{l.note}&rdquo;</p>}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-display text-lg">${l.price * l.qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(l.id, 0)}
                    className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink/45 underline-offset-2 hover:text-ink hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 border-t border-dashed border-ink/25 pt-4 font-mono text-[0.78rem]">
            <div className="flex justify-between">
              <dt className="uppercase tracking-[0.18em] text-ink/60">Subtotal</dt>
              <dd>${subtotal}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="uppercase tracking-[0.18em] text-ink/60">Delivery · {method.label}</dt>
              <dd>{shipping === 0 ? "Free" : `$${shipping}`}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-ink/20 pt-3">
              <dt className="font-bold uppercase tracking-[0.18em]">Total</dt>
              <dd className="font-display text-3xl">${total}</dd>
            </div>
          </dl>
          <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink/40">
            Prices in USD · Taxes worked out at payment
          </p>
        </div>
      </aside>
    </div>
  );
}
