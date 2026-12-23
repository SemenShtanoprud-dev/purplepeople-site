"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Media as MediaData, Photo } from "@/lib/content";
import { lockScroll, unlockScroll } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

type Viewer = { photos: Photo[]; index: number };

// Uses the small resized copy when it exists, falls back to the original if it does not.
function Thumb({ photo, alt }: { photo: Photo; alt: string }) {
  return (
    <img
      src={photo.thumb}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={(e) => {
        if (e.currentTarget.src !== photo.full) e.currentTarget.src = photo.full;
      }}
    />
  );
}

export default function Media({ media }: { media: MediaData }) {
  const root = useRef<HTMLElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [viewer, setViewer] = useState<Viewer | null>(null);
  const [bubbleText, setBubbleText] = useState("");

  const [first, ship] = media.albums;

  // A mixed teaser strip: the first photos of every album, interleaved.
  const strip = Array.from({ length: 7 }, (_, i) => media.albums.map((a) => ({ album: a, index: i, photo: a.photos[i] }))).flat().filter((s) => s.photo);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const el = root.current!;
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.utils.toArray<HTMLElement>(".tile").forEach((tile) => {
        // Curtain reveal.
        gsap.fromTo(
          tile,
          { clipPath: "inset(100% 0% 0% 0% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: tile, start: "top 88%", once: true },
          },
        );
        // The picture drifts inside its frame while you scroll.
        const img = tile.querySelector(".tile__img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -7 },
            { yPercent: 7, ease: "none", scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });

      // Photo strip: endless drift that slows down on hover.
      const track = el.querySelector<HTMLElement>(".strip__track");
      if (track) {
        const loop = gsap.to(track, { xPercent: -50, duration: 60, ease: "none", repeat: -1 });
        const stripEl = el.querySelector<HTMLElement>(".strip")!;
        const slow = () => gsap.to(loop, { timeScale: 0.15, duration: 0.6 });
        const fast = () => gsap.to(loop, { timeScale: 1, duration: 0.6 });
        stripEl.addEventListener("pointerenter", slow);
        stripEl.addEventListener("pointerleave", fast);
        cleanups.push(() => {
          stripEl.removeEventListener("pointerenter", slow);
          stripEl.removeEventListener("pointerleave", fast);
          loop.kill();
        });
      }
    }, el);

    // Cursor bubble that follows the mouse over the tiles.
    if (fine && !reduced) {
      const b = bubble.current!;
      const bento = el.querySelector<HTMLElement>(".bento")!;
      const xTo = gsap.quickTo(b, "x", { duration: 0.45, ease: "power3" });
      const yTo = gsap.quickTo(b, "y", { duration: 0.45, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = bento.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
      };
      const over = (e: PointerEvent) => {
        const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
        if (t) setBubbleText(t.dataset.cursor!);
        gsap.to(b, { scale: t ? 1 : 0, duration: 0.4, ease: "back.out(2)", overwrite: "auto" });
      };
      const leave = () => gsap.to(b, { scale: 0, duration: 0.3, overwrite: "auto" });
      bento.addEventListener("pointermove", move);
      bento.addEventListener("pointerover", over);
      bento.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        bento.removeEventListener("pointermove", move);
        bento.removeEventListener("pointerover", over);
        bento.removeEventListener("pointerleave", leave);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const swipe = useRef<{ x: number; y: number } | null>(null);
  const close = useCallback(() => setViewer(null), []);
  const step = useCallback(
    (d: number) => setViewer((v) => (v ? { ...v, index: (v.index + d + v.photos.length) % v.photos.length } : v)),
    [],
  );

  // Viewer: pauses page scroll, keyboard control, preloads the next photo.
  const open = !!viewer;
  const nextFull = viewer ? viewer.photos[(viewer.index + 1) % viewer.photos.length].full : null;
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, close, step]);
  useEffect(() => {
    if (nextFull) new Image().src = nextFull;
  }, [nextFull]);

  const albumTile = (album: typeof first, cls: string) => (
    <button
      className={`tile ${cls}`}
      type="button"
      onClick={() => setViewer({ photos: album.photos, index: 0 })}
      data-cursor="Відкрити"
    >
      <img className="tile__img" src={album.cover} alt={album.title} loading="lazy" decoding="async" />
      <div className="tile__shade" />
      <div className="tile__meta">
        <span className="chip">
          {album.label} · {album.photos.length} фото
        </span>
        <h3>{album.title}</h3>
      </div>
      <span className="tile__arrow" aria-hidden="true">↗</span>
    </button>
  );

  return (
    <section ref={root} className="media" id="media">
      <div className="media__head">
        <span className="eyebrow">Медіа</span>
        <h2>Моменти зі&nbsp;сцени</h2>
      </div>

      <div className="bento">
        <div className="bubble" ref={bubble} aria-hidden="true">
          {bubbleText}
        </div>
        {albumTile(first, "tile--a")}
        {albumTile(ship, "tile--b")}
      </div>

      {strip.length > 0 && (
        <div className="strip" aria-label="Добірка фото з концертів">
          <div className="strip__track">
            {[0, 1].map((k) => (
              <div className="strip__row" key={k} aria-hidden={k === 1}>
                {strip.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    className="strip__item"
                    tabIndex={k === 1 ? -1 : 0}
                    onClick={() => setViewer({ photos: s.album.photos, index: s.index })}
                    aria-label={`${s.album.title}, фото ${s.index + 1}`}
                  >
                    <Thumb photo={s.photo} alt="" />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {viewer && (
        <div
          className="viewer"
          role="dialog"
          aria-modal="true"
          onClick={close}
          onTouchStart={(e) => {
            const t = e.touches[0];
            swipe.current = { x: t.clientX, y: t.clientY };
          }}
          onTouchEnd={(e) => {
            const s = swipe.current;
            swipe.current = null;
            if (!s) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - s.x;
            const dy = t.clientY - s.y;
            // a deliberate horizontal swipe flips the photo
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
          }}
        >
          <button className="viewer__close" type="button" onClick={close} aria-label="Закрити">
            ✕
          </button>
          <button
            className="viewer__nav viewer__nav--prev"
            type="button"
            aria-label="Попереднє фото"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            ←
          </button>
          <img
            key={`${viewer.photos[0].full}-${viewer.index}`}
            className="viewer__img"
            src={viewer.photos[viewer.index].full}
            alt=""
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="viewer__nav viewer__nav--next"
            type="button"
            aria-label="Наступне фото"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            →
          </button>
          <span className="viewer__count">
            {viewer.index + 1} / {viewer.photos.length}
          </span>
        </div>
      )}
    </section>
  );
}
