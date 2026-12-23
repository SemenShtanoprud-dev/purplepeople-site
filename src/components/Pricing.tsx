"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PriceGroup } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export default function Pricing({ single, groups }: { single: number; groups: PriceGroup[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".price__big", {
        yPercent: 100,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".price__big", start: "top 85%" },
      });
      gsap.from(".plan", {
        opacity: 0,
        y: 60,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".plans", start: "top 80%" },
      });
      // Count the single-lesson price up when it appears.
      const num = { v: 0 };
      gsap.to(num, {
        v: single,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          const el = document.querySelector<HTMLElement>(".price__num");
          if (el) el.textContent = Math.round(num.v).toString();
        },
        scrollTrigger: { trigger: ".price__big", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, [single]);

  return (
    <section ref={root} className="price" id="price">
      <span className="eyebrow">Ціни</span>
      <div className="price__single">
        <span>Разове індивідуальне заняття</span>
        <div className="price__mask">
          <strong className="price__big">
            <span className="price__num">{single}</span> грн
          </strong>
        </div>
      </div>
      <div className="plans">
        {groups.map((g) => (
          <div className="plan" key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.rows.map((r) => (
                <li key={r.lessons}>
                  <span>{r.lessons} занять</span>
                  <b>{r.price} грн</b>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
