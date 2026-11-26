"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BAG_EVENT, openBag, useBag, type BagItem } from "@/lib/bag";

const links = [
  { href: "/memories", label: "The Memories" },
  { href: "/shop", label: "Shop" },
  { href: "/story", label: "Our Story" },
  { href: "/box", label: "Remnant Box" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { count } = useBag();
  const [toast, setToast] = useState<BagItem | null>(null);
  const [bump, setBump] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onAdd = (e: Event) => {
      const item = (e as CustomEvent<BagItem>).detail;
      setToast(item);
      setBump(true);
      setTimeout(() => setBump(false), 400);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast(null), 3200);
    };
    window.addEventListener(BAG_EVENT, onAdd);
    return () => window.removeEventListener(BAG_EVENT, onAdd);
  }, []);

  // Give the bar a dark, frosted backing once you leave the top of the page
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-hero-nav
      className={`fixed inset-x-0 top-0 z-50 px-5 transition-[background-color,padding] duration-500 md:px-10 ${
        solid ? "bg-ink/95 py-2 md:py-3" : "pt-5 md:pt-7"
      }`}
    >
      <nav className="flex items-center justify-between font-mono text-[0.78rem] uppercase tracking-[0.22em]">
        {/* Wordmark styled like the bottle label */}
        <Link href="/" className="group flex min-h-11 items-center gap-3" aria-label="REMNANT home">
          <span className="h-5 w-[3px] bg-ember transition-all duration-300 group-hover:h-7" />
          <span className="text-[0.95rem] font-bold tracking-[0.34em] text-paper">REMNANT</span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={path === l.href ? "page" : undefined}
                className="relative text-paper/75 transition-colors hover:text-paper aria-[current=page]:text-paper aria-[current=page]:after:scale-x-100 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-ember after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={openBag}
            aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
            className="flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 uppercase tracking-[0.22em] text-paper/75 transition-colors hover:text-paper"
          >
            <span className="hidden md:inline">Bag</span>
            <span
              className={`grid h-6 min-w-6 place-items-center px-1.5 font-bold transition-[transform,background-color,color] duration-300 ${
                count ? "bg-ember text-ink" : "border border-paper/30"
              } ${bump ? "scale-125" : "scale-100"}`}
            >
              {count}
            </span>
          </button>
          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`h-px w-6 bg-paper transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-paper transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Added-to-bag toast, styled like a label tag */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-5 top-20 flex items-stretch bg-paper text-ink shadow-2xl transition-[opacity,transform] duration-500 md:right-10 md:top-24 ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        {toast && (
          <>
            <span className="w-[5px] bg-ember" />
            <span className="px-5 py-3 font-mono text-[0.72rem] uppercase tracking-[0.18em]">
              <span className="block text-ink/55">Added to bag</span>
              <span className="block font-bold">
                No.{toast.no} {toast.name} · {toast.size} · ${toast.price}
              </span>
            </span>
            <button
              type="button"
              onClick={() => {
                setToast(null);
                openBag();
              }}
              className="border-l border-ink/15 px-4 font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors hover:bg-ember"
            >
              View bag
            </button>
          </>
        )}
      </div>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 -z-10 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-md transition-opacity duration-500 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="space-y-6">
          {links.map((l, i) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={path === l.href ? "page" : undefined}
                className="flex items-baseline gap-4 font-display text-5xl uppercase text-paper aria-[current=page]:text-ember-soft"
              >
                <span className="font-mono text-xs text-ember">0{i + 1}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
