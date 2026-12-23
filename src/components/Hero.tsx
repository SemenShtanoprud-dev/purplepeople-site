"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AuroraBackground from "./AuroraBackground";
import { lockScroll, unlockScroll } from "./SmoothScroll";
import { openLeadForm } from "./LeadForm";

gsap.registerPlugin(ScrollTrigger);

const WORDS = ["PURPLE", "PEOPLE"];

export default function Hero({ tagline, cta }: { tagline: string; cta: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const title = root.current!.querySelector<HTMLElement>(".hero__title")!;
    const letters = gsap.utils.toArray<HTMLElement>(".hero__letter", root.current);

    // --- cursor effect: cheap, batched once per frame, and only after the intro ---
    const setters = letters.map((el) => ({
      x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" }),
    }));
    // Letter centres in the title's own (untransformed) layout space — read once, not per event.
    let centres: { cx: number; cy: number }[] = [];
    const measure = () => {
      centres = letters.map((el) => ({
        cx: el.offsetLeft + el.offsetWidth / 2,
        cy: el.offsetTop + el.offsetHeight / 2,
      }));
    };
    const pointer = { x: 0, y: 0, active: false };
    let enabled = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // a finger scrolling the page must not push the letters around
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      setters.forEach((s) => (s.x(0), s.y(0)));
    };
    const frame = () => {
      if (!enabled || !pointer.active) return;
      const r = title.getBoundingClientRect(); // one layout read per frame
      const k = r.width / (title.offsetWidth || 1);
      for (let i = 0; i < letters.length; i++) {
        const dx = pointer.x - (r.left + centres[i].cx * k);
        const dy = pointer.y - (r.top + centres[i].cy * k);
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / 320);
        setters[i].x(-dx * near * 0.18);
        setters[i].y(-dy * near * 0.12);
      }
    };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    gsap.ticker.add(frame);

    // --- intro (scroll is paused while the letters land) ---
    lockScroll();
    let scrub: gsap.core.Tween | undefined;
    const startScrollEffects = () => {
      enabled = true;
      unlockScroll();
      scrub = gsap.to(title, {
        yPercent: -22,
        scale: 0.92,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    };

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(".hero__letter", { yPercent: 115, rotate: 8, duration: 1.4, stagger: 0.045 })
        .from(".hero__tag", { opacity: 0, y: 24, duration: 1 }, "-=0.9")
        // fromTo (explicit end values): .from() would read the current computed opacity as its target.
        .fromTo(".hero__cta", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" }, "-=0.8")
        .from(".hero__scroll", { opacity: 0, duration: 1 }, "-=0.6")
        .call(startScrollEffects, undefined, 1.7);
    }, root);

    return () => {
      enabled = false;
      gsap.ticker.remove(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      scrub?.scrollTrigger?.kill();
      scrub?.kill();
      ctx.revert();
      unlockScroll();
    };
  }, []);

  return (
    <section ref={root} className="hero" id="top">
      <AuroraBackground />
      <h1 className="hero__title" aria-label="Purple People">
        {WORDS.map((w) => (
          <span className="hero__word" key={w} aria-hidden="true">
            {w.split("").map((ch, i) => (
              <span className="hero__mask" key={i}>
                <span className="hero__letter">{ch}</span>
              </span>
            ))}
          </span>
        ))}
      </h1>
      <p className="hero__tag">{tagline}</p>
      <button className="hero__cta btn" type="button" onClick={openLeadForm}>
        <span>{cta}</span>
      </button>
      <div className="hero__scroll" aria-hidden="true">
        <i />
      </div>
    </section>
  );
}
