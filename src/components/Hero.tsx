"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LabelButton, TicketButton } from "@/components/Buttons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TAGLINE = "Wear what you remember.";

function pad(n: number) {
  return String(Math.floor(n)).padStart(2, "0");
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const timecode = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      // Film timecode that follows the video (HH:MM:SS:FF at 24fps)
      let raf = 0;
      const tickTC = () => {
        const v = video.current;
        if (v && timecode.current) {
          const t = v.currentTime;
          timecode.current.textContent = `00:00:${pad(t)}:${pad((t % 1) * 24)}`;
        }
        raf = requestAnimationFrame(tickTC);
      };
      raf = requestAnimationFrame(tickTC);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── 1. Entrance: darkness → match flash → the scene ──
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.set(q("[data-curtain]"), { opacity: 1 })
          .fromTo(q("[data-flash]"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.in" }, 0.25)
          .to(q("[data-flash]"), { opacity: 0, scale: 1.6, duration: 1.4 }, ">")
          .to(q("[data-curtain]"), { opacity: 0, duration: 1.6, ease: "power2.inOut" }, 0.45)
          .fromTo(q("[data-media]"), { scale: 1.14 }, { scale: 1, duration: 2.8, ease: "power2.out" }, 0.45)
          .fromTo(q("[data-bar]"), { scaleY: 1 }, { scaleY: 0, duration: 1.3, ease: "expo.inOut" }, 0.9)
          .from(q("[data-eyebrow]"), { opacity: 0, x: -16, duration: 0.8 }, 1.3)
          .from(q("[data-line]"), { yPercent: 115, duration: 1.1, stagger: 0.12, ease: "expo.out" }, 1.35)
          .from(q("[data-char]"), { opacity: 0, duration: 0.01, stagger: 0.055, ease: "none" }, 2.1)
          .from(q("[data-fade]"), { opacity: 0, y: 18, duration: 0.9, stagger: 0.1 }, 2.4)
          .from("[data-hero-nav]", { opacity: 0, y: -14, duration: 0.9 }, 1.6)
          .from(q("[data-bottom]"), { opacity: 0, duration: 1 }, 2.8);

        // ── 2. Pointer parallax on the scene ──
        const xTo = gsap.quickTo(q("[data-parallax]"), "x", { duration: 1.2, ease: "power3.out" });
        const yTo = gsap.quickTo(q("[data-parallax]"), "y", { duration: 1.2, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          xTo((e.clientX / window.innerWidth - 0.5) * -24);
          yTo((e.clientY / window.innerHeight - 0.5) * -16);
        };
        window.addEventListener("pointermove", onMove);

        // ── 3. Scrolling away: the memory fades ──
        gsap.to(q("[data-content]"), {
          yPercent: -18,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
        });
        gsap.to(q("[data-dim]"), {
          opacity: 0.75,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        return () => window.removeEventListener("pointermove", onMove);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-curtain], [data-bar], [data-flash]"), { opacity: 0 });
        video.current?.pause();
      });

      // Stop the hero video (and the timecode) while it's off screen
      const io = new IntersectionObserver(([e]) => {
        const v = video.current;
        if (!v) return;
        if (e.isIntersecting && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
        else v.pause();
      });
      if (root.current) io.observe(root.current);

      return () => {
        cancelAnimationFrame(raf);
        io.disconnect();
      };
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink"
    >
      {/* ── The scene ── */}
      <div data-parallax className="absolute inset-x-0 top-0 h-[54%] md:-inset-6 md:h-auto">
        <div data-media className="h-full w-full will-change-transform">
          <video
            ref={video}
            className="h-full w-full object-cover object-[71%_50%] md:object-[62%_50%]"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/media/hero-poster.webp"
            aria-hidden="true"
          >
            <source src="/media/hero-720.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Legibility + mood */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink from-45% via-ink/70 via-50% to-transparent to-60% md:bg-gradient-to-r md:from-ink md:from-0% md:via-ink/50 md:via-35% md:to-transparent md:to-70%" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_45%,transparent_35%,rgba(11,9,7,0.85)_100%)]" />
      <div data-dim className="pointer-events-none absolute inset-0 bg-ink opacity-0" />

      {/* Match-strike flash (sits where the flame is) */}
      <div
        data-flash
        className="pointer-events-none absolute right-[10%] top-[6%] h-[70vmin] w-[70vmin] -translate-y-1/4 translate-x-1/4 rounded-full opacity-0 bg-[radial-gradient(circle,rgba(255,196,120,0.9)_0%,rgba(232,98,44,0.45)_30%,transparent_70%)] mix-blend-screen"
      />

      {/* Cinema letterbox bars */}
      <div data-bar className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[14vh] origin-top bg-black" />
      <div data-bar className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[14vh] origin-bottom bg-black" />

      {/* ── Copy ── */}
      <div
        data-content
        className="relative z-10 flex h-full flex-col justify-end px-5 pb-20 md:justify-center md:px-10 md:pb-0 lg:px-16"
      >
        <div className="max-w-[46rem]">
          <p
            data-eyebrow
            className="mb-6 flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70"
          >
            <span className="h-px w-10 bg-ember" />
            Eau de Parfum · No.01–05
          </p>

          <h1
            aria-label="You can't photograph a smell."
            className="font-display uppercase leading-[0.86] text-paper text-[clamp(3.4rem,10.5vw,9.75rem)] md:text-[clamp(4rem,8.2vw,9.75rem)]"
          >
            <span className="block overflow-hidden pb-[0.04em]" aria-hidden="true">
              <span data-line className="block">You can&rsquo;t</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]" aria-hidden="true">
              <span data-line className="block">photograph</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
              <span data-line className="block">
                a{" "}
                <span className="font-serif normal-case italic text-ember-soft tracking-tight text-[1.12em] leading-[0.7]">
                  smell.
                </span>
              </span>
            </span>
          </h1>

          <p
            className="mt-5 font-mono text-base text-paper md:mt-7 md:text-xl"
            aria-label={TAGLINE}
          >
            <span aria-hidden="true">
              {TAGLINE.split("").map((c, i) => (
                <span key={i} data-char>
                  {c}
                </span>
              ))}
              <span className="caret" />
            </span>
          </p>

          <p data-fade className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-paper/70 md:mt-5 md:text-[0.98rem]">
            Five fragrances, each one a single memory rebuilt note by note: a beach bonfire,
            a summer storm, an old cinema, a drawer of letters, a pool after midnight.
          </p>

          <div data-fade className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-9">
            <LabelButton href="/memories">Explore the memories</LabelButton>
            <TicketButton href="/box" />

          </div>
        </div>
      </div>

      {/* ── Bottom film strip ── */}
      <div
        data-bottom
        className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-5 pb-6 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-paper/60 md:px-10 lg:px-16"
      >
        <a href="#film" className="flex items-center gap-3 transition-colors hover:text-paper">
          <span className="relative block h-10 w-px overflow-hidden bg-paper/15">
            <span className="cue-line absolute inset-0 bg-ember" />
          </span>
          Scroll for the film
        </a>
        <span className="hidden md:block">
          <span className="text-ember">●</span> REC&nbsp;&nbsp;<span ref={timecode}>00:00:00:00</span>
        </span>
        <span className="hidden text-right sm:block">
          Now showing · No.01 Bonfire Coast
        </span>
      </div>

      {/* Darkness before the match (fades out on load; CSS fallback if JS is off) */}
      <div
        data-curtain
        className="pointer-events-none absolute inset-0 z-30 bg-black [animation:curtain-out_0.8s_ease_3s_forwards]"
      />
    </section>
  );
}
