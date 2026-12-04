import { site } from "@/data/site";
import { listings } from "@/data/listings";

const ICONS: Record<string, string> = {
  shield:
    "M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z M9 12l2 2 4-4",
  building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16 M16 9h3a1 1 0 0 1 1 1v11 M2 21h20 M8 7h2m-2 4h2m-2 4h2m6-8h1m-1 4h1m-1 4h1",
  pin: "M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  chat: "M21 12a8 8 0 0 1-8 8c-1.4 0-2.8-.3-4-.9L3 20l.9-5.1A8 8 0 1 1 21 12z",
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-primary">
      {d.split(" M").map((seg, i) => (
        <path key={i} d={i === 0 ? seg : `M${seg}`} />
      ))}
    </svg>
  );
}

export default function TrustStrip() {
  const purposes = Array.from(new Set(listings.map((l) => l.purpose).filter(Boolean)));
  const types = Array.from(new Set(listings.map((l) => l.type).filter(Boolean)));
  const areas = site.areasServed.length
    ? site.areasServed
    : Array.from(new Set(listings.map((l) => l.area).filter(Boolean)));
  const hasCommercial = types.some((t) => /commercial|shop|showroom|office/i.test(t));
  const hasResidential = types.some((t) => /house|flat|apartment|portion|residential|bungalow/i.test(t));

  const items: { icon: string; title: string; text: string }[] = [];
  if (purposes.length > 0) {
    items.push({
      icon: "shield",
      title: purposes.join(" & "),
      text: "Every listing on this site is a real property handled by our team.",
    });
  }
  if (hasCommercial && hasResidential) {
    items.push({
      icon: "building",
      title: "Residential & Commercial",
      text: "Homes, portions, shops and showrooms across the city.",
    });
  } else if (types.length > 0) {
    items.push({
      icon: "building",
      title: types.slice(0, 3).join(" • "),
      text: "Property types we currently deal in.",
    });
  }
  if (areas.length > 0) {
    items.push({
      icon: "pin",
      title: `${areas.length} Areas Served`,
      text: areas.slice(0, 3).join(", ") + (areas.length > 3 ? " and more." : "."),
    });
  }
  if (site.whatsapp) {
    items.push({
      icon: "chat",
      title: "Response on WhatsApp",
      text: "Send a message and talk to a real person from our team.",
    });
  } else if (site.phone) {
    items.push({
      icon: "chat",
      title: "Talk to Our Team",
      text: `Call us on ${site.phone} for any property enquiry.`,
    });
  }
  if (items.length === 0) return null;

  return (
    <section className="pattern-dots-dark bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 sm:px-5 lg:grid-cols-4">
        {items.slice(0, 4).map((it) => (
          <div key={it.title} className="flex items-start gap-3 rounded-xl bg-paper p-4 ring-1 ring-line">
            <Icon d={ICONS[it.icon]} />
            <div>
              <p className="font-display text-[17px] font-semibold leading-snug">{it.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
