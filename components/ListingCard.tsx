"use client";

import Link from "next/link";
import type { Listing } from "@/data/listings";
import { REPRESENTATIVE_LABEL } from "@/data/listings";
import { listingImages } from "@/data/listing-images";
import { useFavourites } from "@/components/useFavourites";

export default function ListingCard({ listing }: { listing: Listing }) {
  const href = `/projects/${listing.citySlug}/${listing.slug}`;
  // Local photos ride as data URIs (data/listing-images.ts) so they survive
  // deploys where public/ binaries never arrive; CDN photos use imageSrc.
  const imgSrc = listingImages[listing.slug] || listing.imageSrc;
  const { favourites, toggle } = useFavourites();
  const isFav = favourites.includes(listing.slug);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-paper">
        {imgSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imgSrc}
            alt={listing.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : null}
        <button
          type="button"
          onClick={() => toggle(listing.slug)}
          aria-label={isFav ? "Remove from favourites" : "Save to favourites"}
          aria-pressed={isFav}
          className={`absolute right-2.5 top-2.5 flex h-11 w-11 items-center justify-center rounded-full shadow-md transition active:scale-90 ${
            isFav ? "bg-accent text-[#12202e]" : "bg-white/95 text-primary hover:bg-white"
          }`}
        >
          <svg viewBox="0 0 24 24" width="21" height="21" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
        {listing.purpose ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-primary/90 px-2.5 py-1 text-[11px] font-bold text-white">
            {listing.purpose}
          </span>
        ) : null}
        {listing.images.length > 1 ? (
          <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[11px] font-bold text-white">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
              <circle cx="12" cy="13" r="3.2" />
            </svg>
            {listing.images.length}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-bold uppercase tracking-wide text-primary">{listing.priceLabel}</span>
          {listing.status ? (
            <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-semibold text-muted">{listing.status}</span>
          ) : null}
        </div>
        <h3 className="mt-2 text-[17px] font-bold leading-snug">
          <Link href={href} className="hover:text-primary">{listing.title}</Link>
        </h3>
        <p className="mt-1 text-sm text-muted">
          {listing.area}
          {listing.area && listing.city ? ", " : ""}
          {listing.city}
        </p>
        <p className="mt-2 flex-1 text-sm">{listing.excerpt}</p>
        {listing.imageNote === "representative" ? (
          <p className="mt-2 text-xs italic text-muted">{REPRESENTATIVE_LABEL}</p>
        ) : null}
        {listing.features.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {listing.features.slice(0, 3).map((f) => (
              <span key={f} className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-semibold">{f}</span>
            ))}
          </div>
        ) : null}
        <Link
          href={href}
          className="mt-4 inline-flex min-h-[44px] items-center self-start rounded-lg bg-primary px-4 text-sm font-bold text-white transition hover:opacity-90"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
