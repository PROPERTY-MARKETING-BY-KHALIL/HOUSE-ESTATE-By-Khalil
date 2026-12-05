"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { REPRESENTATIVE_LABEL } from "@/data/listings";

// ListingGallery — photo viewing on the listing detail page.
// Pattern set (researched Dec 2026 — WORKFLOW.md §7c): a Zillow-style
// swipeable stage with a full-screen viewer, an Airbnb-style "All photos"
// grid, and a Rightmove/Bayut-style thumbnail strip + position counter.
// One photo or many — the same component renders both; the multi-photo
// controls (arrows, thumbnails, grid) only appear when total > 1.
export default function ListingGallery({
  images,
  title,
  representative,
}: {
  images: string[];
  title: string;
  representative: boolean;
}) {
  const total = images.length;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"single" | "grid">("single");
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchDist = useRef(0);
  const dragFrom = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const lastTap = useRef(0);

  const goTo = useCallback(
    (i: number) => {
      setActive(Math.max(0, Math.min(total - 1, i)));
      setScale(1);
      setPan({ x: 0, y: 0 });
    },
    [total]
  );
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);

  const openAt = (i: number, v: "single" | "grid" = "single") => {
    goTo(i);
    setView(v);
    setOpen(true);
  };
  const close = useCallback(() => {
    setOpen(false);
    setScale(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Keyboard navigation + body scroll lock while the lightbox is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (view === "grid") setView("single");
        else close();
      } else if (view === "single" && e.key === "ArrowLeft") {
        prev();
      } else if (view === "single" && e.key === "ArrowRight") {
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, view, prev, next, close]);

  if (total === 0) return null;

  // ---- touch swipe (stage + lightbox; ignored while zoomed) -------------
  const swipeStart = (x: number) => {
    touchX.current = x;
  };
  const swipeEnd = (x: number) => {
    if (touchX.current === null || scale > 1) return;
    const dx = x - touchX.current;
    touchX.current = null;
    if (dx <= -40) next();
    else if (dx >= 40) prev();
  };

  // ---- zoom: transform-based. Double-tap / double-click toggles 1x<->2x,
  // ---- pinch and mouse-wheel scale (clamped 1-3), drag pans while zoomed.
  const clampScale = (s: number) => Math.max(1, Math.min(3, s));
  const applyScale = (s: number) => {
    const ns = clampScale(s);
    setScale(ns);
    if (ns === 1) setPan({ x: 0, y: 0 });
  };
  const toggleZoom = () => {
    if (scale > 1) {
      setScale(1);
      setPan({ x: 0, y: 0 });
    } else {
      setScale(2);
    }
  };
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      pinchDist.current = Math.hypot(a.x - b.x, a.y - b.y);
      dragFrom.current = null;
    } else if (scale > 1) {
      dragFrom.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    }
    // Double-tap detection for touch (double-click covers the mouse).
    const now = Date.now();
    if (e.pointerType === "touch" && now - lastTap.current < 320) {
      toggleZoom();
      lastTap.current = 0;
    } else {
      lastTap.current = now;
    }
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinchDist.current > 0) {
      const [a, b] = Array.from(pointers.current.values());
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      applyScale(scale * (d / pinchDist.current));
      pinchDist.current = d;
    } else if (dragFrom.current && scale > 1) {
      setPan({
        x: dragFrom.current.panX + (e.clientX - dragFrom.current.x),
        y: dragFrom.current.panY + (e.clientY - dragFrom.current.y),
      });
    }
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchDist.current = 0;
    if (pointers.current.size === 0) dragFrom.current = null;
  };
  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    applyScale(scale - Math.sign(e.deltaY) * 0.25);
  };

  const arrowBtn =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-primary shadow-md transition hover:bg-white disabled:opacity-35";
  const lbArrowBtn =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-30";

  const lightbox =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            className="lb-in fixed inset-0 z-[130] flex flex-col bg-black/95 text-white"
            role="dialog"
            aria-modal="true"
            aria-label={`Photos of ${title}`}
          >
            <div className="flex h-14 shrink-0 items-center justify-between px-3 sm:px-5">
              <span className="text-sm font-semibold tabular-nums" aria-live="polite">
                {view === "grid" ? `All photos (${total})` : `${active + 1} / ${total}`}
              </span>
              <div className="flex items-center gap-2">
                {total > 1 ? (
                  <button
                    type="button"
                    onClick={() => setView(view === "grid" ? "single" : "grid")}
                    aria-label={view === "grid" ? "Back to single photo view" : "View all photos"}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                      <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
                    </svg>
                  </button>
                ) : null}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close photo viewer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl leading-none transition hover:bg-white/20"
                >
                  ×
                </button>
              </div>
            </div>

            {view === "grid" ? (
              <div className="flex-1 overflow-y-auto px-4 pb-8">
                {representative ? (
                  <p className="mx-auto mb-3 max-w-3xl text-sm italic text-white/70">
                    {REPRESENTATIVE_LABEL}
                  </p>
                ) : null}
                <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        goTo(i);
                        setView("single");
                      }}
                      aria-label={`Open photo ${i + 1} of ${total}`}
                      className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white/5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`${title} — photo ${i + 1}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div
                  className="relative flex flex-1 items-center justify-center overflow-hidden"
                  onTouchStart={(e) => swipeStart(e.touches[0].clientX)}
                  onTouchEnd={(e) => swipeEnd(e.changedTouches[0].clientX)}
                >
                  <div
                    className="flex h-full w-full items-center justify-center overflow-hidden"
                    style={{ touchAction: scale > 1 ? "none" : "pan-y" }}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    onDoubleClick={toggleZoom}
                    onWheel={onWheel}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={images[active]}
                      alt={`${title} — photo ${active + 1} of ${total}`}
                      draggable={false}
                      className="max-h-full max-w-full select-none object-contain"
                      style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                      }}
                      loading="lazy"
                    />
                  </div>
                  {total > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={prev}
                        disabled={active === 0}
                        aria-label="Previous photo"
                        className={`${lbArrowBtn} absolute left-3 top-1/2 -translate-y-1/2`}
                      >
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                          <path d="M15 5l-7 7 7 7" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        disabled={active === total - 1}
                        aria-label="Next photo"
                        className={`${lbArrowBtn} absolute right-3 top-1/2 -translate-y-1/2`}
                      >
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </>
                  ) : null}
                </div>
                <div className="shrink-0 px-4 pb-4 pt-2">
                  {representative ? (
                    <p className="text-center text-xs italic text-white/70">
                      {REPRESENTATIVE_LABEL}
                    </p>
                  ) : null}
                  <p className="mt-1 text-center text-xs text-white/60">
                    {scale > 1
                      ? "Drag to pan · double-tap to reset zoom"
                      : total > 1
                        ? "Swipe or use the arrows · double-tap to zoom"
                        : "Double-tap or scroll to zoom"}
                  </p>
                  {total > 1 ? (
                    <div className="mt-3 flex justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
                      {images.map((src, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => goTo(i)}
                          aria-label={`Go to photo ${i + 1}`}
                          aria-current={i === active}
                          className={`h-14 w-[74px] shrink-0 overflow-hidden rounded-md ${
                            i === active ? "ring-2 ring-accent" : "opacity-60 hover:opacity-100"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </>
            )}
          </div>,
          document.body
        )
      : null;

  return (
    <div>
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-xl bg-paper sm:aspect-[16/10]"
        onTouchStart={(e) => swipeStart(e.touches[0].clientX)}
        onTouchEnd={(e) => swipeEnd(e.changedTouches[0].clientX)}
      >
        <button
          type="button"
          onClick={() => openAt(active)}
          aria-label={
            total > 1
              ? `View photo ${active + 1} of ${total} full screen`
              : "View photo full screen"
          }
          className="group block h-full w-full cursor-zoom-in"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[active]}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            draggable={false}
          />
        </button>
        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={prev}
              disabled={active === 0}
              aria-label="Previous photo"
              className={`${arrowBtn} absolute left-3 top-1/2 -translate-y-1/2`}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              disabled={active === total - 1}
              aria-label="Next photo"
              className={`${arrowBtn} absolute right-3 top-1/2 -translate-y-1/2`}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => openAt(active, "grid")}
              className="absolute bottom-3 left-3 flex min-h-[30px] items-center gap-1.5 rounded-md bg-white/95 px-[9px] py-[5px] text-[11px] font-bold text-primary shadow-md transition hover:bg-white"
            >
              <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
                <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
              </svg>
              All photos
            </button>
          </>
        ) : null}
        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold text-white">
          {total > 1 ? (
            <>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                <circle cx="12" cy="13" r="3.2" />
              </svg>
              {active + 1} / {total}
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
              </svg>
              View photo
            </>
          )}
        </span>
      </div>
      {representative ? (
        <p className="mt-2 text-sm italic text-muted">{REPRESENTATIVE_LABEL}</p>
      ) : null}
      {total > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Property photos">
          {images.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1} of ${total}`}
              aria-current={i === active}
              className={`h-[54px] w-[72px] shrink-0 overflow-hidden rounded-md ${
                i === active
                  ? "ring-2 ring-accent ring-offset-1"
                  : "opacity-75 transition hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      ) : null}
      {lightbox}
    </div>
  );
}
