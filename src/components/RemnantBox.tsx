"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { scents } from "@/data/scents";
import { addToBag } from "@/lib/bag";
import { TicketButton } from "@/components/Buttons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BOX_PRICE = 32;
const CARD_MAX = 120;

/** The box itself: a matte black tray of five minis, under a lid that lifts as you arrive. */
function TheBox() {
  return (
    <div className="relative mx-auto w-full max-w-[40rem] pt-[24%]">
      {/* the lid: starts closed over the tray, ends propped up behind it */}
      <div
        data-lid
        className="absolute inset-x-0 top-[24%] z-20 flex aspect-[16/9] flex-col items-center justify-start pt-[5%] bg-[linear-gradient(160deg,#1d1916,#0d0b09)] shadow-[0_40px_60px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(237,230,218,0.08)] will-change-transform"
      >
        <span className="h-8 w-[3px] bg-ember" />
        <span className="mt-4 font-mono text-[clamp(1rem,2.4vw,1.4rem)] font-bold tracking-[0.5em] text-paper/80 [text-shadow:0_1px_0_rgba(0,0,0,0.8)]">
          REMNANT
        </span>
        <span className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.36em] text-paper/35">
          The Remnant Box · No.01–05
        </span>
      </div>

      {/* the tray */}
      <div className="relative z-10 aspect-[16/9] bg-[linear-gradient(180deg,#0c0a08,#15110e)] p-[4%] shadow-[0_50px_80px_-30px_rgba(0,0,0,0.95),inset_0_0_0_1px_rgba(237,230,218,0.06)]">
        <div className="grid h-full grid-cols-5 gap-[3%]">
          {scents.map((s) => (
            <div
              key={s.slug}
              className="relative flex items-end justify-center overflow-hidden bg-black/60 shadow-[inset_0_10px_18px_rgba(0,0,0,0.9)]"
              style={{ ["--accent" as string]: s.accent }}
            >
              <span className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)] opacity-80" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-vial
                src={s.bottle}
                alt={`No.${s.no} ${s.name.join(" ")} 5 ml`}
                loading="lazy"
                className="relative mb-[8%] h-[72%] w-auto [filter:drop-shadow(0_10px_10px_rgba(0,0,0,0.7))]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** A blank lined card for the buyer's own memory. It goes in the box. */
function MemoryCard({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div
      data-card
      className="relative bg-paper p-5 text-ink shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] md:p-6"
    >
      <span className="absolute inset-y-0 left-0 w-[5px] bg-ember" />
      <div className="flex items-baseline justify-between font-mono text-[0.62rem] uppercase tracking-[0.28em] text-ink/55">
        <span>Memory No.06</span>
        <span>Yours</span>
      </div>
      <label htmlFor="memory-card" className="mt-3 block font-mono text-[0.78rem] font-bold uppercase tracking-[0.16em]">
        What would you bottle?
      </label>
      <textarea
        id="memory-card"
        rows={3}
        maxLength={CARD_MAX}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="The kitchen at my grandmother's house on a Sunday…"
        className="mt-2 block w-full resize-none bg-transparent font-mono text-[0.95rem] leading-[2rem] text-ink outline-none placeholder:text-ink/35 [background-image:repeating-linear-gradient(transparent_0_calc(2rem-1px),rgba(11,9,7,0.18)_calc(2rem-1px)_2rem)] focus-visible:[background-image:repeating-linear-gradient(transparent_0_calc(2rem-1px),rgba(232,98,44,0.5)_calc(2rem-1px)_2rem)]"
      />
      <p className="mt-2 text-right font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink/45">
        {value.length}/{CARD_MAX} · Printed and tucked into your box
      </p>
    </div>
  );
}

export default function RemnantBox() {
  const root = useRef<HTMLElement>(null);
  const [note, setNote] = useState("");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // the lid lifts and the minis rise as the section arrives
        gsap
          .timeline({
            scrollTrigger: { trigger: q("[data-boxwrap]")[0], start: "top 80%", end: "top 25%", scrub: 0.8 },
          })
          // lift the lid clear of the tray…
          .fromTo(q("[data-lid]"), { yPercent: 0, zIndex: 20 }, { yPercent: -108, duration: 0.5, ease: "power2.in" }, 0)
          // …slip it behind, and set it down propped up
          .set(q("[data-lid]"), { zIndex: 0 }, 0.5)
          .to(q("[data-lid]"), { yPercent: -44, scale: 0.97, filter: "brightness(0.75)", duration: 0.5, ease: "power2.out" }, 0.5)
          .from(q("[data-vial]"), { yPercent: 45, opacity: 0, stagger: 0.07, duration: 0.5, ease: "power2.out" }, 0.35);

        gsap.from(q("[data-head]"), {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="box" ref={root} className="relative overflow-hidden bg-ink py-24 md:py-32">
      {/* a warm pool of light behind the box */}
      <div className="pointer-events-none absolute right-[-10%] top-[10%] h-[70vmin] w-[70vmin] rounded-full bg-[radial-gradient(circle,rgba(232,98,44,0.14),transparent_65%)]" />

      <div className="relative grid gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20 lg:px-16">
        {/* ── Words ── */}
        <div>
          <p data-head className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70">
            <span className="h-px w-10 bg-ember" />
            The Remnant Box · Discovery set
          </p>
          <h2 data-head className="mt-5 font-display uppercase leading-[0.9] text-paper text-[clamp(2.8rem,6vw,5.5rem)]">
            Not sure which memory is{" "}
            <span className="font-serif normal-case italic text-ember-soft">yours?</span>
          </h2>
          <p data-head className="mt-6 max-w-md text-[1rem] leading-relaxed text-paper/65">
            All five scents in 5&nbsp;ml minis, enough to wear each memory for a week. Find the one that takes
            you back, and your ${BOX_PRICE} comes off your first full bottle.
          </p>

          <ul data-head className="mt-8 max-w-md divide-y divide-paper/10 border-y border-paper/10 font-mono text-[0.78rem]">
            {[
              ["Inside", "5 × 5 ml Eau de Parfum"],
              ["Plus", "A blank memory card, for yours"],
              ["Credit", `$${BOX_PRICE} back on a full bottle`],
            ].map(([k, v]) => (
              <li key={k} className="grid grid-cols-[5.5rem_1fr] py-3">
                <span className="uppercase tracking-[0.2em] text-paper/45">{k}</span>
                <span className="text-paper/90">{v}</span>
              </li>
            ))}
          </ul>

          <div data-head className="mt-8 hidden lg:block">
            <TicketButton
              eyebrow="Admit five"
              label="Get the box"
              onClick={() => addToBag({ no: "01–05", name: "Remnant Box", size: "5 × 5 ml", price: BOX_PRICE, note })}
            />
          </div>
        </div>

        {/* ── The box and the card ── */}
        <div data-boxwrap className="relative">
          <TheBox />
          <div className="relative z-30 mx-auto -mt-4 w-[88%] max-w-[26rem] md:-mt-5 lg:ml-auto lg:mr-0">
            <MemoryCard value={note} onChange={setNote} />
          </div>
          <div className="mt-8 lg:hidden">
            <TicketButton
              className="w-full"
              eyebrow="Admit five"
              label="Get the box"
              onClick={() => addToBag({ no: "01–05", name: "Remnant Box", size: "5 × 5 ml", price: BOX_PRICE, note })}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
