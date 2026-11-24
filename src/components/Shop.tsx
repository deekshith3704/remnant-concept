"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { scents, PRICE_50, PRICE_100, type Scent } from "@/data/scents";
import { addToBag } from "@/lib/bag";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SIZES = [
  { label: "50 ml", price: PRICE_50 },
  { label: "100 ml", price: PRICE_100 },
] as const;

/** Sprocket holes along the edge of the film strip */
function Sprockets() {
  return (
    <div
      aria-hidden="true"
      className="h-7 bg-black [background-image:linear-gradient(90deg,transparent_0_10px,rgba(237,230,218,0.16)_10px_24px,transparent_24px)] [background-position:0_50%] [background-repeat:repeat-x] [background-size:34px_11px]"
    />
  );
}

/** One frame of the strip: a memory you can take home. */
function Frame({ s }: { s: Scent }) {
  const [size, setSize] = useState(0);
  const chosen = SIZES[size];

  return (
    <article
      className="group relative flex w-[76vw] shrink-0 snap-center flex-col bg-ink-2 sm:w-[46vw] md:w-auto md:shrink"
      style={{ ["--accent" as string]: s.accent }}
    >
      {/* the frame: bottle in front, the memory behind on hover */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_75%,color-mix(in_srgb,var(--accent)_28%,transparent)_0%,transparent_65%)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={s.poster}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-[opacity,transform] duration-700 ease-out group-hover:scale-100 group-hover:opacity-60 group-focus-within:opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-paper/60">
          No.{s.no}
        </span>
        <span className="absolute right-4 top-4 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper/0 transition-colors duration-500 group-hover:text-paper/70">
          ● Memory
        </span>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={s.bottle}
          alt={`REMNANT No.${s.no} ${s.name.join(" ")} bottle`}
          loading="lazy"
          className="absolute bottom-[8%] left-1/2 h-[62%] w-auto -translate-x-1/2 transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] [filter:drop-shadow(0_24px_24px_rgba(0,0,0,0.6))] group-hover:-translate-y-2 group-hover:scale-[1.03]"
        />
      </div>

      {/* the label */}
      <div className="flex flex-1 flex-col border-t border-paper/10 p-4 lg:p-5">
        <h3 className="font-display text-[1.7rem] uppercase leading-none text-paper md:text-[1.35rem] xl:text-[1.7rem]">
          {s.name[0]} <span className="text-[var(--accent)]">{s.name[1]}</span>
        </h3>
        <p className="mt-2 font-serif text-[1.02rem] italic leading-snug text-paper/70">
          &ldquo;{s.quote}&rdquo;
        </p>
        <p className="mt-3 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.14em] text-paper/45">
          {s.notes.top.split(",")[0]} · {s.notes.heart.split(",")[0]} · {s.notes.base.split(",")[0]}
        </p>

        <div className="mt-auto pt-5">
          {/* size choice */}
          <div role="radiogroup" aria-label="Size" className="mb-3 grid grid-cols-2 border border-paper/15">
            {SIZES.map((o, k) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={size === k}
                onClick={() => setSize(k)}
                className={`h-10 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  size === k ? "bg-paper/10 text-paper" : "text-paper/45 hover:text-paper/80"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => addToBag({ no: s.no, name: s.name.join(" "), size: chosen.label, price: chosen.price })}
            className="group/btn relative flex h-12 w-full items-center justify-between overflow-hidden bg-paper px-4 text-ink transition-transform duration-300 active:scale-[0.98]"
          >
            <span className="absolute inset-y-0 left-0 w-[5px] bg-[var(--accent)] transition-[width] duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover/btn:w-full" />
            <span className="relative whitespace-nowrap pl-2 font-mono text-[0.72rem] font-bold uppercase tracking-[0.12em] xl:tracking-[0.18em]">
              Add to bag
            </span>
            <span className="relative font-display text-xl">${chosen.price}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Shop() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(q("[data-head]"), {
          y: 50,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
        // the film strip slides in like it's being fed through a projector
        gsap.from(q("[data-strip]"), {
          xPercent: 12,
          opacity: 0,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: q("[data-strip]")[0], start: "top 85%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="shop" ref={root} className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="px-5 md:px-10 lg:px-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-head className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70">
              <span className="h-px w-10 bg-ember" />
              The collection · Eau de Parfum
            </p>
            <h2 data-head className="mt-5 max-w-[14ch] font-display uppercase leading-[0.9] text-paper text-[clamp(3rem,7vw,6.5rem)]">
              Which memory are you{" "}
              <span className="font-serif normal-case italic text-ember-soft">wearing</span> tonight?
            </h2>
          </div>
          <p data-head className="max-w-xs text-[0.95rem] leading-relaxed text-paper/60">
            Five scents, each one a night you can go back to. Every bottle comes in 50&nbsp;ml for ${PRICE_50} or
            100&nbsp;ml for ${PRICE_100}.
          </p>
        </div>
      </div>

      {/* ── The film strip ── */}
      <div data-strip className="mt-14 md:mt-20">
        <Sprockets />
        <div className="flex snap-x snap-mandatory gap-[3px] overflow-x-auto bg-black px-[3px] [scrollbar-width:none] md:grid md:grid-cols-5 md:overflow-visible">
          {scents.map((s) => (
            <Frame key={s.slug} s={s} />
          ))}
        </div>
        <Sprockets />
        <p className="mt-4 px-5 font-mono text-[0.66rem] uppercase tracking-[0.24em] text-paper/40 md:hidden">
          Swipe the strip →
        </p>
      </div>
    </section>
  );
}
