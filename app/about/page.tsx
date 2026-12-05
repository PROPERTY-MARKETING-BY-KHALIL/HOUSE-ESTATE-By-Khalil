import type { Metadata } from "next";
import { site } from "@/data/site";
import { websiteHeroGraphic } from "@/data/branding";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <p className="font-bold uppercase tracking-wide text-primary">About Us</p>
      <h1 className="mt-1 text-3xl font-extrabold">About {site.name}</h1>
      {websiteHeroGraphic ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={websiteHeroGraphic}
          alt={`About ${site.name}`}
          className="mt-6 w-full rounded-2xl object-cover shadow-sm ring-1 ring-line"
          loading="lazy"
        />
      ) : null}
      {site.aboutText ? (
        <p className="mt-4 max-w-3xl text-lg text-muted">{site.aboutText}</p>
      ) : null}

      {site.ceo.quote ? (
        <blockquote className="mt-8 max-w-3xl rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
          <p className="text-lg italic">&ldquo;{site.ceo.quote}&rdquo;</p>
          <p className="mt-3 text-sm font-semibold text-muted">
            — {site.ceo.name}
            {site.ceo.title ? `, ${site.ceo.title}` : ""}
          </p>
        </blockquote>
      ) : null}

      {site.values.length > 0 ? (
        <div className="mt-8 flex flex-wrap gap-2">
          {site.values.map((v) => (
            <span key={v} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold ring-1 ring-line">{v}</span>
          ))}
        </div>
      ) : null}

      {site.team.length > 0 ? (
        <>
          <h2 className="mt-12 text-2xl font-extrabold">Meet Our Team</h2>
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
        </>
      ) : null}

      {site.certifications.length > 0 ? (
        <>
          <h2 className="mt-12 text-2xl font-extrabold">Certifications</h2>
          <ul className="mt-4 list-disc pl-5">
            {site.certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </>
      ) : null}

      {site.csr.length > 0 ? (
        <>
          <h2 className="mt-12 text-2xl font-extrabold">Giving Back</h2>
          <ul className="mt-4 list-disc pl-5">
            {site.csr.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </>
      ) : null}

      {site.areasServed.length > 0 ? (
        <>
          <h2 className="mt-12 text-2xl font-extrabold">Areas We Serve</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {site.areasServed.map((a) => (
              <span key={a} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold ring-1 ring-line">{a}</span>
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
