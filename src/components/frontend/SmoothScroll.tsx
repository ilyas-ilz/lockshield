"use client";

import * as React from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis + ScrollTrigger foundation for the public marketing site.
 * - Buttery smooth wheel scroll (Lenis) synced to GSAP ticker
 * - Skipped entirely under prefers-reduced-motion
 * - Scoped to public layout only — admin keeps native scroll
 */
export function SmoothScroll() {
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Mobile/touch: native scroll is GPU-accelerated and lag-free; Lenis +
    // GSAP ticker on every touch frame was a main mobile jank source.
    // Touchscreen laptops report pointer:coarse as primary but still have a
    // fine pointer (mouse/trackpad) — those are desktop, keep Lenis there.
    // Only true touch-only devices (no fine pointer at all) skip it.
    const touchOnly = window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(any-pointer: fine)").matches;
    if (touchOnly || window.innerWidth < 1024) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Anchor links (footer / nav #ids) should glide via Lenis, not jump.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -90 });
    };
    document.addEventListener("click", onClick);

    // Refresh recalculates scrub positions; doing it on load while the
    // user already started scrolling jumps hero parallax mid-gesture.
    const refresh = () => { if (window.scrollY < 4) ScrollTrigger.refresh(); };
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
