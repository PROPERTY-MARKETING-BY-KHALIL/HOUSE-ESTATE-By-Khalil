import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Plot Rate List" };

export default function RateListPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm text-muted">Home / Rate List</p>
      <h1 className="mt-1 text-3xl font-extrabold">Plot Rate List</h1>
      <p className="mt-2 text-muted">Latest plot prices by society, area and plot size.</p>

      <div className="mt-8 max-w-2xl rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
        <h2 className="font-bold">Market Update Notes</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
          <li>Prices are market based estimates and subject to change.</li>
          <li>Location, possession and demand affect the final price.</li>
          <li>For the best deals and current availability, contact us today.</li>
          <li>Rates are updated by our team as the market moves.</li>
        </ul>
      </div>
      <div className="mt-8 max-w-2xl rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
        <p className="font-semibold">Rates change daily — request the latest rates via the form below or on WhatsApp.</p>
      </div>
      <h2 className="mt-12 text-2xl font-extrabold">Interested in a plot?</h2>
      <p className="mt-1 text-muted">
        Fill in your details and our team will share the latest rates and available plots.
      </p>
      <div className="mt-4">
        <LeadForm formId="rates" variant="rates" />
      </div>
      <p className="mt-6 text-sm">
        Or chat with us on WhatsApp: 
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-primary"
        >
          {site.phone || site.whatsapp}
        </a>
      </p>
    </section>
  );
}
