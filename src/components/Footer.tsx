"use client";

import { useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { scents } from "@/data/scents";
import { LabelButton, TicketButton } from "@/components/Buttons";
import { site } from "@/data/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "The memories",
    links: [
      ...scents.map((s) => ({ label: `No.${s.no} ${s.name.join(" ")}`, href: `/memories#no-${s.no}` })),
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "All five scents", href: "/shop" },
      { label: "The Remnant Box", href: "/box" },
      { label: "Your bag", href: "/checkout" },
    ],
  },
  {
    title: "REMNANT",
    links: [
      { label: "Our story", href: "/story" },
      { label: "What we believe", href: "/story" },
      { label: "Watch the film", href: "/#film" },
    ],
  },
  {
    title: "The project",
    links: [
      { label: `Portfolio · ${site.designer}`, href: site.portfolioUrl, external: true },
      ...(site.contactEmail ? [{ label: "Hire me", href: `mailto:${site.contactEmail}` }] : []),
      ...site.socials.filter((s) => s.href).map((s) => ({ ...s, external: true })),
    ],
  },
];

/** "Memory No.06 is coming": an email signup styled like the memory card. */
function Signup() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("error");
      return;
    }
    // Concept project: nothing is sent or stored. (A real store would post this to Klaviyo / Mailchimp.)
    setState("done");
  };

  return (
    <div className="relative bg-paper p-6 text-ink md:p-8">
      <span className="absolute inset-y-0 left-0 w-[5px] bg-ember" />
      <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-ink/55">Memory No.06 · In the works</p>
      <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.4rem)] uppercase leading-[0.95]">
        The next memory is being bottled.
      </h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">
        Leave your email and we&rsquo;ll write once, when it&rsquo;s ready. Nothing else.
      </p>

      {state === "done" ? (
        <p role="status" className="mt-6 border-t border-ink/15 pt-4 font-mono text-[0.8rem] uppercase tracking-[0.16em]">
          Thank you. REMNANT is a concept project, so no email was saved.
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-6">
          <label htmlFor="signup-email" className="block font-mono text-[0.66rem] uppercase tracking-[0.24em] text-ink/60">
            Your email
          </label>
          <div className="mt-2 flex items-stretch border-b-2 border-ink/25 focus-within:border-ember">
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state === "error") setState("idle");
              }}
              aria-invalid={state === "error"}
              aria-describedby={state === "error" ? "signup-error" : undefined}
              placeholder="you@example.com"
              className="h-12 min-w-0 flex-1 bg-transparent font-mono text-base outline-none placeholder:text-ink/30"
            />
            <button
              type="submit"
              className="group flex h-12 items-center gap-2 px-2 font-mono text-[0.75rem] font-bold uppercase tracking-[0.18em] transition-colors hover:text-ember"
            >
              Notify me
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </button>
          </div>
          {state === "error" && (
            <p id="signup-error" className="mt-2 font-mono text-[0.7rem] text-[#b3361f]">
              That email doesn&rsquo;t look right. Check it and try again.
            </p>
          )}
        </form>
      )}
    </div>
  );
}

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(q("[data-head]"), {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
        // end credits: the name rises out of the dark, letter by letter
        gsap.from(q("[data-letter]"), {
          yPercent: 100,
          stagger: 0.06,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-wordmark]")[0], start: "top 95%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-paper/10 bg-ink pt-24 md:pt-32">
      {/* ── Closing call ── */}
      <div className="grid gap-12 px-5 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20 lg:px-16">
        <div>
          <p data-head className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70">
            <span className="h-px w-10 bg-ember" />
            End of reel 01
          </p>
          <h2 data-head className="mt-5 font-display uppercase leading-[0.9] text-paper text-[clamp(2.8rem,6.5vw,6rem)]">
            Which memory will you{" "}
            <span className="font-serif normal-case italic text-ember-soft">start</span> with?
          </h2>
          <div data-head className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <LabelButton href="/shop">Choose your memory</LabelButton>
            <TicketButton href="/box" />
          </div>
        </div>
        <div data-head>
          <Signup />
        </div>
      </div>

      {/* ── Links ── */}
      <nav aria-label="Footer" className="mt-24 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-paper/10 px-5 pt-12 md:grid-cols-4 md:px-10 lg:px-16">
        {columns.map((c) => (
          <div key={c.title}>
            <h3 className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-paper/40">{c.title}</h3>
            <ul className="mt-4 space-y-1">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="relative inline-flex min-h-11 items-center text-[0.92rem] text-paper/75 transition-colors hover:text-paper after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-ember after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
                  >
                    {l.label}
                    {l.external && <span className="ml-1.5 text-ember" aria-hidden="true">↗</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* ── End credits ── */}
      <div className="mt-16 flex flex-col gap-2 px-5 font-mono text-[0.66rem] uppercase tracking-[0.24em] text-paper/40 sm:flex-row sm:justify-between md:px-10 lg:px-16">
        <span>
          A concept brand &amp; website by{" "}
          <a href={site.portfolioUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-3 text-paper/80 underline-offset-4 hover:text-ember hover:underline">
            {site.designer}
          </a>
          {" "}· Not a real store
        </span>
        <span>REMNANT · Wear what you remember.</span>
      </div>

      <div data-wordmark aria-hidden="true" className="relative mt-6 select-none">
        <div className="flex justify-between overflow-hidden px-3 font-display leading-[0.78] text-paper text-[23vw] md:px-6">
          {"REMNANT".split("").map((ch, i) => (
            <span key={i} data-letter className="inline-block">
              {ch}
            </span>
          ))}
        </div>
        {/* the name fades into the dark like the last frame of a film */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/0 via-ink/40 to-ink" />
        <span className="absolute left-3 top-[8%] h-[38%] w-[0.9vw] bg-ember md:left-6" />
      </div>
    </footer>
  );
}
