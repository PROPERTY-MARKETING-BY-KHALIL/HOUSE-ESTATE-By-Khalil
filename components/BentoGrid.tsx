import { site } from "@/data/site";
import { listings } from "@/data/listings";

const ICONS: Record<string, string> = {
  tag: "M3 12V4a1 1 0 0 1 1-1h8l9 9-8 8-9-9z M7.5 7.5h.01",
  key: "M14 10a4 4 0 1 0-4 4c.5 0 1-.1 1.4-.3L17 20h3v-3h-2v-2h-2.3c.2-.4.3-.9.3-1.4z M7.5 10.5h.01",
  building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16 M16 9h3a1 1 0 0 1 1 1v11 M2 21h20 M8 7h2m-2 4h2m-2 4h2m6-8h1m-1 4h1m-1 4h1",
  chart: "M4 20V10 M10 20V4 M16 20v-7 M22 20H2",
  hardhat: "M4 16a8 8 0 0 1 6-7.7V5h4v3.3A8 8 0 0 1 20 16 M2 16h20v3H2z",
  clipboard: "M9 4h6v3H9z M9 5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2 M9 13l2 2 4-4",
  sofa: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3 M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3z M5 20v-2m14 2v-2",
  megaphone: "M3 11v3l4 1 2 5h2l-1.8-4.6L21 19V6L7 10H3z M18 9a4 4 0 0 1 0 6",
  pin: "M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  home: "M3 11.5L12 4l9 7.5 M6 10v9h12v-9 M10 19v-5h4v5",
  chat: "M21 12a8 8 0 0 1-8 8c-1.4 0-2.8-.3-4-.9L3 20l.9-5.1A8 8 0 1 1 21 12z",
};

function iconFor(name: string): string {
  const n = name.toLowerCase();
  if (/construct|build/.test(n)) return "hardhat";
  if (/rent/.test(n)) return "key";
  if (/commercial|shop|office/.test(n)) return "building";
  if (/invest/.test(n)) return "chart";
  if (/manage/.test(n)) return "clipboard";
  if (/interior|exterior|decor/.test(n)) return "sofa";
  if (/market/.test(n)) return "megaphone";
  if (/sale|purchase|buy|sell/.test(n)) return "tag";
  return "home";
}

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {d.split(" M").map((seg, i) => (
        <path key={i} d={i === 0 ? seg : `M${seg}`} />
      ))}
    </svg>
  );
}

interface BentoCard {
  title: string;
  text: string;
  icon: string;
}

export default function BentoGrid() {
  const cards: BentoCard[] = [];
  for (const s of site.services) {
    cards.push({ title: s.name, text: s.description, icon: iconFor(s.name) });
  }
  if (site.areasServed.length > 0) {
    cards.push({
      title: "Areas We Serve",
      text:
        site.areasServed.slice(0, 5).join(" • ") +
        (site.areasServed.length > 5 ? " — and more across the city." : "."),
      icon: "pin",
    });
  }
  if (listings.length > 0) {
    const sale = listings.filter((l) => l.purpose === "For Sale").length;
    const rent = listings.filter((l) => l.purpose === "For Rent").length;
    const bits = [
      sale > 0 ? `${sale} for sale` : "",
      rent > 0 ? `${rent} for rent` : "",
    ].filter(Boolean);
    cards.push({
      title: `${listings.length} Current Listings`,
      text: `Live on this website right now: ${bits.join(", ")}. New properties are added as they come in.`,
      icon: "home",
    });
  }
  if (site.whatsapp) {
    cards.push({
      title: "Talk to a Human",
      text: "No bots, no call centres. Message us on WhatsApp and a team member replies with real options.",
      icon: "chat",
    });
  }
  // The bento tessellates exactly with 5 cards: 1 hero (2x2) + 4 small (1x1)
  // on a 4-column x 2-row grid. Fewer than 5 verified cards -> no bento.
  if (cards.length < 5) return null;
  const five = cards.slice(0, 5);
  const [hero, ...rest] = five;

  return (
    <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <div className="pattern-rings col-span-2 row-span-2 flex flex-col justify-between rounded-2xl bg-primary p-6 text-white sm:p-8">
        <Icon d={ICONS[hero.icon]} className="text-accent" />
        <div className="mt-10">
          <h3 className="font-display text-2xl font-semibold leading-[1.2] sm:text-3xl">{hero.title}</h3>
          <p className="mt-2 max-w-md leading-relaxed text-white/85">{hero.text}</p>
        </div>
      </div>
      {rest.map((c) => (
        <div key={c.title} className="flex h-full flex-col rounded-2xl bg-paper p-5 ring-1 ring-line transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
          <Icon d={ICONS[c.icon]} className="text-primary" />
          <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{c.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">{c.text}</p>
        </div>
      ))}
    </div>
  );
}
