import Link from "next/link";
import type { Listing } from "@/data/listings";
import { REPRESENTATIVE_LABEL } from "@/data/listings";

export default function ListingCard({ listing }: { listing: Listing }) {
  const href = `/projects/${listing.citySlug}/${listing.slug}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-line">
      {listing.imageSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={listing.imageSrc} alt={listing.title} className="h-[170px] w-full object-cover" loading="lazy" />
      ) : null}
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
          className="mt-4 inline-block self-start rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:opacity-90"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
