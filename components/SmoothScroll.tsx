"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;

/** Smoothly scroll to an element id (falls back to native scrolling). */
export function scrollToId(id: string) {
  if (id === "top") {
    if (instance) instance.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  if (instance) instance.scrollTo(el, { offset: -96 });
  else el.scrollIntoView({ behavior: "smooth" });
  return true;
}

/**
 * Site-wide inertial smooth scrolling (Lenis).
 * Respects prefers-reduced-motion and leaves native touch scrolling alone.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      anchors: { offset: -96 },
      autoRaf: true,
    });
    instance = lenis;

    return () => {
      instance = null;
      lenis.destroy();
    };
  }, []);

  return null;
}
