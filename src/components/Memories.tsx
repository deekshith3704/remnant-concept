"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { useGSAP } from "@gsap/react";
import { scents, PRICE_50, type Scent } from "@/data/scents";
import { LabelButton } from "@/components/Buttons";
import { addToBag } from "@/lib/bag";
import { getLenis } from "@/components/SmoothScroll";

gsap.registerPlugin(useGSAP, ScrollTrigger, Observer);

/** One memory: the scene video with the bottle standing inside it. */
function Scene({ s, i }: { s: Scent; i: number }) {
  return (
    <div
      data-layer={i}
      className="absolute inset-0 overflow-hidden [container-type:size]"
      style={{ zIndex: i, clipPath: i === 0 ? undefined : "inset(100% 0 0 0)" }}
    >
      {/* A 16:9 frame that always covers the stage, so the bottle stays on its surface */}
      <div
        className="absolute left-1/2 top-1/2 h-[max(100cqh,56.25cqw)] w-[max(100cqw,177.78cqh)] -translate-x-[var(--fx)] -translate-y-1/2 md:left-[58%] md:-translate-x-1/2"
        style={{ ["--fx" as string]: s.mobileFocus }}
      >
        <div data-scene={i} className="absolute inset-0 will-change-transform">
          <video
            data-video={i}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            loop
            playsInline
            preload={i === 0 ? "metadata" : "none"}
            poster={s.poster}
            aria-hidden="true"
          >
            <source src={s.videoSmall} type="video/mp4" media="(max-width: 767px)" />
            <source src={s.video} type="video/mp4" />
          </video>

          <div
            data-bottle={i}
            className="absolute -translate-x-1/2"
            style={{ left: `${s.stand.x}%`, bottom: `${s.stand.bottom}%`, height: `${s.stand.height}%` }}
          >
            <div data-float className="relative h-full will-change-transform">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.bottle}
                alt={`REMNANT No.${s.no} ${s.name.join(" ")} eau de parfum bottle`}
                className="relative h-full w-auto max-w-none"
                style={{ filter: s.light }}
              />
            </div>
            <div className="absolute -bottom-[2%] left-1/2 h-[6%] w-[95%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.75),transparent)]" />
          </div>

          {/* cheap stand-ins for the old video filters: a warm wash that "develops" away, and a dim for when it sinks back */}
          <div data-dev={i} className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,rgba(255,236,205,0.85),rgba(214,170,110,0.35)_55%,transparent_85%)] opacity-0" />
          <div data-dim={i} className="pointer-events-none absolute inset-0 bg-black opacity-0" />
        </div>
      </div>
    </div>
  );
}

/** The words for one memory. */
function Words({ s, i }: { s: Scent; i: number }) {
  return (
    <div
      data-words={i}
      className="absolute inset-y-0 left-5 right-5 flex flex-col justify-center pb-6 md:left-10 md:right-0 md:pb-0 lg:left-16"
      style={{ ["--accent" as string]: s.accent, opacity: i === 0 ? undefined : 0 }}
      aria-hidden={i !== 0}
    >
      <p data-reveal className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70">
        <span className="h-px w-10 bg-[var(--accent)]" />
        Memory No.{s.no}
      </p>

      <h2 data-reveal className="mt-3 font-display uppercase leading-[0.86] text-paper text-[clamp(3.1rem,8vw,7.5rem)] md:mt-4">
        {s.name[0]}
        <br />
        <span className="text-[var(--accent)]">{s.name[1]}</span>
      </h2>

      <p data-reveal className="mt-4 font-serif text-[1.35rem] italic leading-snug text-paper md:mt-6 md:text-[1.9rem]">
        &ldquo;{s.quote}&rdquo;
      </p>

      <p data-reveal className="mt-4 hidden max-w-sm text-[0.95rem] leading-relaxed text-paper/65 md:block">
        {s.memory}
      </p>

      <dl data-reveal className="mt-7 hidden max-w-sm grid-cols-[4.5rem_1fr] gap-y-2 border-t border-paper/15 pt-5 font-mono text-[0.78rem] md:grid">
        {(["top", "heart", "base"] as const).map((k) => (
          <div key={k} className="contents">
            <dt className="uppercase tracking-[0.2em] text-paper/45">{k}</dt>
            <dd className="text-paper/90">{s.notes[k]}</dd>
          </div>
        ))}
      </dl>

      <div data-reveal className="mt-6 flex flex-wrap items-center gap-5 md:mt-8">
        <LabelButton
          eyebrow={`50 ml · $${PRICE_50}`}
          accent={s.accent}
          onClick={() => addToBag({ no: s.no, name: s.name.join(" "), size: "50 ml", price: PRICE_50 })}
        >
          Add to bag
        </LabelButton>
        <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.22em] text-paper/50 sm:inline">
          {s.mood}
        </span>
      </div>
    </div>
  );
}

/**
 * The memories: the screen holds still while you scroll,
 * and each memory burns in over the last one like film.
 */
export default function Memories() {
  const root = useRef<HTMLElement>(null);
  const n = scents.length;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const one = (attr: string, i: number) => q(`[${attr}="${i}"]`);
      const videos = q("[data-video]") as HTMLVideoElement[];
      const rail = q("[data-rail-item]");
      const counter = q("[data-counter]")[0];

      let active = -1;
      let onScreen = false;
      const syncVideos = () =>
        videos.forEach((v, k) => {
          if (onScreen && Math.abs(k - active) <= 1) v.play().catch(() => {});
          else v.pause();
        });
      // only play while the memories are on screen
      const io = new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting;
        syncVideos();
      });
      if (root.current) io.observe(root.current);

      const setActive = (idx: number) => {
        if (idx === active) return;
        active = idx;
        syncVideos();
        rail.forEach((el, k) => el.toggleAttribute("data-on", k === idx));
        if (counter) counter.textContent = scents[idx].no;
        q("[data-words]").forEach((el, k) => el.setAttribute("aria-hidden", String(k !== idx)));
      };
      setActive(0);

      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const motion = !!ctx.conditions?.motion;

          // 1. The first memory develops as the section arrives (opacity + scale only: cheap to draw)
          if (motion) {
            gsap
              .timeline({
                defaults: { ease: "none" },
                scrollTrigger: { trigger: root.current, start: "top 85%", end: "top top", scrub: 0.6 },
              })
              .fromTo(one("data-scene", 0), { scale: 1.12 }, { scale: 1 }, 0)
              .fromTo(one("data-dev", 0), { opacity: 0.6 }, { opacity: 0 }, 0)
              .fromTo(one("data-bottle", 0), { yPercent: -16, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power2.out" }, 0.35)
              .fromTo(q('[data-words="0"] [data-reveal]'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, ease: "power2.out" }, 0.4);

            // the bottles breathe, but only while the memories are on screen
            gsap.to(q("[data-float]"), {
              y: -8, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1,
              scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
            });
          }

          // 2. The transitions, as one paused timeline with a label per memory
          const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
          tl.addLabel("m0", 0);
          for (let i = 1; i < n; i++) {
            const at = (i - 1) * 1.5 + 0.25;
            const accent = scents[i].accent;
            // the old memory sinks back into the dark
            tl.to(one("data-scene", i - 1), { scale: motion ? 1.08 : 1, duration: 1 }, at)
              .to(one("data-dim", i - 1), { opacity: 0.55, duration: 1 }, at)
              .to(one("data-words", i - 1), { opacity: 0, y: motion ? -40 : 0, duration: 0.45 }, at);
            // film burn: a flash of the new memory's colour
            if (motion) {
              tl.set(q("[data-burn]"), { "--burn": accent }, at + 0.2)
                .fromTo(q("[data-burn]"), { opacity: 0 }, { opacity: 0.85, duration: 0.3, ease: "power2.in" }, at + 0.25)
                .to(q("[data-burn]"), { opacity: 0, duration: 0.5, ease: "power2.out" }, at + 0.55);
            }
            // the new memory wipes up and develops out of a warm wash
            tl.fromTo(one("data-layer", i), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power2.inOut" }, at + 0.1);
            if (motion) {
              tl.fromTo(one("data-scene", i), { scale: 1.12 }, { scale: 1, duration: 1 }, at + 0.1)
                .fromTo(one("data-dev", i), { opacity: 0.6 }, { opacity: 0, duration: 0.9, ease: "power2.in" }, at + 0.15)
                .fromTo(one("data-bottle", i), { yPercent: -16, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, at + 0.45);
            }
            tl.fromTo(one("data-words", i), { opacity: 0, y: motion ? 40 : 0 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, at + 0.6)
              .addLabel(`m${i}`, at + 1.1);
          }

          // 3. One scroll = one memory. While the stage is pinned, we take the wheel/swipe/keys.
          const section = root.current!;
          const span = () => section.offsetHeight - window.innerHeight;
          const topY = () => section.getBoundingClientRect().top + window.scrollY;
          // keep each stop a few pixels inside the pinned range, so the first and last never count as "left"
          const yFor = (i: number) => topY() + 4 + ((span() - 8) * i) / (n - 1);
          const scrollToY = (y: number, immediate: boolean) => {
            const lenis = getLenis();
            if (lenis) lenis.scrollTo(y, { immediate, force: true, duration: 1.1 });
            else window.scrollTo({ top: y, behavior: immediate ? "instant" : "smooth" });
          };

          let index = 0;
          let busy = false;
          let engaged = false;

          const goTo = (i: number) => {
            if (i === index || i < 0 || i > n - 1) return;
            busy = true;
            index = i;
            setActive(i);
            scrollToY(yFor(i), true); // keep the page position in step (for the scrollbar and #links)
            tl.tweenTo(`m${i}`, {
              duration: motion ? 1.1 : 0.01,
              ease: "power2.inOut",
              onComplete: () => gsap.delayedCall(0.2, () => (busy = false)), // swallow trackpad momentum
            });
          };

          const release = (dir: 1 | -1) => {
            disengage();
            getLenis()?.start();
            // carry on past the stage, smoothly
            scrollToY(dir > 0 ? topY() + span() + window.innerHeight * 0.7 : topY() - window.innerHeight * 0.7, false);
          };

          const step = (dir: 1 | -1) => {
            if (!engaged || busy) return;
            getLenis()?.stop(); // in case a panel (the bag) restarted it
            const next = index + dir;
            if (next < 0 || next > n - 1) release(dir);
            else goTo(next);
          };

          const obs = Observer.create({
            target: window,
            type: "wheel,touch",
            wheelSpeed: -1,
            tolerance: 12,
            preventDefault: true,
            onUp: () => step(1),
            onDown: () => step(-1),
          });
          obs.disable();

          const onKey = (e: KeyboardEvent) => {
            if (!engaged) return;
            const t = e.target as HTMLElement;
            if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
            if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); step(1); }
            if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); step(-1); }
          };
          window.addEventListener("keydown", onKey);

          const engage = (i: number) => {
            engaged = true;
            busy = false;
            getLenis()?.stop();
            obs.enable();
            index = i;
            setActive(i);
            tl.pause();
            tl.seek(`m${i}`);
            scrollToY(yFor(i), true);
          };
          function disengage() {
            engaged = false;
            obs.disable();
            getLenis()?.start(); // never leave the page with scrolling paused
          }

          const st = ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            onEnter: () => engage(0),
            onEnterBack: () => engage(n - 1),
            onLeave: disengage,
            onLeaveBack: disengage,
          });
          // Arrived mid-stage (a /memories#no-04 link, or a reload): pick up where we are
          if (st.isActive) {
            const at = Math.round(((window.scrollY - topY()) / Math.max(1, span())) * (n - 1));
            engage(Math.min(n - 1, Math.max(0, at)));
          }

          return () => {
            window.removeEventListener("keydown", onKey);
            obs.kill();
            if (engaged) getLenis()?.start();
          };
        },
      );

      return () => io.disconnect();
    },
    { scope: root },
  );

  return (
    <section
      id="memories"
      ref={root}
      aria-label="The memories"
      className="relative bg-ink"
      style={{ height: `${100 + (n - 1) * 110}svh` }}
    >
      {/* Invisible markers at each memory's scroll position, so links like /memories#no-03 land on it */}
      {scents.map((s, i) => (
        <span
          key={s.slug}
          id={`no-${s.no}`}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 h-px w-px"
          style={{ top: `${i * 110}svh` }}
        />
      ))}
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden md:block">
        {/* ── Stage ── */}
        <div className="relative h-[56%] w-full md:absolute md:inset-0 md:h-full">
          {scents.map((s, i) => (
            <Scene key={s.slug} s={s} i={i} />
          ))}

          {/* film burn between memories */}
          <div
            data-burn
            className="pointer-events-none absolute inset-0 z-20 opacity-0 mix-blend-screen [background:radial-gradient(ellipse_at_70%_40%,var(--burn,#e8622c)_0%,transparent_65%),linear-gradient(100deg,transparent_30%,rgba(255,240,220,0.5)_55%,transparent_75%)]"
          />

          {/* legibility + vignette */}
          <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-ink via-transparent via-35% to-transparent md:bg-gradient-to-r md:from-ink md:from-0% md:via-ink/40 md:via-35% md:to-transparent md:to-60%" />
          <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_60%_55%,transparent_40%,rgba(11,9,7,0.8)_100%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-ink to-transparent" />
        </div>

        {/* ── The words ── */}
        <div className="relative z-30 flex-1 md:absolute md:inset-y-0 md:left-0 md:w-[38rem] lg:w-[42rem]">
          {scents.map((s, i) => (
            <Words key={s.slug} s={s} i={i} />
          ))}
        </div>

        {/* ── Chapter rail ── */}
        <div className="pointer-events-none absolute bottom-6 right-5 z-30 hidden items-end gap-8 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-paper/55 md:right-10 md:flex lg:right-16">
          <ol className="flex flex-col items-end gap-2">
            {scents.map((s) => (
              <li
                key={s.slug}
                data-rail-item
                className="flex items-center gap-3 opacity-40 transition-opacity duration-500 data-[on]:opacity-100"
                style={{ ["--accent" as string]: s.accent }}
              >
                <span className="hidden xl:inline">{s.name.join(" ")}</span>
                <span className="h-px w-4 bg-paper/50 transition-all duration-500 [[data-on]>&]:w-10 [[data-on]>&]:bg-[var(--accent)]" />
              </li>
            ))}
          </ol>
          <div>
            <span data-counter className="font-display text-3xl tracking-normal text-paper">
              01
            </span>
            <span className="mx-2">/</span>05
          </div>
        </div>
      </div>
    </section>
  );
}
