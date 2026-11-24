"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BAG_OPEN, removeLine, setQty, useBag } from "@/lib/bag";
import { lockScroll } from "@/components/SmoothScroll";
import BagThumb from "@/components/BagThumb";

/** The bag: slides in from the right, like a drawer pulled open. */
export default function BagDrawer() {
  const { items, count, subtotal } = useBag();
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const onOpen = () => {
      opener.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener(BAG_OPEN, onOpen);
    return () => window.removeEventListener(BAG_OPEN, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  return (
    <div className={`fixed inset-0 z-[65] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* the dimmed page behind */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close bag"
        onClick={() => setOpen(false)}
        className={`absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-[2px] transition-opacity duration-500 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        inert={!open}
        className={`absolute inset-y-0 right-0 flex w-full max-w-[28rem] flex-col bg-ink-2 shadow-[-30px_0_60px_rgba(0,0,0,0.6)] transition-transform duration-[650ms] ease-[cubic-bezier(.7,0,.2,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-paper/10 px-6 py-5">
          <p className="flex items-center gap-3 font-mono text-[0.78rem] font-bold uppercase tracking-[0.26em] text-paper">
            <span className="h-5 w-[3px] bg-ember" />
            Your bag
            <span className="font-normal text-paper/50">({count})</span>
          </p>
          <button
            ref={closeBtn}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close bag"
            className="grid h-11 w-11 place-items-center text-paper/70 transition-colors hover:text-paper"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          /* empty */
          <div className="flex flex-1 flex-col items-start justify-center px-6">
            <p className="font-display text-4xl uppercase leading-[0.95] text-paper">
              Nothing here <span className="font-serif normal-case italic text-ember-soft">yet.</span>
            </p>
            <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-paper/60">
              Which memory are you wearing tonight? Five are waiting.
            </p>
            <a
              href="/shop"
              onClick={() => setOpen(false)}
              className="mt-7 inline-flex h-12 items-center gap-3 bg-paper px-6 font-mono text-[0.75rem] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ember"
            >
              Choose a memory →
            </a>
          </div>
        ) : (
          <>
            {/* lines */}
            <ul data-lenis-prevent className="flex-1 divide-y divide-paper/10 overflow-y-auto overscroll-contain px-6">
              {items.map((l) => (
                <li key={l.id} className="flex gap-4 py-5">
                  <BagThumb line={l} className="h-24 w-20" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-paper/45">No.{l.no}</p>
                        <p className="font-display text-xl uppercase leading-tight text-paper">{l.name}</p>
                        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-paper/55">{l.size}</p>
                      </div>
                      <p className="font-display text-xl text-paper">${l.price * l.qty}</p>
                    </div>

                    {l.note && (
                      <p className="mt-2 border-l-2 border-ember/60 pl-3 font-serif text-[0.95rem] italic leading-snug text-paper/70">
                        &ldquo;{l.note}&rdquo;
                      </p>
                    )}

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-paper/15" role="group" aria-label={`Quantity of ${l.name}`}>
                        <button
                          type="button"
                          onClick={() => setQty(l.id, l.qty - 1)}
                          aria-label={`One less ${l.name}`}
                          className="grid h-11 w-11 place-items-center text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-mono text-sm text-paper" aria-live="polite">
                          {l.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(l.id, l.qty + 1)}
                          disabled={l.qty >= 9}
                          aria-label={`One more ${l.name}`}
                          className="grid h-11 w-11 place-items-center text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper disabled:opacity-30"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(l.id)}
                        className="h-11 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-paper/45 underline-offset-4 transition-colors hover:text-paper hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* totals */}
            <div className="border-t border-paper/10 px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.24em] text-paper/60">Subtotal</span>
                <span className="font-display text-3xl text-paper">${subtotal}</span>
              </div>
              <p className="mt-1 text-[0.85rem] text-paper/50">Shipping is worked out at checkout.</p>
              {items.some((l) => l.id === "box") && (
                <p className="mt-3 border border-dashed border-paper/20 px-3 py-2 font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.16em] text-paper/60">
                  Your box&rsquo;s $32 comes off your first full bottle.
                </p>
              )}
              <Link
                href="/checkout"
                onClick={() => setOpen(false)}
                className="group relative mt-5 flex h-14 items-center justify-between overflow-hidden bg-paper px-5 text-ink"
              >
                <span className="absolute inset-y-0 left-0 w-[5px] bg-ember transition-[width] duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:w-full" />
                <span className="relative pl-2 font-mono text-[0.8rem] font-bold uppercase tracking-[0.2em]">Checkout</span>
                <span className="relative font-display text-xl">${subtotal} →</span>
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
