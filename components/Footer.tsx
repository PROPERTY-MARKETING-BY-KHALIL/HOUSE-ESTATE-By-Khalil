import Link from "next/link";
import { site } from "@/data/site";
import { logoReversed } from "@/data/branding";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  return (
    <footer className="mt-16 bg-primary text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-3">
        <div>
          {logoReversed ? (
            // The reversed lockup (white mark + wordmark on deep blue) is
            // made for this dark footer; it already contains the wordmark,
            // so the text name is not repeated next to it. Data URI (see
            // data/branding.ts) so it renders on any deploy.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoReversed}
              alt={site.name}
              className="h-32 w-32 rounded-lg"
            />
          ) : (
            <p className="text-xl font-extrabold">{site.logoText}</p>
          )}
          {site.tagline ? <p className="mt-2 text-sm opacity-85">{site.tagline}</p> : null}
          {socials.length > 0 ? (
            <ul className="mt-4 space-y-1 text-sm">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-accent">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div>
          <p className="font-bold">Quick Links</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li><Link href="/projects" className="hover:text-accent">Projects</Link></li>
            <li><Link href="/about" className="hover:text-accent">About</Link></li>
            <li><Link href="/services" className="hover:text-accent">Services</Link></li>
            <li><Link href="/rate-list" className="hover:text-accent">Rate List</Link></li>
            <li><Link href="/sell" className="hover:text-accent">Sell</Link></li>
            <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-accent">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-accent">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold">Contact Us</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {site.address ? (
              <li>
                {site.googleMapsLink ? (
                  <a href={site.googleMapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                    {site.address}
                  </a>
                ) : (
                  site.address
                )}
              </li>
            ) : null}
            {site.phone ? (
              <li>
                Call: <a href={`tel:${site.phone.replace(/[^+0-9]/g, "")}`} className="hover:text-accent">{site.phone}</a>
              </li>
            ) : null}
            {site.whatsapp ? (
              <li>
                WhatsApp:{" "}
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                  {site.phone || site.whatsapp}
                </a>
              </li>
            ) : null}
            {site.email ? (
              <li>
                Email: <a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-[13px] opacity-85">
        {/* One template string so the spaces in "© {year} {name}" can never
            be eaten by JSX whitespace trimming. */}
        {`© ${year} ${site.name}. All rights reserved.`}
      </div>
    </footer>
  );
}
