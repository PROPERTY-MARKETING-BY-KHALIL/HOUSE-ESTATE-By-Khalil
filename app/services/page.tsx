import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Our Services" };

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <p className="font-bold uppercase tracking-wide text-primary">What We Do</p>
      <h1 className="mt-1 text-3xl font-extrabold">Our Services</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {site.services.map((s) => (
          <div key={s.name} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
            <h2 className="text-lg font-bold">{s.name}</h2>
            <p className="mt-2 text-sm text-muted">{s.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-2xl bg-primary px-8 py-8 text-white">
        <h2 className="text-xl font-extrabold">Need Expert Advice?</h2>
        <p className="mt-1 opacity-90">
          Not sure which service fits your needs? Talk to our team and we will guide you.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-block rounded-lg bg-accent px-5 py-2.5 font-bold text-[#ffffff]"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
