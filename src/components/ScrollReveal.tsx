"use client";

import { useEffect } from "react";

/**
 * Reveals `.reveal` elements as they scroll into view (adds `.is-visible`).
 *
 * Elements are visible unless this component arms them (below-the-fold
 * elements only); an armed element that is never revealed would show up as a
 * *blank gap*. Anchor-link navigation jumps past
 * whole sections, and an IntersectionObserver alone can miss elements that go
 * straight from below-viewport to above-viewport. So we pair the observer
 * (for nice staggered entrances) with a scroll "sweep" that guarantees any
 * element at or above the viewport is revealed — nothing can stay hidden.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (els.length === 0) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const reveal = (el: HTMLElement) => el.classList.add("is-visible");

    // Elements are visible by default (see .reveal in globals.css). Arm only
    // the ones that start below the viewport, so what is on screen at load
    // never flickers and nothing is hidden without JavaScript.
    const fold = window.innerHeight * 0.92;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top >= fold) el.classList.add("reveal-armed");
      else reveal(el);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          // Reveal on entry, or if it has already passed above the viewport.
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            reveal(el);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));

    // Safety net: reveal anything at/above the viewport on load and on scroll,
    // so jumped-over sections can never stay blank.
    const sweep = () => {
      let remaining = false;
      for (const el of els) {
        if (el.classList.contains("is-visible")) continue;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
          reveal(el);
          io.unobserve(el);
        } else {
          remaining = true;
        }
      }
      if (!remaining) window.removeEventListener("scroll", sweep);
    };
    sweep();
    window.addEventListener("scroll", sweep, { passive: true });

    // Printing never scrolls: show everything first.
    const revealAll = () => els.forEach(reveal);
    window.addEventListener("beforeprint", revealAll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", sweep);
      window.removeEventListener("beforeprint", revealAll);
    };
  }, []);

  return null;
}
