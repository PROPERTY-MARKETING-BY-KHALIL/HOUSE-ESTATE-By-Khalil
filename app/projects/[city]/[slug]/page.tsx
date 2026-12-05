import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listings, REPRESENTATIVE_LABEL } from "@/data/listings";
import { listingImages } from "@/data/listing-images";
import { site } from "@/data/site";

export function generateStaticParams() {
  return listings.map((l) => ({ city: l.citySlug, slug: l.slug }));
}

function find(city: string, slug: string) {
  return listings.find((l) => l.citySlug === city && l.slug === slug);
}

export function generateMetadata({
  params,
}: {
  params: { city: string; slug: string };
}): Metadata {
  const l = find(params.city, params.slug);
  if (!l) return { title: "Project Not Found" };
  return { title: `${l.title}, ${l.city}`, description: l.excerpt };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { city: string; slug: string };
}) {
  const l = find(params.city, params.slug);
  if (!l) notFound();

  // Local photos ride as data URIs (data/listing-images.ts); see ListingCard.
  const imgSrc = listingImages[l.slug] || l.imageSrc;

  const specs: { label: string; value: string | number }[] = [];
  if (l.status) specs.push({ label: "Status", value: l.status });
  if (l.purpose) specs.push({ label: "Purpose", value: l.purpose });
  if (l.type) specs.push({ label: "Type", value: l.type });
  if (l.bedrooms !== "" && l.bedrooms !== null && l.bedrooms !== undefined)
    specs.push({ label: "Bedrooms", value: l.bedrooms });
  if (l.bathrooms !== "" && l.bathrooms !== null && l.bathrooms !== undefined)
    specs.push({ label: "Bathrooms", value: l.bathrooms });
  if (l.size) specs.push({ label: "Size", value: l.size });

  const enquiry = encodeURIComponent(
    `Assalam-o-Alaikum, I am interested in "${l.title}" (${l.area}, ${l.city}) listed at ${l.priceLabel}. Please share details.`
  );

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm text-muted">
        <Link href="/projects" className="font-semibold text-primary">Projects</Link> / {l.city} / {l.title}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-[1.2] sm:text-4xl">{l.title}</h1>
      <p className="mt-2 text-lg font-bold text-primary">{l.priceLabel}</p>
      {imgSrc ? (
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-xl bg-paper sm:aspect-[21/9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc} alt={l.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
      ) : null}
      {l.imageNote === "representative" ? (
        <p className="mt-2 text-sm italic text-muted">{REPRESENTATIVE_LABEL}</p>
      ) : null}
      {specs.length > 0 ? (
        <p className="mt-5 text-[15px] text-muted">
          {specs.map((s, i) => (
            <span key={s.label}>
              {i > 0 ? " · " : ""}
              {s.label}: {s.value}
            </span>
          ))}
        </p>
      ) : null}
      <p className="mt-5 max-w-3xl whitespace-pre-line">{l.description}</p>
      {l.features.length > 0 ? (
        <>
          <h2 className="mt-8 text-xl font-bold">Features</h2>
          <ul className="mt-3 grid max-w-2xl list-disc gap-1.5 pl-5 sm:grid-cols-2">
            {l.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </>
      ) : null}
      <div className="mt-9 flex flex-wrap gap-3">
        <a
          href={`https://wa.me/${site.whatsapp}?text=${enquiry}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-accent px-5 py-3 font-bold text-[#12202e]"
        >
          Enquire on WhatsApp
        </a>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Assalam-o-Alaikum, I want to book a visit.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-primary px-5 py-3 font-bold text-white"
        >
          Book a Visit — {site.phone}
        </a>
      </div>
    </section>
  );
}
