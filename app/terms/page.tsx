import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-extrabold">Terms of Service</h1>
      <p className="mt-2 text-muted">Terms for using the {site.name} website.</p>
      <p className="mt-5 max-w-3xl">
        Prices, rates and availability shown on this website are market-based estimates
        provided for guidance only and are confirmed by our team before any transaction.
        Property descriptions and features are provided by sellers and project marketers;
        buyers should verify documents and visit the property before booking. Nothing on
        this website is a binding offer. By submitting a form you agree to be contacted
        about your enquiry.
      </p>
    </section>
  );
}
