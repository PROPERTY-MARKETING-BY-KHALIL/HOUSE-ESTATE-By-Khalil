import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Sell Your Property" };

export default function SellPage() {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Assalam-o-Alaikum, I want to sell my property."
  )}`;
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-extrabold">Sell With Us</h1>
      <p className="mt-2 max-w-2xl text-muted">
        List your property with {site.name} and reach serious buyers across {site.cities.join(", ")}.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
          <h2 className="font-bold">List Your Property</h2>
          <p className="mt-2 text-sm text-muted">
            Fill the form below and our sales team will call you for a free valuation.
          </p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
          <h2 className="font-bold">Chat on WhatsApp</h2>
          <p className="mt-2 text-sm text-muted">
            Send photos and details directly on WhatsApp for a faster response.
          </p>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white"
          >
            Chat Now
          </a>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
          <h2 className="font-bold">Check Plot Rates</h2>
          <p className="mt-2 text-sm text-muted">
            Request the latest market rates before you decide your asking price.
          </p>
          <Link
            href="/rate-list"
            className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white"
          >
            View Rate List
          </Link>
        </div>
      </div>
      <div className="mt-10">
        <LeadForm formId="sell" variant="sell" />
      </div>
    </section>
  );
}
