import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <p className="font-bold uppercase tracking-wide text-primary">Get In Touch</p>
      <h1 className="mt-1 text-3xl font-extrabold">Contact Us</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Ready to start your journey from plot to home? Reach out to us and our team will
        get back to you within 24 hours.
      </p>

      <h2 className="mt-10 text-xl font-bold">Send Us a Message</h2>
      <div className="mt-3">
        <LeadForm formId="contact" variant="full" />
      </div>

      <h2 className="mt-12 text-xl font-bold">Talk to us directly</h2>
      <ul className="mt-3 space-y-2">
        {site.address ? (
          <li>
            Office:{" "}
            {site.googleMapsLink ? (
              <a href={site.googleMapsLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">
                {site.address}
              </a>
            ) : (
              site.address
            )}
          </li>
        ) : null}
        {site.phone ? (
          <li>
            Call: <a href={`tel:${site.phone.replace(/[^+0-9]/g, "")}`} className="font-semibold text-primary">{site.phone}</a>
          </li>
        ) : null}
        {site.whatsapp ? (
          <li>
            WhatsApp:{" "}
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">
              {site.phone || site.whatsapp}
            </a>
          </li>
        ) : null}
        {site.email ? (
          <li>
            Email: <a href={`mailto:${site.email}`} className="font-semibold text-primary">{site.email}</a>
          </li>
        ) : null}
      </ul>
    </section>
  );
}
