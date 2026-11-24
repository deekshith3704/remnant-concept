import Link from "next/link";
import type { ReactNode } from "react";
import { scents } from "@/data/scents";

/** The rest of the site, as four chapters. */
const chapters: { no: string; title: string; line: string; href: string; art: ReactNode }[] = [
  {
    no: "01",
    title: "The Memories",
    line: "Five nights you can walk through, one scroll at a time.",
    href: "/memories",
    art: (
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/media/scene-01-poster.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
    ),
  },
  {
    no: "02",
    title: "The Shop",
    line: "Every memory in 50 ml or 100 ml.",
    href: "/shop",
    art: (
      <div className="flex h-full items-start justify-center gap-[3%] bg-[radial-gradient(ellipse_at_50%_35%,rgba(232,98,44,0.25),transparent_65%)] px-[6%] pt-[8%]">
        {scents.map((s) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.slug} src={s.bottle} alt="" loading="lazy" className="h-auto w-[16%] [filter:drop-shadow(0_16px_14px_rgba(0,0,0,0.6))]" />
        ))}
      </div>
    ),
  },
  {
    no: "03",
    title: "The Remnant Box",
    line: "All five in 5 ml minis, with a card for your own memory.",
    href: "/box",
    art: (
      <div className="grid h-full place-items-center bg-[radial-gradient(ellipse_at_50%_60%,rgba(237,230,218,0.08),transparent_65%)]">
        <div className="flex h-[46%] w-[58%] items-end justify-between bg-[#0d0b09] p-[4%] shadow-[0_40px_60px_-20px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(237,230,218,0.08)]">
          {scents.map((s) => (
            <span key={s.slug} className="h-[78%] w-[13%]" style={{ background: s.accent }} />
          ))}
        </div>
      </div>
    ),
  },
  {
    no: "04",
    title: "Our Story",
    line: "It started with a shoebox of things not worth keeping.",
    href: "/story",
    art: (
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/media/scene-04-poster.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
    ),
  },
];

export default function Chapters() {
  return (
    <section aria-label="Explore REMNANT" className="bg-ink px-5 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display uppercase leading-[0.9] text-paper text-[clamp(2.4rem,5vw,4.5rem)]">
          Four ways <span className="font-serif normal-case italic text-ember-soft">in.</span>
        </h2>
        <p className="max-w-xs font-mono text-[0.7rem] uppercase leading-relaxed tracking-[0.22em] text-paper/50">
          Chapters 01 — 04
        </p>
      </div>

      <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
        {chapters.map((c) => (
          <li key={c.no}>
            <Link href={c.href} className="group relative block overflow-hidden bg-ink-2 ring-1 ring-paper/10 transition-transform duration-500 hover:-translate-y-1">
              <div className="aspect-[16/10] overflow-hidden">
                <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]">
                  {c.art}
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-8">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-paper/60">Chapter {c.no}</p>
                  <p className="mt-2 font-display text-[clamp(2rem,3.4vw,3rem)] uppercase leading-none text-paper">{c.title}</p>
                  <p className="mt-2 max-w-sm text-[0.92rem] leading-snug text-paper/70">{c.line}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center bg-paper text-ink transition-colors duration-300 group-hover:bg-ember"
                >
                  →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
