"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import { listings } from "@/data/listings";

interface FaqItem {
  q: string;
  a: React.ReactNode;
}

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);
  const areas = site.areasServed.length
    ? site.areasServed
    : Array.from(new Set(listings.map((l) => l.area).filter(Boolean)));
  const items: FaqItem[] = [];

  if (areas.length > 0) {
    items.push({
      q: "Which areas do you cover?",
      a: `We deal in ${areas.join(", ")}. If your area is not listed, message us — we may still be able to help.`,
    });
  }
  if (site.services.length > 0) {
    items.push({
      q: "What services do you offer?",
      a: `Our services include ${site.services.map((s) => s.name).join(", ")}. Tell us what you need and we will guide you to the right option.`,
    });
  }
  if (site.whatsapp || site.phone) {
    items.push({
      q: "How do I book a visit to a property?",
      a: (
        <>
          Pick any listing and tap <strong>Enquire on WhatsApp</strong>, or message us{" "}
          {site.phone ? <>on <a className="font-semibold text-primary" href={`tel:${site.phone.replace(/[^+0-9]/g, "")}`}>{site.phone}</a></> : null}.
          We will confirm a time that suits you.
        </>
      ),
    });
  }
  items.push({
    q: "How do I sell or rent out my own property?",
    a: (
      <>
        Use our <Link href="/sell" className="font-semibold text-primary">Sell page</Link> form
        or send your property photos and details on WhatsApp. Our team will call you for a
        free valuation and list it here.
      </>
    ),
  });
  if (site.address) {
    items.push({
      q: "Where is your office?",
      a: `You can visit us at ${site.address}. Call or WhatsApp before coming so a team member is available for you.`,
    });
  }
  if (items.length < 2) return null;

  return (
    <div className="mx-auto max-w-3xl">
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <div key={item.q} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpenIdx(open ? -1 : i)}
              aria-expanded={open}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="font-display text-lg font-semibold leading-snug">{item.q}</span>
              <svg
                viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"
                className={`shrink-0 text-primary transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              >
                <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
              </svg>
            </button>
            <div
              className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden leading-relaxed text-muted">{item.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
