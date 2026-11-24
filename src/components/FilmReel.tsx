"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "Now showing": the REMNANT brand film (made with HyperFrames), on a cinema screen.
 * It plays muted when it comes into view, pauses when it leaves, and can be heard on request.
 */
export default function FilmReel() {
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [muted, setMuted] = useState(true);
  const [ended, setEnded] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Play when on screen, pause when not (no autoplay for reduced motion)
  useEffect(() => {
    const v = video.current;
    const el = frame.current;
    if (!v || !el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let inView = false;
    const sync = () => {
      if (inView && !calm && !v.ended && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting && e.intersectionRatio > 0.45;
        sync();
      },
      { threshold: [0, 0.45, 0.9] },
    );
    io.observe(el);
    // if the tab was in the background when the film came into view, start it on return
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // A thin ember progress line under the picture
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = video.current;
      if (v && bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  const replay = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    setEnded(false);
    v.play().catch(() => {});
  };

  const togglePlay = () => {
    const v = video.current;
    if (!v) return;
    if (v.ended) return replay();
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section id="film" aria-label="The REMNANT film" className="relative bg-ink px-5 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/70">
            <span className="text-ember">●</span> Now showing · Reel 01
          </p>
          <h2 className="mt-4 font-display uppercase leading-[0.9] text-paper text-[clamp(2.4rem,5vw,4.5rem)]">
            Five memories, <span className="font-serif normal-case italic text-ember-soft">thirteen seconds.</span>
          </h2>
        </div>
        <p className="max-w-xs text-[0.95rem] leading-relaxed text-paper/60">
          Breathe in. Then turn the sound on.
        </p>
      </div>

      {/* the screen */}
      <div
        ref={frame}
        className="group relative mt-10 overflow-hidden bg-black shadow-[0_60px_120px_-40px_rgba(232,98,44,0.25)] ring-1 ring-paper/10 md:mt-14"
      >
        <video
          ref={video}
          className="block aspect-video w-full cursor-pointer"
          muted
          playsInline
          preload="metadata"
          poster="/media/film-poster.webp"
          onClick={togglePlay}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setEnded(true);
            setPlaying(false);
          }}
          aria-label="REMNANT brand film: five memories, Bonfire Coast, Summer Storm, Old Cinema, Paper Letters and Midnight Pool"
        >
          <source src="/media/film-960.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/media/film.mp4" type="video/mp4" />
        </video>

        {/* progress */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-paper/10">
          <span ref={bar} className="block h-full origin-left scale-x-0 bg-ember" />
        </span>

        {/* controls */}
        <div className="absolute right-3 top-3 flex gap-2 md:right-5 md:top-5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause the film" : "Play the film"}
            className="grid h-11 w-11 place-items-center bg-ink/70 text-paper backdrop-blur-md transition-colors hover:bg-ink"
          >
            {playing ? (
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M4 2h3v12H4zM9 2h3v12H9z" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M4 2l10 6-10 6z" fill="currentColor" /></svg>
            )}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            className="flex h-11 items-center gap-2 bg-ink/70 px-4 font-mono text-[0.68rem] font-bold uppercase tracking-[0.2em] text-paper backdrop-blur-md transition-colors hover:bg-ink"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
              <path d="M2 6h3l4-3v10L5 10H2z" fill="currentColor" />
              {muted ? (
                <path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" strokeWidth="1.4" />
              ) : (
                <path d="M11 5.5a3.5 3.5 0 010 5M12.8 3.8a6 6 0 010 8.4" stroke="currentColor" strokeWidth="1.3" fill="none" />
              )}
            </svg>
            {muted ? "Sound off" : "Sound on"}
          </button>
        </div>

        {/* after the last frame */}
        {ended && (
          <button
            type="button"
            onClick={replay}
            className="absolute bottom-5 left-1/2 flex h-12 -translate-x-1/2 items-center gap-3 bg-paper px-6 font-mono text-[0.75rem] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ember md:bottom-8"
          >
            ↺ Watch again
          </button>
        )}
      </div>
    </section>
  );
}
