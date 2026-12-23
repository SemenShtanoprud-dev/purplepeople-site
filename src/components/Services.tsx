"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Service } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

// Vertical scroll is converted into a horizontal journey through the services.
export default function Services({ items }: { items: Service[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          // Pin when the block is centred in the viewport (or at the top if it is taller than the screen),
          // so the section only takes the space its content needs — no empty gap before it.
          start: () => (root.current!.offsetHeight < window.innerHeight ? "center center" : "top top"),
          scrub: 0.6,
          end: () => "+=" + dist(),
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // Cards tilt in as they enter from the right edge.
      gsap.utils.toArray<HTMLElement>(".svc").forEach((card) => {
        gsap.from(card, {
          rotateY: -28,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 55%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="services" id="services">
      <div className="services__head">
        <span className="eyebrow">Послуги</span>
        <h2>Що ми&nbsp;робимо</h2>
      </div>
      <div className="services__track" ref={track}>
        {items.map((s, i) => (
          <article className="svc" key={s.id}>
            <span className="svc__n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
