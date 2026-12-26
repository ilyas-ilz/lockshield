"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { Reveal } from "@/components/frontend/Reveal";
import { serviceIcon, serviceImage } from "@/components/frontend/serviceMeta";
import { cn } from "@/lib/utils";

export interface ExpandingService {
  title: string;
  slug: string;
  summary: string;
}

const EXPAND_FLEX = 3.1;
const DURATION = 0.9;

/**
 * True horizontal expanding-card accordion (desktop lg+).
 * GSAP animates real flex-grow (layout width changes, neighbours compress).
 * Smoothness notes:
 * - Tween fires imperatively on hover (no useEffect-after-paint lag).
 * - expo.out over 0.9s: fast take-off, long buttery settle (power3 felt abrupt).
 * - Inner image/text use transform+opacity only (GPU), never layout.
 * - Cards memoized so hover re-render doesn't remount <Image>.
 */
const DesktopCard = React.memo(function DesktopCard({
  service,
  isActive,
  dimmed,
  registerRef,
  onPointerMove,
  onFocusActivate,
  onTap,
}: {
  service: ExpandingService;
  isActive: boolean;
  dimmed: boolean;
  registerRef: (el: HTMLAnchorElement | null) => void;
  onPointerMove: (e: React.MouseEvent) => void;
  onFocusActivate: () => void;
  onTap: (e: React.MouseEvent) => void;
}) {
  const Icon = serviceIcon(service.slug);
  return (
    <Link
      href={`/services/${service.slug}`}
      role="listitem"
      ref={registerRef}
      onMouseMove={onPointerMove}
      onFocus={onFocusActivate}
      onClick={onTap}
      aria-label={`${service.title} — view service`}
      className={cn(
        "group relative block h-[520px] min-w-0 translate-z-0 overflow-hidden rounded-2xl border bg-navy will-change-[flex-grow]",
        isActive
          ? "border-brand-500 shadow-[0_28px_70px_rgba(224,27,36,0.30)]"
          : "border-[var(--marketing-line)]"
      )}
      style={{
        flexGrow: 1,
        flexBasis: 0,
        flexShrink: 1,
        opacity: dimmed ? 0.9 : 1,
        // No box-shadow transition: animating a 70px blur shadow while
        // flex-grow resizes the card forces full repaint every frame and
        // was the main hover stutter. Shadow swaps instantly instead.
        transition: "opacity 0.4s ease, border-color 0.4s ease",
      }}
    >
      {/* Image — transform-only settle, GPU promoted */}
      <span className="absolute inset-0 block overflow-hidden bg-gradient-to-t from-[#0b1020] to-navy" aria-hidden>
        <Image
          src={serviceImage(service.slug)}
          alt=""
          aria-hidden
          fill
          decoding="async"
          loading="eager"
          fetchPriority="low"
          sizes="(min-width: 1280px) 30vw, 25vw"
          className={cn(
            "object-cover object-center will-change-transform [transform:translateZ(0)] transition-transform duration-[1200ms] ease-out",
            isActive ? "scale-100" : "scale-[1.12]"
          )}
        />
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 bg-gradient-to-t from-[#0b1020] via-[#0b1020]/45 to-transparent transition-opacity duration-500",
          isActive ? "opacity-100" : "opacity-100"
        )}
      />
      {/* Extra dim for collapsed cards so vertical label pops like reference */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 bg-[#0b1020]/45 transition-opacity duration-500",
          isActive ? "opacity-0" : "opacity-100"
        )}
      />

      {/* Collapsed strip content — vertical title only (no description).
          Exit instantly when card starts opening.
          Re-enter only near the end of shrink so it doesn't
          pop in while width is still animating. */}
      <span
        aria-hidden={isActive}
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-4 p-4 will-change-[opacity,transform] [transform:translateZ(0)]",
          isActive
            ? "pointer-events-none -translate-y-2 opacity-0 transition-[opacity,transform] duration-150 ease-in"
            : "translate-y-0 opacity-100 transition-[opacity,transform] delay-[550ms] duration-[450ms] ease-out"
        )}
      >
        <span className="font-tech block rotate-180 text-[13px] font-bold uppercase tracking-[0.22em] text-white/90 [writing-mode:vertical-rl]">
          {service.title}
        </span>
      </span>

      {/* Expanded content — fixed width so text never reflows/squishes.
          OPEN: card widens first, text fades/slides up after (380ms delay).
          CLOSE: text fades/drops first (160ms, no delay) BEFORE the
          flex shrink starts (JS delays shrink by 140ms) — so the
          description is already gone while collapsing, no linger/squish. */}
      <span
        aria-hidden={!isActive}
        className={cn(
          "absolute bottom-0 left-0 block w-[340px] max-w-[88%] p-7 will-change-[opacity,transform] [transform:translateZ(0)]",
          isActive
            ? "translate-y-0 opacity-100 transition-[opacity,transform] delay-[380ms] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "pointer-events-none translate-y-2 opacity-0 transition-[opacity,transform] duration-150 ease-in"
        )}
      >
        <span className="flex size-12 items-center justify-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-500/40">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="font-tech mt-4 block text-[13px] font-semibold uppercase tracking-[0.22em] text-brand-400">
          Specialized solutions
        </span>
        <span className="font-tech mt-1 block text-2xl font-bold uppercase leading-[1.05] tracking-tight text-white">
          {service.title}
        </span>
        <span className="mt-3 block text-sm leading-relaxed text-white/75">{service.summary}</span>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-400">
          Learn More
          <span className="flex size-7 items-center justify-center rounded-full bg-brand-500 text-white">
            <ArrowRight className="size-3.5" aria-hidden />
          </span>
        </span>
      </span>

      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-2xl ring-1 transition-opacity duration-500",
          isActive ? "opacity-100 ring-brand-500" : "opacity-0 ring-transparent"
        )}
      />
    </Link>
  );
});

export function ServicesExpandingGrid({ services }: { services: ExpandingService[] }) {
  const [active, setActive] = React.useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState<number | null>(0);
  const cardRefs = React.useRef<Array<HTMLAnchorElement | null>>([]);
  const activeRef = React.useRef<number | null>(null);
  const reduced = React.useRef(false);
  const mountedAt = React.useRef(0);
  // Scroll-aware hover: scrolling slides cards under a stationary cursor,
  // firing mouseenter/mousemove with no real pointer movement — the card
  // expanded and neighbours compressed = the scroll flinch. Track the
  // scrolling window (scroll/wheel + 200ms settle) and the last real
  // pointer position; activation requires actual pointer movement while
  // not scrolling (see handlePointerMove).
  const scrollingRef = React.useRef(false);
  const scrollSettleTimer = React.useRef<number | undefined>(undefined);
  const lastPointer = React.useRef<{ x: number; y: number } | null>(null);
  const desktopRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    mountedAt.current = performance.now();
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const markScrolling = () => {
      scrollingRef.current = true;
      window.clearTimeout(scrollSettleTimer.current);
      scrollSettleTimer.current = window.setTimeout(() => {
        scrollingRef.current = false;
      }, 200);
    };
    window.addEventListener("scroll", markScrolling, { passive: true });
    window.addEventListener("wheel", markScrolling, { passive: true });
    return () => {
      window.removeEventListener("scroll", markScrolling);
      window.removeEventListener("wheel", markScrolling);
      window.clearTimeout(scrollSettleTimer.current);
    };
  }, []);

  React.useEffect(() => {
    // Hover tween timing must not depend on SmoothScroll having run
    // (it is skipped on touch-only devices): default GSAP lag smoothing
    // makes the flex tween jump after any dropped frame.
    gsap.ticker.lagSmoothing(0);
  }, []);

  // Imperative tween — runs the same frame as hover, no render-then-effect lag.
  // Close choreography: outgoing card's description fades in 150ms (CSS, no delay),
  // its flex shrink is delayed 140ms so text is gone BEFORE width collapses.
  // Open choreography: incoming card widens immediately, its text appears
  // after 380ms delay (CSS) once width is mostly open.
  const tweenTo = React.useCallback((next: number | null) => {
    // First-load flinch guard: a cursor parked over the section (or scroll
    // restoration landing on it) fires mouseenter during hydration and the
    // card expands before the user has moved — looks like a layout bug.
    // Ignore activations for the first 600ms; real hover after that is
    // unchanged. SSR/initial flex-grow stays a stable equal 1 for all cards.
    if (next !== null && mountedAt.current && performance.now() - mountedAt.current < 600) return;
    const prev = activeRef.current;
    if (prev === next) return;
    activeRef.current = next;
    setActive(next);
    const cards = cardRefs.current.filter(Boolean) as HTMLAnchorElement[];
    if (cards.length === 0) return;
    if (reduced.current) {
      cards.forEach((el, i) => {
        gsap.set(el, { flexGrow: next === null ? 1 : next === i ? EXPAND_FLEX : 1 });
      });
      return;
    }
    cards.forEach((el, i) => {
      const isExpanding = next !== null && next === i;
      const isShrinkingOutgoing = i === prev && prev !== null && next !== prev;
      gsap.to(el, {
        flexGrow: next === null ? 1 : next === i ? EXPAND_FLEX : 1,
        duration: DURATION,
        ease: "expo.out",
        delay: isExpanding ? 0 : isShrinkingOutgoing ? 0.14 : 0,
        overwrite: "auto",
      });
    });
  }, []);

  // Activation gate: only a real pointer move, after scrolling settled.
  // Synthetic mousemove from content sliding under a parked cursor has
  // unchanged clientX/Y and/or arrives while scrollingRef is true.
  const handlePointerMove = React.useCallback(
    (idx: number, e: React.MouseEvent) => {
      const prev = lastPointer.current;
      lastPointer.current = { x: e.clientX, y: e.clientY };
      if (scrollingRef.current) return;
      if (prev && prev.x === e.clientX && prev.y === e.clientY) return;
      tweenTo(idx);
    },
    [tweenTo]
  );

  // Collapse on leave, but not when scrolling slides the row away from a
  // parked cursor (that collapse is the same flinch). If leave was
  // suppressed, the next real pointer move outside the row collapses it.
  const handleMouseLeave = React.useCallback(() => {
    if (scrollingRef.current) return;
    tweenTo(null);
  }, [tweenTo]);

  React.useEffect(() => {
    const onWindowMove = (e: MouseEvent) => {
      const prev = lastPointer.current;
      lastPointer.current = { x: e.clientX, y: e.clientY };
      if (scrollingRef.current || activeRef.current === null) return;
      if (prev && prev.x === e.clientX && prev.y === e.clientY) return;
      const rect = desktopRef.current?.getBoundingClientRect();
      if (!rect) return;
      const outside =
        e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
      if (outside) tweenTo(null);
    };
    window.addEventListener("mousemove", onWindowMove, { passive: true });
    return () => window.removeEventListener("mousemove", onWindowMove);
  }, [tweenTo]);

  const isTouchDevice = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  return (
    <>
      {/* Mobile / tablet: stacked tap accordion */}
      <div className="flex flex-col gap-3 sm:gap-4 lg:hidden">
        {services.map((service, idx) => {
          const Icon = serviceIcon(service.slug);
          const open = mobileOpen === idx;
          return (
            <Reveal key={service.slug || idx} delayMs={(idx % 4) * 60}>
              <div
                className={cn(
                  "overflow-hidden rounded-3xl border bg-navy transition-colors duration-300",
                  open ? "border-brand-500/60 shadow-[0_20px_50px_rgba(224,27,36,0.22)]" : "border-[var(--marketing-line)]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setMobileOpen(open ? null : idx)}
                  aria-expanded={open}
                  className="relative block h-52 w-full cursor-pointer overflow-hidden text-left sm:h-60"
                >
                  <Image
                    src={serviceImage(service.slug)}
                    alt=""
                    aria-hidden
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                  <span className="absolute bottom-0 inset-x-0 flex items-end gap-3 p-5">
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                        open ? "bg-brand-500 text-white" : "bg-white/15 text-white backdrop-blur-sm"
                      )}
                    >
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-tech text-sm font-bold uppercase leading-snug tracking-wide text-white">
                      {service.title}
                    </span>
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 [transition-timing-function:var(--ease-brand)]",
                    open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-3 bg-white p-5">
                      <p className="text-sm leading-relaxed text-ink/65">{service.summary}</p>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-500"
                      >
                        Learn More <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Desktop: GSAP flex-grow accordion — fixed total width, cards compress */}
      <div
        ref={desktopRef}
        className="hidden lg:flex lg:items-stretch lg:gap-3"
        onMouseLeave={handleMouseLeave}
        role="list"
      >
        {services.map((service, idx) => (
          <DesktopCard
            key={service.slug || idx}
            service={service}
            isActive={active === idx}
            dimmed={active !== null && active !== idx}
            registerRef={(el) => {
              cardRefs.current[idx] = el;
            }}
            onPointerMove={(e) => handlePointerMove(idx, e)}
            onFocusActivate={() => tweenTo(idx)}
            onTap={(e) => {
              if (isTouchDevice() && activeRef.current !== idx) {
                e.preventDefault();
                tweenTo(idx);
              }
            }}
          />
        ))}
      </div>
    </>
  );
}
