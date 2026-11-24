"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { scents } from "@/data/scents";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** The keepsakes in the shoebox, and the memory each one became. */
const keepsakes = [
  { object: "A half-used matchbook", from: "from a beach, late August", tilt: -3 },
  { object: "A bus pass, soaked through", from: "from the day the sky broke", tilt: 2.5 },
  { object: "A cinema ticket stub", from: "Row J, seat 14", tilt: -1.5 },
  { object: "A letter in faded ink", from: "never answered", tilt: 3 },
  { object: "A neon wristband", from: "from a pool after closing", tilt: -2 },
];

/** The manifesto. Words wrapped in *asterisks* light up in ember. */
const MANIFESTO =
  "We don't sell scents. We sell *the second before you forget.* For the nights that didn't make the camera roll. For the people you can't call anymore. For the summer that ended too fast. Spray it once, and you're back. Wear it long enough, and it becomes *the memory someone else keeps of you.*";

/** The manifesto split into words, each marked if it sits inside *asterisks* */
const MANIFESTO_WORDS = (() => {
  let inAccent = false;
  return MANIFESTO.split(" ").map((raw) => {
    if (raw.startsWith("*")) inAccent = true;
    const accent = inAccent;
    if (raw.endsWith("*") || raw.endsWith("*.")) inAccent = false;
    return { text: raw.replace(/\*/g, ""), accent };
  });
})();

function Manifesto() {
  const words = MANIFESTO_WORDS.map((w, k) => (
    <span
      key={k}
      data-word
      className={`inline-block opacity-[0.14] ${w.accent ? "font-serif normal-case italic text-ember-soft" : ""}`}
    >
      {w.text}&nbsp;
    </span>
  ));

  return (
    <p
      aria-label={MANIFESTO.replace(/\*/g, "")}
      className="font-display uppercase leading-[1.02] text-paper text-[clamp(2.1rem,5.2vw,5rem)]"
    >
      <span aria-hidden="true">{words}</span>
    </p>
  );
}

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // keepsakes drop into the box one by one
        gsap.from(q("[data-keepsake]"), {
          y: -60,
          opacity: 0,
          rotate: 0,
          stagger: 0.09,
          duration: 0.9,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: q("[data-shoebox]")[0], start: "top 75%", once: true },
        });
        gsap.from(q("[data-head]"), {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });

        // the manifesto is read in light, word by word, as you scroll
        gsap.to(q("[data-word]"), {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: q("[data-manifesto]")[0], start: "top 80%", end: "bottom 85%", scrub: 0.5 },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-word]"), { opacity: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section id="story" ref={root} className="relative bg-ink py-24 md:py-32">
      {/* ── Part 1: the shoebox ── */}
      <div className="grid gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20 lg:px-16">
        <div>
          <p data-head className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70">
            <span className="h-px w-10 bg-ember" />
            Our story
          </p>
          <h2 data-head className="mt-5 font-display uppercase leading-[0.9] text-paper text-[clamp(2.8rem,6vw,5.5rem)]">
            It started with a{" "}
            <span className="font-serif normal-case italic text-ember-soft">shoebox.</span>
          </h2>
          <div data-head className="mt-6 max-w-md space-y-4 text-[1rem] leading-relaxed text-paper/65">
            <p>
              A box of things that weren&rsquo;t worth keeping. A matchbook. A ticket stub. A letter. None of them
              looked like much, but each one, held for a second, brought a whole night back.
            </p>
            <p>
              Smell does that faster than anything. So we asked one question: what if a fragrance could do what
              that box does? Five keepsakes became the first five memories.
            </p>
          </div>
        </div>

        {/* the box of keepsakes */}
        <div
          data-shoebox
          className="relative bg-[linear-gradient(160deg,#2a211a,#1a1410)] p-5 shadow-[inset_0_18px_40px_rgba(0,0,0,0.7),0_40px_60px_-30px_rgba(0,0,0,0.9)] md:p-8"
        >
          <div className="mb-5 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-paper/35">
            <span>Box 01 · Keep</span>
            <span>Do not throw away</span>
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {keepsakes.map((k, i) => {
              const s = scents[i];
              return (
                <li key={k.object} data-keepsake className={i === 4 ? "sm:col-span-2 sm:mx-auto sm:w-1/2" : ""}>
                  <Link
                    href={`/memories#no-${s.no}`}
                    style={{ ["--accent" as string]: s.accent, ["--tilt" as string]: `${k.tilt}deg` }}
                    className="group relative block w-full rotate-[var(--tilt)] bg-paper py-4 pl-9 pr-4 text-left text-ink shadow-[0_14px_24px_-12px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:rotate-0 focus-visible:rotate-0"
                  >
                    {/* tag hole + string */}
                    <span className="absolute left-3.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#1a1410] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]" />
                    <span className="absolute inset-y-0 left-0 w-[4px] bg-[var(--accent)] transition-[width] duration-500 group-hover:w-[7px]" />
                    <span className="block font-mono text-[0.78rem] font-bold uppercase tracking-[0.12em]">{k.object}</span>
                    <span className="mt-0.5 block font-serif text-[1rem] italic text-ink/60">{k.from}</span>
                    <span className="mt-3 flex items-center justify-between border-t border-ink/15 pt-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink/55">
                      <span>
                        Became No.{s.no} {s.name.join(" ")}
                      </span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* ── Part 2: the manifesto ── */}
      <div data-manifesto className="mt-28 px-5 md:mt-40 md:px-10 lg:px-16">
        <p className="mb-8 flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/50">
          <span className="h-px w-10 bg-ember" />
          What we believe
        </p>
        <div className="max-w-[68rem]">
          <Manifesto />
        </div>
        <p className="mt-12 flex items-center gap-4 font-mono text-[0.8rem] uppercase tracking-[0.3em] text-paper/70">
          <span className="h-6 w-[3px] bg-ember" />
          REMNANT · Wear what you remember.
        </p>
      </div>
    </section>
  );
}
