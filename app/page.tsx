import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import { listings } from "@/data/listings";
import { site } from "@/data/site";

export default function HomePage() {
  const featured = listings.slice(0, 6);
  return (
    <div>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight">{site.heroHeading}</h1>
          <p className="mt-4 max-w-2xl text-lg opacity-90">{site.heroText}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/projects" className="rounded-lg bg-accent px-5 py-3 font-bold text-[#12202e]">
              View Projects
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border-2 border-white px-5 py-3 font-bold text-white"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-2xl font-extrabold">Featured Projects</h2>
        <p className="mt-1 text-muted">Completed &amp; ongoing projects from our portfolio.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((l) => (
            <ListingCard key={l.slug} listing={l} />
          ))}
        </div>
        <p className="mt-8">
          <Link href="/projects" className="font-bold text-primary">View all projects &rarr;</Link>
        </p>
      </section>

      {site.services.length > 0 ? (
        <section className="mx-auto max-w-6xl px-5 py-6">
          <h2 className="text-2xl font-extrabold">Our Services</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {site.services.map((s) => (
              <div key={s.name} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
                <h3 className="font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted">{s.description}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {site.team.length > 0 ? (
        <section className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="text-2xl font-extrabold">Meet Our Team</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {site.team.map((t) => (
              <div key={t.name} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
                <h3 className="font-bold">{t.name}</h3>
                <p className="text-sm font-semibold text-primary">
                  {t.role}
                  {t.department ? ` — ${t.department}` : ""}
                </p>
                {t.bio ? <p className="mt-2 text-sm text-muted">{t.bio}</p> : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-2xl bg-primary px-8 py-10 text-center text-white">
          <h2 className="text-2xl font-extrabold">Looking to Buy, Sell or Rent in Karachi?</h2>
          <p className="mx-auto mt-2 max-w-xl opacity-90">Talk to our team today — we will guide you from enquiry to keys.</p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-bold text-[#12202e]"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
