"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export const SCROLL_LOCK = "remnant:scroll-lock";

/** The live smooth-scroll engine (null under reduced motion or before it starts) */
let current: Lenis | null = null;
export function getLenis() {
  return current;
}

/** Pause (true) or resume (false) page scrolling, smooth or native */
export function lockScroll(on: boolean) {
  document.documentElement.style.overflow = on ? "hidden" : "";
  window.dispatchEvent(new CustomEvent(SCROLL_LOCK, { detail: on }));
}

/** Cinematic smooth scrolling, synced with GSAP ScrollTrigger. */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const path = usePathname();

  // New page: start from the top (unless the link points at a spot), and re-measure scroll scenes
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!window.location.hash) {
      window.scrollTo(0, 0);
      lenis?.scrollTo(0, { immediate: true, force: true });
    }
    lenis?.start();
    document.documentElement.style.overflow = "";
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [path]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // lerp: follows the wheel closely but stays silky (less "floaty" than a fixed duration)
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page links (#shop, #box…) glide to their section instead of jumping
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const hash = a?.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", hash);
      lenis.start(); // in case a panel had paused scrolling
      lenis.scrollTo(target as HTMLElement, { duration: 1.6, force: true });
    };
    document.addEventListener("click", onClick);

    // Panels (the bag) can pause page scrolling while they're open
    const onLock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
    window.addEventListener(SCROLL_LOCK, onLock);

    return () => {
      window.removeEventListener(SCROLL_LOCK, onLock);
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      current = null;
    };
  }, []);

  return null;
}
