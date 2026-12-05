"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { site } from "@/data/site";
import { logoHorizontal, logoIcon } from "@/data/branding";
import { useFavourites } from "@/components/useFavourites";

const NAV = [
  { href: "/projects", label: "Buy" },
  { href: "/sell", label: "Sell" },
  { href: "/projects", label: "Projects" },
  { href: "/rate-list", label: "Rate List" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { favourites } = useFavourites();
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Assalam-o-Alaikum, I want to book a visit."
  )}`;
  useEffect(() => {
    setMounted(true);
  }, []);
  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open ]);
  // The drawer is portalled to <body>: inside the sticky header it would be
  // trapped in the header's stacking context (z-50) and the chat launcher
  // (z-[60]) and sticky bottom bar (z-50) painted OVER it. At body level its
  // own z-[110]/z-[120] wins over both, so nothing floats on top of it and
  // its CTA block is never hidden under the bottom bar.
  const drawer = (
    <>
      <div
        className={`fixed inset-0 z-[110] bg-black/50 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 z-[120] flex h-[100dvh] w-[70vw] max-w-[260px] flex-col bg-primary text-white shadow-2xl transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-11 shrink-0 items-center justify-between px-3">
          <span className="flex items-center gap-2 text-sm font-extrabold">
            {logoIcon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoIcon} alt="" aria-hidden="true" className="h-7 w-7 rounded-full object-cover" />
            ) : null}
            {site.logoText}
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-[30px] w-[30px] items-center justify-center rounded-full hover:bg-white/10"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>
        {/* Compact drawer (WORKFLOW §6): at most 260px / 70vw wide so the
            page stays partly visible; rows 32px / 12px / 5px 9px padding /
            6px radius / 4px gaps; 12px inner padding. Internal layout is
            header (fixed 44px) + nav (flex-1, scrolls if ever needed) +
            CTA block in flow with safe-area bottom padding — all 8 items
            and both CTAs fit a 700px-tall phone with room to spare. */}
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-3">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex h-8 min-h-[32px] items-center rounded-md px-[9px] py-[5px] text-xs font-semibold hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/projects?fav=1"
            onClick={() => setOpen(false)}
            className="flex h-8 min-h-[32px] items-center gap-1.5 rounded-md px-[9px] py-[5px] text-xs font-semibold hover:bg-white/10"
          >
            <HeartIcon /> My Favourites
            {favourites.length > 0 ? <span>({favourites.length})</span> : null}
          </Link>
        </nav>
        <div className="shrink-0 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[32px] items-center justify-center rounded-md bg-accent px-4 text-xs font-bold text-[#12202e]"
          >
            Book a Visit
          </a>
          {site.phone ? (
            <a href={`tel:${site.phone.replace(/[^+0-9]/g, "")}`} className="mt-2 flex min-h-[32px] items-center justify-center rounded-md border-2 border-white px-4 text-xs font-bold text-white">
              Call {site.phone}
            </a>
          ) : null}
        </div>
      </aside>
    </>
  );
  return (
    <header className="sticky top-0 z-50 bg-primary text-white shadow-md md:static">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-5">
        <Link href="/" className="flex min-h-[44px] items-center gap-2.5 text-[20px] font-extrabold tracking-wide text-white sm:text-[22px]">
          {logoHorizontal ? (
            // The approved horizontal lockup (data URI from data/branding.ts,
            // so it survives any deploy) ships on a near-white plate (its
            // baked #F7F9FC background), which reads as a clean logo plate on
            // the dark bar; rounded corners soften the plate.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoHorizontal}
              alt={site.name}
              className="h-[38px] w-auto rounded-md"
            />
          ) : (
            <>
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="shrink-0 text-accent">
                <path d="M3 11.5L12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6 10v9h12v-9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 19v-5h4v5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="flex flex-col justify-center">
                {site.logoText}
                {site.tagline ? (
                  <small className="block text-[11px] font-medium opacity-85">{site.tagline}</small>
                ) : null}
              </span>
            </>
          )}
        </Link>
        <nav className="ml-auto hidden items-center gap-4 md:flex">
          {NAV.map((item) => (
            <Link key={item.label} href={item.href} className="flex min-h-[44px] items-center text-[15px] font-semibold text-white hover:text-accent">
              {item.label}
            </Link>
          ))}
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center rounded-lg bg-accent px-4 text-[15px] font-bold text-[#12202e]"
          >
            Book a Visit
          </a>
        </nav>
        <div className="ml-auto flex items-center gap-1 md:ml-3">
          <Link
            href="/projects?fav=1"
            aria-label="My favourite listings"
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"
          >
            <HeartIcon />
            {favourites.length > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-extrabold text-[#12202e]">
                {favourites.length}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 md:hidden"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
              <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile slide-in drawer — portalled to <body> (see drawer above) */}
      {mounted ? createPortal(drawer, document.body) : null}
    </header>
  );
}
