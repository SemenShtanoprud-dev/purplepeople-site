"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SiteContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const BARS = Array.from({ length: 34 }, (_, i) => ({
  h: +(0.22 + 0.78 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))).toFixed(2),
  d: -(i * 0.11).toFixed(2),
}));

export default function About({ about }: { about: SiteContent["about"] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Headline lights up word by word as you scroll through it.
      gsap.from(".about__word", {
        opacity: 0.12,
        ease: "none",
        stagger: 0.12,
        scrollTrigger: { trigger: ".about__headline", start: "top 82%", end: "bottom 42%", scrub: true },
      });
      gsap.from(".about__card", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".about__card", start: "top 88%" },
      });
      gsap.set(".fact", { opacity: 0, y: 60 });
      ScrollTrigger.batch(".fact", {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }),
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const glow = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={root} className="about" id="about">
      <span className="eyebrow">Про нас</span>
      <div className="about__top">
        <h2 className="about__headline" aria-label={about.headline}>
          {about.headline.split(" ").map((w, i) => (
            <span className="about__word" key={i} aria-hidden="true">
              {w}
            </span>
          ))}
        </h2>

        <aside className="about__card">
          <div className="about__head">
            <div className={`about__photo${about.founder.photo ? "" : " about__photo--mono"}`}>
              {about.founder.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={about.founder.photo} alt={about.founder.name} />
              ) : (
                <span aria-hidden="true">{about.founder.name.split(" ").map((w) => w[0]).join("")}</span>
              )}
            </div>
            <div className="about__eq" aria-hidden="true">
              {BARS.map((b, i) => (
                <i key={i} style={{ "--h": b.h, "--d": `${b.d}s` } as React.CSSProperties} />
              ))}
            </div>
          </div>
          <h3 className="about__name">{about.founder.name}</h3>
          <ul className="about__roles">
            {about.founder.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="about__note">{about.founder.note}</p>
        </aside>
      </div>

      <div className="facts">
        {about.facts.map((f) => (
          <article className="fact" key={f.big} onPointerMove={glow}>
            <span className="fact__label">{f.label}</span>
            <strong className="fact__big">{f.big}</strong>
            <p className="fact__text">{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
