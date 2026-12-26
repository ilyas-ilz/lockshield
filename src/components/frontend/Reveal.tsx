"use client";

import * as React from "react";
import { useInView } from "@/lib/hooks/useInView";
import { cn } from "@/lib/utils";

export type RevealVariant = "fade-up" | "fade-left" | "fade-right" | "scale" | "clip";

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  /** Optional stagger, in ms - mirrors the legacy site's 80ms sibling stagger. */
  delayMs?: number;
  as?: "div" | "li";
  /**
   * Motion variant. Defaults to "fade-up" (legacy behaviour) so every
   * existing <Reveal delayMs> call site keeps working unchanged.
   * Use sparingly — not every block on the page should animate.
   */
  variant?: RevealVariant;
}

/**
 * Scroll-reveal wrapper — React equivalent of the legacy `.reveal` class.
 * IntersectionObserver toggles `.in`; the actual motion lives in
 * globals.css per-variant. Respects prefers-reduced-motion via CSS.
 */
export function Reveal({ children, className, delayMs, as = "div", variant = "fade-up", style, ...rest }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  // First-load flinch fix: SSR renders .reveal hidden (opacity 0, offset).
  // If the block is already inside the viewport when JS hydrates (services
  // head peeking under the hero sheet), the IntersectionObserver then
  // animates it rising into place — reads as a bug/flash on open. Detect
  // that synchronously before paint and show it instantly instead; blocks
  // genuinely below the fold keep the normal scroll reveal.
  const [instant, setInstant] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) setInstant(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const shown = inView || instant;

  return React.createElement(
    as,
    {
      ref,
      className: cn("reveal", `reveal-${variant}`, shown && "in", instant && "reveal-instant", className),
      style: delayMs && !instant ? { ...style, transitionDelay: `${delayMs}ms` } : style,
      ...rest,
    },
    children
  );
}
