"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { scents, PRICE_50 } from "@/data/scents";
import { addToBag } from "@/lib/bag";
import { LabelButton } from "@/components/Buttons";

gsap.registerPlugin(useGSAP);

type Slug = "bonfire" | "storm" | "cinema" | "letters" | "pool";

/** Three questions; each answer nudges one or two memories forward. */
const QUESTIONS: { q: string; answers: { label: string; note: string; adds: Slug[] }[] }[] = [
  {
    q: "When do you feel most like yourself?",
    answers: [
      { label: "Golden hour", note: "The light going warm and slow", adds: ["bonfire", "letters"] },
      { label: "After midnight", note: "When the city goes quiet", adds: ["pool", "cinema"] },
      { label: "In bad weather", note: "Rain on the window, thunder far off", adds: ["storm", "letters"] },
    ],
  },
  {
    q: "Pick a temperature.",
    answers: [
      { label: "Warm", note: "Smoke, amber, a blanket", adds: ["bonfire", "cinema"] },
      { label: "Cool", note: "Wet stone, mint, open air", adds: ["storm", "pool"] },
      { label: "Soft", note: "Paper, tea, clean skin", adds: ["letters", "pool"] },
    ],
  },
  {
    q: "Who is in the memory with you?",
    answers: [
      { label: "No one", note: "Just me and my thoughts", adds: ["letters", "storm"] },
      { label: "One person", note: "Someone I still think about", adds: ["cinema", "letters"] },
      { label: "Everyone", note: "Friends, noise, too late to go home", adds: ["bonfire", "pool"] },
    ],
  },
];

const ORDER: Slug[] = ["bonfire", "storm", "cinema", "letters", "pool"];

function pick(chosen: number[]): Slug {
  const score: Record<Slug, number> = { bonfire: 0, storm: 0, cinema: 0, letters: 0, pool: 0 };
  chosen.forEach((a, qi) => QUESTIONS[qi].answers[a].adds.forEach((s, k) => (score[s] += k === 0 ? 2 : 1)));
  return ORDER.reduce((best, s) => (score[s] > score[best] ? s : best), ORDER[0]);
}

export default function MemoryQuiz() {
  const root = useRef<HTMLElement>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === QUESTIONS.length;
  const result = done ? scents.find((s) => s.slug === pick(answers))! : null;

  // each new question (or the result) arrives with a short reveal
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(root.current!.querySelectorAll("[data-in]"), {
        y: 24, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out",
      });
    },
    { scope: root, dependencies: [step], revertOnUpdate: true },
  );

  const answer = (i: number) => setAnswers((a) => [...a, i]);

  return (
    <section
      ref={root}
      id="find"
      aria-label="Find your memory"
      className="relative overflow-hidden border-t border-paper/10 bg-ink-2 px-5 py-20 md:px-10 md:py-28 lg:px-16"
      style={result ? { ["--accent" as string]: result.accent } : undefined}
    >
      {/* the glow takes the colour of the result */}
      <div className="pointer-events-none absolute -right-[15%] -top-[20%] h-[80vmin] w-[80vmin] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent,#e8622c)_18%,transparent),transparent_65%)] transition-[background] duration-700" />

      <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* left: the title + progress */}
        <div>
          <p className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70">
            <span className="h-px w-10 bg-ember" />
            Find your memory
          </p>
          <h2 className="mt-5 font-display uppercase leading-[0.9] text-paper text-[clamp(2.6rem,5.5vw,5rem)]">
            Three questions. <span className="font-serif normal-case italic text-ember-soft">One scent.</span>
          </h2>
          <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed text-paper/60">
            Not sure where to start? Tell us how you remember, and we&rsquo;ll hand you the bottle.
          </p>

          <ol className="mt-10 flex gap-2" aria-label="Progress">
            {QUESTIONS.map((_, i) => (
              <li
                key={i}
                aria-current={i === step ? "step" : undefined}
                className={`h-1 w-14 transition-colors duration-500 ${i < step ? "bg-ember" : i === step ? "bg-paper/60" : "bg-paper/15"}`}
              />
            ))}
          </ol>
          <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-paper/45">
            {done ? "Your memory" : `Question 0${step + 1} / 0${QUESTIONS.length}`}
          </p>
        </div>

        {/* right: the question, or the answer */}
        <div className="min-h-[26rem]" aria-live="polite">
          {!done ? (
            <div key={step}>
              <p data-in className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] italic leading-tight text-paper">
                {QUESTIONS[step].q}
              </p>
              <div className="mt-8 grid gap-3">
                {QUESTIONS[step].answers.map((a, i) => (
                  <button
                    key={a.label}
                    data-in
                    type="button"
                    onClick={() => answer(i)}
                    className="group relative flex items-center justify-between gap-6 bg-paper py-5 pl-8 pr-6 text-left text-ink transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
                  >
                    <span className="absolute inset-y-0 left-0 w-[5px] bg-ember transition-[width] duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:w-[10px]" />
                    <span>
                      <span className="block font-mono text-[0.95rem] font-bold uppercase tracking-[0.14em]">{a.label}</span>
                      <span className="mt-0.5 block font-serif text-[1.05rem] italic text-ink/60">{a.note}</span>
                    </span>
                    <span className="font-mono text-lg transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setAnswers((a) => a.slice(0, -1))}
                  className="mt-5 h-11 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-paper/50 transition-colors hover:text-paper"
                >
                  ← Back
                </button>
              )}
            </div>
          ) : (
            result && (
              <div key="result" className="grid items-center gap-8 sm:grid-cols-[auto_1fr]">
                <div data-in className="relative mx-auto h-72 w-56 sm:h-80">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,color-mix(in_srgb,var(--accent)_35%,transparent),transparent_70%)]" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.bottle}
                    alt={`REMNANT No.${result.no} ${result.name.join(" ")} bottle`}
                    className="relative mx-auto h-full w-auto [filter:drop-shadow(0_24px_24px_rgba(0,0,0,0.6))]"
                  />
                </div>
                <div>
                  <p data-in className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/60">
                    You&rsquo;re wearing · No.{result.no}
                  </p>
                  <p data-in className="mt-3 font-display text-[clamp(2.8rem,5vw,4.5rem)] uppercase leading-[0.9] text-paper">
                    {result.name[0]} <span className="text-[var(--accent)]">{result.name[1]}</span>
                  </p>
                  <p data-in className="mt-4 font-serif text-[1.4rem] italic leading-snug text-paper/85">
                    &ldquo;{result.quote}&rdquo;
                  </p>
                  <p data-in className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-paper/50">{result.mood}</p>
                  <div data-in className="mt-8 flex flex-wrap items-center gap-4">
                    <LabelButton
                      eyebrow={`50 ml · $${PRICE_50}`}
                      accent={result.accent}
                      onClick={() => addToBag({ no: result.no, name: result.name.join(" "), size: "50 ml", price: PRICE_50 })}
                    >
                      Add to bag
                    </LabelButton>
                    <Link
                      href={`/memories#no-${result.no}`}
                      className="flex h-11 items-center font-mono text-[0.72rem] uppercase tracking-[0.2em] text-paper/70 underline-offset-4 transition-colors hover:text-paper hover:underline"
                    >
                      Revisit the memory →
                    </Link>
                  </div>
                  <button
                    data-in
                    type="button"
                    onClick={() => setAnswers([])}
                    className="mt-6 h-11 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-paper/45 transition-colors hover:text-paper"
                  >
                    ↺ Start over
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
