import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import Reveal from "@/components/Reveal";
import HeroSearch from "@/components/HeroSearch";
import AreasMarquee from "@/components/AreasMarquee";
import TrustStrip from "@/components/TrustStrip";
import BentoGrid from "@/components/BentoGrid";
import AffordabilityCalculator from "@/components/AffordabilityCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import { listings } from "@/data/listings";
import { site } from "@/data/site";

const eyebrowLight = "text-[13px] font-bold uppercase tracking-[0.09em] text-primary";
const eyebrowDark = "text-[13px] font-bold uppercase tracking-[0.09em] text-accent";
const h2Cls = "mt-2 font-display text-3xl font-semibold leading-[1.2] sm:text-4xl";

export default function HomePage() {
  const featured = listings.slice(0, 6);
  const searchAreas = site.areasServed.length
    ? [...site.areasServed]
    : Array.from(new Set(listings.map((l) => l.area).filter(Boolean))).sort();
  const marqueeAreas = site.areasServed.length
    ? [...site.areasServed]
    : Array.from(new Set(listings.map((l) => l.area).filter(Boolean))).sort();
  return (
    <div>
      <section className="relative overflow-hidden text-white">
        <div
          className="hero-gradient absolute inset-0"
          style={{ backgroundImage: `linear-gradient(130deg, ${site.brand.primary} 0%, ${site.brand.primary} 52%, ${site.brand.gradient} 165%)` }}
          aria-hidden="true"
        />
        <div className="pattern-dots-light absolute inset-0" aria-hidden="true" />
        <div className="pattern-rings absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-5 sm:py-20">
          <p className="hero-in text-[13px] font-bold uppercase tracking-[0.09em] text-accent" style={{ animationDelay: "0ms" }}>
            Your next chapter starts in Karachi
          </p>
          <h1 className="hero-in mt-3 max-w-3xl font-display text-[34px] font-semibold leading-[1.2] sm:text-5xl lg:text-[56px]" style={{ animationDelay: "120ms" }}>
            {site.heroHeading}
          </h1>
          <p className="hero-in mt-4 max-w-2xl text-lg leading-relaxed text-white/90" style={{ animationDelay: "240ms" }}>
            {site.heroText}
          </p>
          <div className="hero-in mt-7 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-lg bg-accent px-6 font-bold text-[#ffffff] transition duration-300 hover:scale-[1.03] hover:shadow-[0_10px_32px_rgba(0,0,0,0.35)]"
            >
              View Projects
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-lg border-2 border-white px-6 font-bold text-white transition duration-300 hover:scale-[1.03] hover:bg-white/10"
            >
              Chat on WhatsApp
            </a>
          </div>
          <div className="hero-in" style={{ animationDelay: "480ms" }}>
            <HeroSearch areas={searchAreas} />
          </div>
        </div>
      </section>

      <AreasMarquee areas={marqueeAreas} />
      <TrustStrip />

      <section className="pattern-dots-dark bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
          <Reveal>
            <p className={eyebrowLight}>Handpicked for you</p>
            <h2 className={h2Cls}>Featured Projects</h2>
            <p className="mt-2 text-muted">Completed &amp; ongoing projects from our portfolio.</p>
          </Reveal>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((l, i) => (
              <Reveal key={l.slug} delay={(i % 3) * 90}>
                <ListingCard listing={l} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/projects" className="font-bold text-primary">View all projects &rarr;</Link>
          </p>
        </div>
      </section>

      <section className="pattern-dots-dark bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
          <Reveal>
            <p className={eyebrowLight}>Everything under one roof</p>
            <h2 className={h2Cls}>One Team for the Whole Journey</h2>
          </Reveal>
          <Reveal className="mt-7">
            <BentoGrid />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary text-white">
        <div className="pattern-dots-light absolute inset-0" aria-hidden="true" />
        <div className="pattern-rings absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
          <Reveal>
            <p className={eyebrowDark}>Plan it before you fall for it</p>
            <h2 className={h2Cls}>What Can You Actually Afford?</h2>
            <p className="mt-2 max-w-2xl text-white/85">
              Move the sliders and see the monthly payment for any property — before
              you visit, before you commit.
            </p>
          </Reveal>
          <Reveal className="mt-7 text-ink">
            <AffordabilityCalculator />
          </Reveal>
        </div>
      </section>

      {site.services.length > 0 ? (
        <section className="pattern-dots-dark bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
            <Reveal>
              <p className={eyebrowLight}>One team, start to keys</p>
              <h2 className={h2Cls}>Our Services</h2>
            </Reveal>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {site.services.map((s, i) => (
                <Reveal key={s.name} delay={(i % 3) * 90}>
                  <div className="h-full rounded-xl bg-white p-6 shadow-sm ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <h3 className="font-display text-lg font-semibold">{s.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {site.team.length > 0 ? (
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
            <Reveal>
              <p className={eyebrowLight}>Real people, real names</p>
              <h2 className={h2Cls}>Meet Our Team</h2>
            </Reveal>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {site.team.map((t, i) => (
                <Reveal key={t.name} delay={(i % 3) * 90}>
                  <div className="h-full rounded-xl bg-paper p-6 ring-1 ring-line">
                    <h3 className="font-display text-lg font-semibold">{t.name}</h3>
                    <p className="text-sm font-semibold text-primary">
                      {t.role}
                      {t.department ? ` — ${t.department}` : ""}
                    </p>
                    {t.bio ? <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.bio}</p> : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="pattern-dots-dark bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
          <Reveal>
            <p className={`${eyebrowLight} text-center`}>Before you ask</p>
            <h2 className={`${h2Cls} text-center`}>Questions, Answered Straight</h2>
          </Reveal>
          <Reveal className="mt-6">
            <FaqAccordion />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden text-white">
        <div
          className="hero-gradient absolute inset-0"
          style={{ backgroundImage: `linear-gradient(130deg, ${site.brand.primary} 0%, ${site.brand.primary} 55%, ${site.brand.gradient} 170%)` }}
          aria-hidden="true"
        />
        <div className="pattern-dots-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
          <Reveal>
            <div className="px-2 py-4 text-center">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-[1.2] sm:text-4xl">Looking to Buy, Sell or Rent in Karachi?</h2>
              <p className="mx-auto mt-3 max-w-xl text-white/90">Talk to our team today — we will guide you from enquiry to keys.</p>
              <Link
                href="/contact"
                className="mt-7 inline-flex min-h-[48px] items-center whitespace-nowrap rounded-lg bg-accent px-7 font-bold text-[#ffffff] transition duration-300 hover:scale-[1.03] hover:shadow-[0_10px_32px_rgba(0,0,0,0.35)]"
              >
                Get Started
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
