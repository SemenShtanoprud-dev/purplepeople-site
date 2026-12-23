"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { lockScroll, unlockScroll } from "./SmoothScroll";

const EVENT = "pp:open-lead";

/** Opens the application form from anywhere (hero, contacts …). */
export function openLeadForm() {
  window.dispatchEvent(new Event(EVENT));
}

// +380 63 849 63 49 — formats Ukrainian numbers as you type; other numbers are left as typed.
function formatPhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (!d) return "";
  if (d.startsWith("0")) d = "38" + d;
  else if (d.startsWith("80")) d = "3" + d;
  if (!d.startsWith("380")) return "+" + d.slice(0, 15);
  d = d.slice(0, 12);
  const parts = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean);
  return "+" + parts.join(" ");
}

type Status = "idle" | "sending" | "done" | "error";

export default function LeadForm({ services, phone }: { services: string[]; phone: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<{ name?: string; tel?: string }>({});
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => {
      opener.current = document.activeElement as HTMLElement | null;
      setStatus("idle");
      setErrors({});
      setOpen(true);
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  // Open state: pause page scroll, focus the first field, Esc closes, Tab stays inside the dialog.
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const focusables = () =>
      Array.from(panel.current?.querySelectorAll<HTMLElement>("button, input, select, a[href]") ?? []).filter(
        (el) => !el.hasAttribute("disabled") && el.tabIndex !== -1,
      );
    // On touch screens focusing a field pops the keyboard over the form at once — focus the dialog itself instead.
    const touch = window.matchMedia("(hover: none)").matches;
    const t = window.setTimeout(
      () => (touch ? panel.current?.focus({ preventScroll: true }) : focusables().find((el) => el.tagName === "INPUT")?.focus()),
      80,
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      unlockScroll();
      opener.current?.focus?.();
    };
  }, [open, close]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digits = tel.replace(/\D/g, "");
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Вкажіть, як до вас звертатися";
    if (digits.length < 10 || (digits.startsWith("380") && digits.length !== 12)) next.tel = "Перевірте номер телефону";
    setErrors(next);
    if (next.name || next.tel) {
      (panel.current?.querySelector(next.name ? "#lead-name" : "#lead-tel") as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/lead`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone: tel, service, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      setName("");
      setTel("");
      setService("");
    } catch {
      setStatus("error");
    }
  };

  if (!open) return null;

  return (
    <div
      className="lead"
      data-lenis-prevent
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="lead__panel" role="dialog" aria-modal="true" aria-labelledby="lead-title" ref={panel} tabIndex={-1}>
        <button className="lead__close" type="button" onClick={close} aria-label="Закрити">
          ✕
        </button>

        {status === "done" ? (
          <div className="lead__done" role="status">
            <svg viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="24" />
              <path d="M15 27l8 8 14-16" />
            </svg>
            <h2 id="lead-title">Дякуємо!</h2>
            <p>Ми отримали вашу заявку й передзвонимо найближчим часом.</p>
            <button className="btn" type="button" onClick={close}>
              <span>Закрити</span>
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <span className="eyebrow">Безкоштовне прослуховування</span>
            <h2 id="lead-title">Здійсни мрію</h2>
            <p className="lead__sub">Залиште контакти — передзвонимо й підберемо зручний час для прослуховування-консультації.</p>

            <div className="field">
              <label htmlFor="lead-name">Ім&apos;я</label>
              <input
                id="lead-name"
                name="name"
                autoComplete="given-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "lead-name-err" : undefined}
                maxLength={80}
                placeholder="Анастасія"
              />
              {errors.name && (
                <small id="lead-name-err" className="field__err">
                  {errors.name}
                </small>
              )}
            </div>

            <div className="field">
              <label htmlFor="lead-tel">Телефон</label>
              <input
                id="lead-tel"
                name="tel"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={tel}
                onChange={(e) => setTel(formatPhone(e.target.value))}
                aria-invalid={!!errors.tel}
                aria-describedby={errors.tel ? "lead-tel-err" : undefined}
                placeholder="+380 63 000 00 00"
              />
              {errors.tel && (
                <small id="lead-tel-err" className="field__err">
                  {errors.tel}
                </small>
              )}
            </div>

            <div className="field">
              <label htmlFor="lead-service">Що цікавить</label>
              <select id="lead-service" name="service" value={service} onChange={(e) => setService(e.target.value)}>
                <option value="">Ще не знаю — підкажіть</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* honeypot — hidden from people, bots fill it */}
            <input className="lead__hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            {status === "error" && (
              <p className="lead__error" role="alert">
                Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте:{" "}
                <a href={`tel:${phone}`}>{phone.replace(/(\+380)(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4 $5")}</a>
              </p>
            )}

            <button className="btn btn--lg lead__submit" type="submit" disabled={status === "sending"}>
              <span>{status === "sending" ? "Надсилаємо…" : "Надіслати"}</span>
            </button>
            <p className="lead__legal">Натискаючи «Надіслати», ви погоджуєтесь на обробку контактних даних для зв&apos;язку з вами.</p>
          </form>
        )}
      </div>
    </div>
  );
}
