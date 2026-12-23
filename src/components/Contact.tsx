"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SiteContent } from "@/lib/content";
import { openLeadForm } from "./LeadForm";

gsap.registerPlugin(ScrollTrigger);

export default function Contact({ c, cta }: { c: SiteContent["contacts"]; cta: string }) {
  const root = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".contact__phone span", {
        yPercent: 110,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.03,
        scrollTrigger: { trigger: ".contact__phone", start: "top 85%" },
      });
    }, root);

    // Magnetic button.
    const b = btn.current!;
    const xTo = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = b.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    b.addEventListener("pointermove", move);
    b.addEventListener("pointerleave", leave);
    return () => {
      ctx.revert();
      b.removeEventListener("pointermove", move);
      b.removeEventListener("pointerleave", leave);
    };
  }, []);

  const pretty = c.phone.replace(/(\+380)(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4 $5");

  return (
    <section ref={root} className="contact" id="contact">
      <span className="eyebrow">Контакти</span>
      <h2>Залишились питання?</h2>
      <a className="contact__phone" href={`tel:${c.phone}`} aria-label={pretty}>
        {pretty.split("").map((ch, i) => (
          <i className="contact__mask" key={i} aria-hidden="true">
            <span>{ch === " " ? "\u00A0" : ch}</span>
          </i>
        ))}
      </a>
      <p className="contact__sub">Telegram · Viber · WhatsApp — безкоштовне прослуховування-консультація</p>
      <button ref={btn} className="btn btn--lg" type="button" onClick={openLeadForm}>
        <span>{cta}</span>
      </button>
      <div className="contact__grid">
        <div>
          <small>Адреса</small>
          {c.city}, {c.address}
          <br />
          {c.office}
          <br />
          {c.metro}
        </div>
        <div>
          <small>Пошта</small>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </div>
        <div>
          <small>Соцмережі</small>
          <a href={c.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <br />
          <a href={c.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
    </section>
  );
}
