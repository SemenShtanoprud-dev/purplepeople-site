"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let locked = false;

// Used by the hero: scrolling is paused for the first moment of the intro so that
// the intro, the scroll scrub and the cursor effect never fight over the same elements.
export function lockScroll() {
  locked = true;
  document.documentElement.classList.add("intro-lock");
  lenis?.stop();
}
export function unlockScroll() {
  locked = false;
  document.documentElement.classList.remove("intro-lock");
  lenis?.start();
}

// Lenis drives the scroll, GSAP's ticker drives Lenis, ScrollTrigger reads Lenis.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    lenis = instance;
    if (locked) instance.stop();
    instance.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => instance.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href")!);
      if (!target) return;
      e.preventDefault();
      // On phones the fixed header is ~68px tall: stop a little short so a section's eyebrow isn't hidden under it.
      const offset = a.getAttribute("href") !== "#top" && window.matchMedia("(max-width: 720px)").matches ? -40 : 0;
      instance.scrollTo(target as HTMLElement, { duration: 1.6, offset });
    };
    document.addEventListener("click", onAnchor);

    return () => {
      document.removeEventListener("click", onAnchor);
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
