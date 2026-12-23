"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Soft violet/pink "nebulae" behind everything below the hero. They are plain radial gradients
// (no blur filters), drift on their own and shift with the scroll, so the page never feels flat.
export default function Backdrop() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const trigger = { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 1.4 };
      gsap.to(".bg__a", { yPercent: 38, xPercent: -10, ease: "none", scrollTrigger: trigger });
      gsap.to(".bg__b", { yPercent: -45, xPercent: 12, ease: "none", scrollTrigger: trigger });
      gsap.to(".bg__c", { yPercent: 30, xPercent: 14, ease: "none", scrollTrigger: trigger });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg" ref={root} aria-hidden="true">
      <i className="bg__a" />
      <i className="bg__b" />
      <i className="bg__c" />
    </div>
  );
}
