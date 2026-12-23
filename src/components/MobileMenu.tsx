"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { lockScroll, unlockScroll } from "./SmoothScroll";
import { openLeadForm } from "./LeadForm";

type Props = {
  links: readonly (readonly [string, string])[];
  cta: string;
  phone: string;
};

// Full-screen menu for phones. The links are the same anchors as the desktop nav.
export default function MobileMenu({ links, cta, phone }: Props) {
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    unlockScroll();
    if (restoreFocus) burger.current?.focus();
  }, []);

  const toggle = () => {
    if (open) return close(false);
    setOpen(true);
    lockScroll();
    // wait for the panel to become visible before moving focus into it
    requestAnimationFrame(() => firstLink.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    // leaving the phone layout (rotation, resize) must not leave the page locked
    const mq = window.matchMedia("(min-width: 721px)");
    const onMq = () => mq.matches && close(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  const tel = phone.replace(/[^\d+]/g, "");
  // +380638496349 → +380 63 849 63 49 (other formats are shown as given)
  const pretty = tel.replace(/^\+(380)(\d{2})(\d{3})(\d{2})(\d{2})$/, "+$1 $2 $3 $4 $5");

  return (
    <>
      <button
        ref={burger}
        type="button"
        className="burger"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Закрити меню" : "Відкрити меню"}
        onClick={toggle}
      >
        <i />
        <i />
      </button>

      <div id="mobile-menu" className="menu" data-open={open} inert={!open} data-lenis-prevent>
        <nav className="menu__links" aria-label="Меню">
          {links.map(([href, label], i) => (
            <a
              key={href}
              href={href}
              ref={i === 0 ? firstLink : undefined}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => close(false)}
            >
              <small>{String(i + 1).padStart(2, "0")}</small>
              {label}
            </a>
          ))}
        </nav>
        <div className="menu__foot" style={{ "--i": links.length } as React.CSSProperties}>
          <button
            type="button"
            className="btn menu__cta"
            onClick={() => {
              close(false);
              openLeadForm();
            }}
          >
            <span>{cta}</span>
          </button>
          <a href={`tel:${tel}`} className="menu__phone">
            {pretty}
          </a>
        </div>
      </div>
    </>
  );
}
