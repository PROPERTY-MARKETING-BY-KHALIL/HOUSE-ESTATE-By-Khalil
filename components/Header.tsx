import Link from "next/link";
import { site } from "@/data/site";

const NAV = [
  { href: "/projects", label: "Buy" },
  { href: "/sell", label: "Sell" },
  { href: "/projects", label: "Projects" },
  { href: "/rate-list", label: "Rate List" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Assalam-o-Alaikum, I want to book a visit."
  )}`;
  return (
    <header className="sticky top-0 z-50 bg-primary text-white shadow-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-5 py-3.5">
        <Link href="/" className="text-[22px] font-extrabold tracking-wide text-white">
          {site.logoText}
          {site.tagline ? (
            <small className="block text-[11px] font-medium opacity-85">{site.tagline}</small>
          ) : null}
        </Link>
        <nav className="ml-auto flex flex-wrap items-center gap-4">
          {NAV.map((item) => (
            <Link key={item.label} href={item.href} className="text-[15px] font-semibold text-white hover:text-accent">
              {item.label}
            </Link>
          ))}
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-accent px-4 py-2 text-[15px] font-bold text-[#12202e]"
          >
            Book a Visit
          </a>
        </nav>
      </div>
    </header>
  );
}
