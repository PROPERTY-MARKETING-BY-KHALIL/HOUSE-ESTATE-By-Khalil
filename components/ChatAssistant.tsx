"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import { logoIcon } from "@/data/branding";
import { listingImages } from "@/data/listing-images";
import { listings, REPRESENTATIVE_LABEL } from "@/data/listings";
import type { Listing } from "@/data/listings";

// ---------------------------------------------------------------------------
// ChatAssistant — a guided, rule-based property assistant modelled on the
// Five Star Estate assistant flow (welcome screen + quick actions, guided
// buy/rent -> budget -> type -> suggestions, in-chat property cards, and a
// "Talk to our team" callback form).
//
// It runs 100% in the visitor's browser from this site's own listings data
// (data/listings.ts). There is NO external AI API, no backend and no cost:
// replies are produced by the state machine below, and the only things that
// leave the browser are the callback form (saved to localStorage like every
// form on this site, then handed off to the agency on WhatsApp).
// ---------------------------------------------------------------------------

const UNAVAILABLE = new Set(["no-longer-available", "sold", "rented-out", "unavailable"]);

function slugifyTs(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function isUnavailable(l: Listing): boolean {
  return UNAVAILABLE.has(slugifyTs(l.status || ""));
}

function moneyShort(p: number): string {
  if (p >= 10000000) return `PKR ${trimNum(p / 10000000)} Crore`;
  if (p >= 100000) return `PKR ${trimNum(p / 100000)} Lakh`;
  return `PKR ${p.toLocaleString()}`;
}

function trimNum(n: number): string {
  return String(Math.round(n * 100) / 100);
}

function timeNow(): string {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

// --- property type groups (matched against listing type + title) -----------
const TYPE_GROUPS: { key: string; label: string; words: string[] }[] = [
  { key: "house", label: "House", words: ["house", "bungalow"] },
  { key: "flat", label: "Flat / Apartment", words: ["flat", "apartment"] },
  { key: "portion", label: "Portion", words: ["portion"] },
  { key: "shop", label: "Shop", words: ["shop"] },
  { key: "showroom", label: "Showroom", words: ["showroom"] },
  { key: "plot", label: "Plot", words: ["plot"] },
  { key: "commercial", label: "Commercial", words: ["commercial"] },
];

function matchType(l: Listing, key: string): boolean {
  const g = TYPE_GROUPS.find((t) => t.key === key);
  if (!g) return false;
  const hay = `${l.type} ${l.title}`.toLowerCase();
  return g.words.some((w) => hay.includes(w));
}

function typeLabelFor(l: Listing): string {
  for (const g of TYPE_GROUPS) {
    if (matchType(l, g.key)) return g.label.split(" / ")[0];
  }
  return l.type || "Property";
}

// --- budget parsing: "30 cror", "50 lakh", "2 crore", "5000000", "75" -------
function parseBudget(raw: string, purpose?: string): number | null {
  const t = ` ${raw.toLowerCase().replace(/,/g, " ")} `;
  let m = t.match(/(\d+(?:\.\d+)?)\s*(?:crore|cror|karor|cr)\b/);
  if (m) return Math.round(parseFloat(m[1]) * 10000000);
  m = t.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lacs)\b/);
  if (m) return Math.round(parseFloat(m[1]) * 100000);
  m = t.match(/(\d+(?:\.\d+)?)\s*(?:thousand|k)\b/);
  if (m) return Math.round(parseFloat(m[1]) * 1000);
  m = t.match(/(\d{5,})/);
  if (m) return parseInt(m[1], 10);
  m = t.trim().match(/^(?:under|upto|up to|max|around|about)?\s*(\d+(?:\.\d+)?)$/);
  if (m) {
    // A bare number in the budget step: crores for a purchase, lakhs for rent.
    return Math.round(parseFloat(m[1]) * (purpose === "For Rent" ? 100000 : 10000000));
  }
  return null;
}

const AREA_LIST: string[] = Array.from(
  new Set([...listings.map((l) => l.area), ...site.areasServed].filter(Boolean))
).sort((a, b) => b.length - a.length);

function findArea(text: string): string {
  const t = text.toLowerCase();
  for (const a of AREA_LIST) {
    if (t.includes(a.toLowerCase())) return a;
  }
  for (const a of AREA_LIST) {
    const w = a.toLowerCase().split(/[\s,-]+/).filter((x) => x.length >= 4)[0];
    if (w && t.includes(w)) return a;
  }
  return "";
}

type Ctx = {
  purpose?: string;
  budget?: number;
  budgetSet?: boolean;
  typeKey?: string;
  area?: string;
};

type Chip = { label: string; act: string; arg?: string; href?: string };

type Msg = {
  id: number;
  from: "bot" | "user";
  text: string;
  time: string;
  card?: Listing;
  chips?: Chip[];
};

const TEAM_CHIP: Chip = { label: "Talk to our team", act: "team" };
const RESTART_CHIP: Chip = { label: "Start over", act: "restart" };

function Icon({ d, size = 22 }: { d: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// Assistant avatar: the agency's real icon-only logo (data URI from
// data/branding.ts, so it renders on any deploy) when branding assets were
// supplied in the intake, otherwise the generated house mark in a white
// circle (the pre-branding fallback).
function AssistantAvatar({ px, iconSize, extra = "" }: { px: number; iconSize: number; extra?: string }) {
  if (logoIcon) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoIcon}
        alt=""
        aria-hidden="true"
        style={{ width: px, height: px }}
        className={`shrink-0 rounded-full object-cover ring-1 ring-line ${extra}`}
      />
    );
  }
  return (
    <span
      style={{ width: px, height: px }}
      className={`flex shrink-0 items-center justify-center rounded-full bg-white text-primary ring-1 ring-line ${extra}`}
    >
      <Icon d={PATHS.house} size={iconSize} />
    </span>
  );
}

const PATHS = {
  house: "M3 11.5L12 4l9 7.5 M6 10v9h12v-9 M10 19v-5h4v5",
  building: "M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16 M15 9h4a1 1 0 0 1 1 1v11 M3 21h18 M8 7h2 M8 11h2 M8 15h2",
  key: "M14 3a7 7 0 1 0 6.3 9.5L21 11l-3-3-2 2-2-2 1.5-2.5A7 7 0 0 0 14 3z M6.5 15.5L3 19",
  wallet: "M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2 M3 7v10a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z M16.5 13.5h.01",
  pin: "M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  headset: "M4 13a8 8 0 0 1 16 0 M4 13a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h1v-7H4z M20 13a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1v-7h1z M19 18v1a3 3 0 0 1-3 3h-3",
  chat: "M21 12a8 8 0 0 1-8 8c-1.3 0-2.6-.3-3.7-.8L3 21l1.8-5.3A8 8 0 1 1 21 12z",
  reset: "M3 12a9 9 0 1 0 2.6-6.3L3 8 M3 3v5h5",
  chevron: "M6 9l6 6 6-6",
  send: "M12 19V5 M5 12l7-7 7 7",
  phone: "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z",
};

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"welcome" | "chat" | "lead">("welcome");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [lead, setLead] = useState({ name: "", phone: "", email: "", help: "" });

  const ctxRef = useRef<Ctx>({});
  const stageRef = useRef<string>("idle");
  const shownRef = useRef<string[]>([]);
  const currentRef = useRef<Listing | null>(null);
  const idRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const waNumber = site.whatsapp;
  const telHref = site.phone ? `tel:${site.phone.replace(/[^+0-9]/g, "")}` : "";

  useEffect(() => {
    document.body.dataset.chatOpen = open ? "true" : "false";
    return () => {
      delete document.body.dataset.chatOpen;
    };
  }, [open ]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, view, open]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  // ------------------------------------------------------------ messaging
  function pushUser(text: string) {
    idRef.current += 1;
    setMessages((prev) => [...prev, { id: idRef.current, from: "user", text, time: timeNow() }]);
  }

  function botReply(text: string, opts?: { chips?: Chip[]; card?: Listing }) {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      setTyping(false);
      idRef.current += 1;
      setMessages((prev) => [
        ...prev,
        { id: idRef.current, from: "bot", text, time: timeNow(), chips: opts?.chips, card: opts?.card },
      ]);
    }, 600);
  }

  // ------------------------------------------------------------ flow steps
  function mainChips(): Chip[] {
    return [
      { label: "Browse properties", act: "browse" },
      { label: "Buy a property", act: "buy" },
      { label: "Rent a property", act: "rent" },
      TEAM_CHIP,
    ];
  }

  function askPurpose(text?: string) {
    stageRef.current = "purpose";
    botReply(text || "Are you looking to buy or rent?", {
      chips: [
        { label: "Buy", act: "purpose", arg: "For Sale" },
        { label: "Rent", act: "purpose", arg: "For Rent" },
        { label: "Just browsing", act: "browseAll" },
      ],
    });
  }

  function budgetChips(): Chip[] {
    if (ctxRef.current.purpose === "For Rent") {
      return [
        { label: "Under 1 Lakh / month", act: "setBudget", arg: "100000" },
        { label: "1–2 Lakh / month", act: "setBudget", arg: "200000" },
        { label: "2–3 Lakh / month", act: "setBudget", arg: "300000" },
        { label: "No limit", act: "setBudget", arg: "0" },
      ];
    }
    return [
      { label: "Under 1 Crore", act: "setBudget", arg: "10000000" },
      { label: "1–2 Crore", act: "setBudget", arg: "20000000" },
      { label: "2–5 Crore", act: "setBudget", arg: "50000000" },
      { label: "No limit", act: "setBudget", arg: "0" },
    ];
  }

  function askBudget(retry = false) {
    stageRef.current = "budget";
    const rent = ctxRef.current.purpose === "For Rent";
    const text = retry
      ? "I did not catch that budget. You can type something like “50 lakh” or “2 crore”, or tap a budget below."
      : rent
        ? "What monthly rent budget do you have in mind?"
        : "What budget do you have in mind for your purchase?";
    botReply(text, { chips: budgetChips() });
  }

  function askArea() {
    stageRef.current = "area";
    const areas = Array.from(new Set(listings.map((l) => l.area).filter(Boolean))).slice(0, 6);
    botReply("Which area are you interested in? Tap an area, or type any area name.", {
      chips: [
        ...areas.map((a) => ({ label: a, act: "setArea", arg: a })),
        { label: "Any area", act: "setArea", arg: "" },
      ],
    });
  }

  function poolBeforeType(c: Ctx): Listing[] {
    let pool = listings.filter((l) => !c.purpose || l.purpose === c.purpose);
    if (c.area) {
      const a = c.area.toLowerCase();
      pool = pool.filter(
        (l) => l.area.toLowerCase().includes(a) || a.includes(l.area.toLowerCase())
      );
    }
    if (c.budget) pool = pool.filter((l) => l.pricePkr > 0 && l.pricePkr <= (c.budget as number));
    return pool;
  }

  function askType() {
    stageRef.current = "type";
    const pool = poolBeforeType(ctxRef.current);
    const groups = TYPE_GROUPS.filter((g) => pool.some((l) => matchType(l, g.key)));
    botReply("Would you prefer a house or an apartment — or another type?", {
      chips: [
        ...groups.map((g) => ({ label: g.label, act: "setType", arg: g.key })),
        { label: "Any type", act: "setType", arg: "" },
      ],
    });
  }

  function findMatches(c: Ctx): { take: Listing[]; relaxed: string[]; remaining: number } {
    const base = listings.filter((l) => !c.purpose || l.purpose === c.purpose);
    const byArea = (arr: Listing[]) => {
      if (!c.area) return arr;
      const a = (c.area as string).toLowerCase();
      return arr.filter((l) => l.area.toLowerCase().includes(a) || a.includes(l.area.toLowerCase()));
    };
    const byType = (arr: Listing[]) =>
      c.typeKey ? arr.filter((l) => matchType(l, c.typeKey as string)) : arr;
    const byBudget = (arr: Listing[]) =>
      c.budget ? arr.filter((l) => l.pricePkr > 0 && l.pricePkr <= (c.budget as number)) : arr;
    const relaxed: string[] = [];
    let pool = byBudget(byType(byArea(base)));
    if (!pool.length && c.area) {
      pool = byBudget(byType(base));
      if (pool.length) relaxed.push("area");
    }
    if (!pool.length && c.typeKey) {
      pool = byBudget(base);
      if (pool.length) relaxed.push("type");
    }
    if (!pool.length && c.budget) {
      pool = base;
      if (pool.length) relaxed.push("budget");
    }
    const fresh = pool.filter((l) => !shownRef.current.includes(l.slug));
    const take = fresh.slice(0, 3);
    shownRef.current = [...shownRef.current, ...take.map((l) => l.slug)];
    const remaining = pool.filter((l) => !shownRef.current.includes(l.slug)).length;
    return { take, relaxed, remaining };
  }

  function suggest() {
    stageRef.current = "suggest";
    const c = ctxRef.current;
    const { take, relaxed, remaining } = findMatches(c);
    if (!take.length) {
      botReply(
        "I could not find a matching property in our current listings. Our team may still be able to help — they know of more options than are listed here.",
        { chips: [TEAM_CHIP, RESTART_CHIP] }
      );
      return;
    }
    let intro: string;
    if (relaxed.includes("budget")) {
      intro = "Nothing matched that exact budget, so here are the closest options we have:";
    } else if (relaxed.length) {
      intro = "I could not find an exact match, so here are the closest options:";
    } else if (c.budget) {
      intro = `With a budget of up to ${moneyShort(c.budget)}, here is what I found:`;
    } else {
      intro = "Here are some properties that match your search:";
    }
    const lines = take.map(
      (l) =>
        `• ${l.title} — ${l.area}, ${l.city} — ${l.priceLabel}${
          isUnavailable(l) ? " (availability not confirmed)" : ""
        }`
    );
    const chips: Chip[] = take.map((l) => ({
      label: `${l.area} ${typeLabelFor(l)}`,
      act: "pick",
      arg: l.slug,
    }));
    if (remaining > 0) chips.push({ label: "Show other options", act: "others" });
    chips.push(TEAM_CHIP);
    botReply(`${intro}\n${lines.join("\n")}\nTap a property to see its photos and details.`, { chips });
  }

  function advance() {
    const c = ctxRef.current;
    if (!c.purpose) return askPurpose();
    if (!c.budgetSet) return askBudget();
    const groups = TYPE_GROUPS.filter((g) => poolBeforeType(c).some((l) => matchType(l, g.key)));
    if (!c.typeKey && groups.length > 1) return askType();
    return suggest();
  }

  function pick(l: Listing) {
    currentRef.current = l;
    stageRef.current = "discuss";
    const specs: string[] = [];
    if (l.bedrooms !== "" && l.bedrooms !== 0) specs.push(`${l.bedrooms} Bed`);
    if (l.size) specs.push(l.size);
    const caveat = isUnavailable(l)
      ? "\nPlease note: its availability is not confirmed — our team can confirm it for you right away."
      : "";
    botReply(
      `Here are the details for the ${l.title} in ${l.area}, ${l.city} — priced at ${l.priceLabel}.` +
        (specs.length ? ` ${specs.join(" · ")}.` : "") +
        (l.excerpt ? ` ${l.excerpt}` : "") +
        caveat,
      {
        card: l,
        chips: [
          { label: "Yes, arrange a visit", act: "visit" },
          { label: "Show other options", act: "others" },
          { label: "Ask a question", act: "ask" },
        ],
      }
    );
  }

  // ------------------------------------------------------------ lead form
  function openLead(forListing: Listing | null) {
    if (forListing) {
      setLead((prev) => ({
        ...prev,
        help: `I would like to arrange a visit for: ${forListing.title} (${forListing.area}, ${forListing.city}) — ${forListing.priceLabel}.`,
      }));
    }
    setView("lead");
  }

  function submitLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = {
      form: "chat-assistant",
      full_name: lead.name.trim(),
      phone: lead.phone.trim(),
      email: lead.email.trim(),
      message: lead.help.trim(),
    };
    try {
      const key = "estate_leads";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.push({ ...data, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev));
    } catch {
      // localStorage unavailable; the WhatsApp handoff below still delivers the lead.
    }
    if (waNumber) {
      const lines = [
        `New callback request from the ${site.name} website chat:`,
        `name: ${data.full_name}`,
        `phone: ${data.phone}`,
      ];
      if (data.email) lines.push(`email: ${data.email}`);
      if (data.message) lines.push(`message: ${data.message}`);
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
    }
    const first = data.full_name.split(" ")[0] || "there";
    setView("chat");
    stageRef.current = "done";
    botReply(
      `Thank you, ${first}. Your callback request has been received — our team will contact you shortly. WhatsApp has also opened so you can message us right away.`,
      { chips: [{ label: "Browse properties", act: "browse" }, RESTART_CHIP] }
    );
  }

  // ------------------------------------------------------------ chip + text input
  function handleChip(chip: Chip) {
    if (chip.act === "team") return openLead(currentRef.current);
    if (chip.act === "visit") return openLead(currentRef.current);
    pushUser(chip.label);
    if (view !== "chat") setView("chat");
    const c = ctxRef.current;
    switch (chip.act) {
      case "browse":
        return askPurpose();
      case "buy":
        c.purpose = "For Sale";
        return askBudget();
      case "rent":
        c.purpose = "For Rent";
        return askBudget();
      case "budgetQuick":
        return askPurpose("Happy to help with prices. First — are you looking to buy or rent?");
      case "locationQuick":
        return askArea();
      case "purpose":
        c.purpose = chip.arg;
        return advance();
      case "browseAll":
        return suggest();
      case "setBudget": {
        const v = parseInt(chip.arg || "0", 10);
        c.budget = v > 0 ? v : undefined;
        c.budgetSet = true;
        return advance();
      }
      case "setType":
        c.typeKey = chip.arg || undefined;
        return suggest();
      case "setArea":
        c.area = chip.arg || undefined;
        if (!c.purpose) return askPurpose();
        return advance();
      case "pick": {
        const l = listings.find((x) => x.slug === chip.arg);
        if (l) return pick(l);
        return suggest();
      }
      case "others":
        return suggest();
      case "ask": {
        const cur = currentRef.current;
        stageRef.current = "ask";
        return botReply(
          cur
            ? `Sure — what would you like to know about the ${cur.title}? Our team confirms every detail personally, so ask away.`
            : "Sure — what would you like to know? Our team confirms every detail personally, so ask away.",
          { chips: [TEAM_CHIP] }
        );
      }
      case "restart":
        return resetAll(false);
      default:
        return advance();
    }
  }

  function resetAll(pushMsg = true) {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setTyping(false);
    ctxRef.current = {};
    stageRef.current = "idle";
    shownRef.current = [];
    currentRef.current = null;
    setMessages([]);
    setView("welcome");
    if (pushMsg) setInput("");
  }

  function extractEntities(text: string) {
    const t = text.toLowerCase();
    const c = ctxRef.current;
    if (/\b(buy|buying|purchase|purchasing)\b/.test(t)) c.purpose = "For Sale";
    else if (/\b(rent|renting|rental|lease)\b/.test(t)) c.purpose = "For Rent";
    const b = parseBudget(text, c.purpose);
    if (b !== null && b > 0) {
      c.budget = b;
      c.budgetSet = true;
    }
    for (const g of TYPE_GROUPS) {
      if (g.words.some((w) => t.includes(w))) {
        c.typeKey = g.key;
        break;
      }
    }
    const area = findArea(text);
    if (area) c.area = area;
  }

  function handleText(raw: string) {
    const text = raw.trim();
    if (!text) return;
    setInput("");
    if (view !== "chat") setView("chat");
    pushUser(text);
    const t = text.toLowerCase();

    if (stageRef.current === "ask") {
      stageRef.current = "done";
      const cur = currentRef.current;
      const waText = cur
        ? `Assalam-o-Alaikum, I have a question about your property "${cur.title}" in ${cur.area}: ${text}`
        : `Assalam-o-Alaikum, I have a question: ${text}`;
      return botReply(
        `Thank you — I have noted your question${cur ? ` about the ${cur.title}` : ""}. Our team will confirm the answer for you. You can also reach us instantly on WhatsApp${site.phone ? ` at ${site.phone}` : ""}.`,
        {
          chips: [
            ...(cur ? [{ label: "Yes, arrange a visit", act: "visit" }] : []),
            { label: "Show other options", act: "others" },
            ...(waNumber
              ? [{ label: "Ask on WhatsApp", act: "link", href: `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}` }]
              : []),
            TEAM_CHIP,
          ],
        }
      );
    }

    if (/\b(sell|selling)\b/.test(t)) {
      return botReply(
        `If you would like to sell your property, our team at ${site.name} can guide you from valuation to buyer. You can share the details on our Sell page, or talk to our team directly.`,
        {
          chips: [
            { label: "List your property", act: "link", href: "/sell" },
            TEAM_CHIP,
          ],
        }
      );
    }
    if (/\b(talk|team|call back|callback|contact|human|agent|representative)\b/.test(t)) {
      return openLead(currentRef.current);
    }
    if (/\b(visit|book a visit|arrange)\b/.test(t) && currentRef.current) {
      return openLead(currentRef.current);
    }
    if (/\b(photo|photos|picture|pictures|video)\b/.test(t) && currentRef.current) {
      return pick(currentRef.current);
    }
    if (/^(hi|hii+|hello|hey|aoa|salam|assalam)/.test(t) && text.length < 30) {
      return botReply(
        `Assalam-o-Alaikum! Welcome to ${site.name}. I can help you explore our projects, check prices and locations, or connect you with our sales team. How may I help you today?`,
        { chips: mainChips() }
      );
    }

    extractEntities(text);

    if (stageRef.current === "budget" && !ctxRef.current.budgetSet) {
      if (/\b(skip|any|no limit|no budget)\b/.test(t)) {
        ctxRef.current.budgetSet = true;
        return advance();
      }
      return askBudget(true);
    }
    return advance();
  }

  // ------------------------------------------------------------ render pieces
  const quickActions: { label: string; icon: string; act: string }[] = [
    { label: "Browse properties", icon: PATHS.building, act: "browse" },
    { label: "Buy a property", icon: PATHS.house, act: "buy" },
    { label: "Rent a property", icon: PATHS.key, act: "rent" },
    { label: "Search by budget", icon: PATHS.wallet, act: "budgetQuick" },
    { label: "Search by location", icon: PATHS.pin, act: "locationQuick" },
    { label: "Talk to our team", icon: PATHS.headset, act: "team" },
  ];

  function renderChips(chips: Chip[]) {
    return (
      <div className="mt-2 flex flex-wrap gap-[5px]">
        {chips.map((chip, i) =>
          chip.href ? (
            chip.href.startsWith("http") ? (
              <a key={i} href={chip.href} target="_blank" rel="noopener noreferrer" className={chipCls}>
                {chip.label}
              </a>
            ) : (
              <Link key={i} href={chip.href} className={chipCls}>
                {chip.label}
              </Link>
            )
          ) : (
            <button key={i} type="button" onClick={() => handleChip(chip)} className={chipCls}>
              {chip.label}
            </button>
          )
        )}
      </div>
    );
  }

  const chipCls =
    "flex min-h-[30px] items-center rounded-md border border-primary/30 bg-white px-[9px] py-[5px] text-[11px] font-semibold text-primary transition hover:bg-primary hover:text-white";

  function PropertyCard({ l }: { l: Listing }) {
    const unavail = isUnavailable(l);
    // Local photos ride as data URIs (data/listing-images.ts); see ListingCard.
    const imgSrc = listingImages[l.slug] || l.imageSrc;
    return (
      <div className="mt-2 w-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-line">
        <div className="relative h-[110px] bg-primary/10">
          {imgSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imgSrc} alt={l.title} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-primary/40">
              <Icon d={PATHS.house} size={30} />
            </div>
          )}
          {unavail ? (
            <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-primary shadow">
              Availability on request
            </span>
          ) : null}
        </div>
        <div className="p-2.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-primary">
            {l.type} · {l.purpose}
          </p>
          <p className="mt-0.5 font-display text-[13px] font-semibold leading-snug text-ink">{l.title}</p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
            <Icon d={PATHS.pin} size={12} /> {l.area}, {l.city}
          </p>
          <p className="mt-1 text-sm font-extrabold text-primary">{l.priceLabel}</p>
          {l.bedrooms !== "" && l.bedrooms !== 0 || l.size ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {l.bedrooms !== "" && l.bedrooms !== 0 ? (
                <span className="rounded-md bg-paper px-1.5 py-0.5 text-[10px] font-semibold text-ink">{l.bedrooms} Bed</span>
              ) : null}
              {l.size ? (
                <span className="rounded-md bg-paper px-1.5 py-0.5 text-[10px] font-semibold text-ink">{l.size}</span>
              ) : null}
            </div>
          ) : null}
          {l.imageNote === "representative" ? (
            <p className="mt-2 text-[10px] leading-snug text-muted">{REPRESENTATIVE_LABEL}</p>
          ) : null}
          <div className="mt-2 flex gap-1.5">
            <Link
              href={`/projects/${l.citySlug}/${l.slug}`}
              className="flex min-h-[32px] flex-1 items-center justify-center rounded-md bg-primary px-2 text-[11px] font-bold text-white transition hover:opacity-90"
            >
              View details ↗
            </Link>
            <button
              type="button"
              onClick={() => handleChip({ label: "Ask about this", act: "ask" })}
              className="flex min-h-[32px] flex-1 items-center justify-center rounded-md border border-primary/40 px-2 text-[11px] font-bold text-primary transition hover:bg-primary hover:text-white"
            >
              Ask about this
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-md border border-line bg-white px-2.5 py-2 text-xs text-ink outline-none focus:border-primary";
  const labelCls = "mt-3 block text-xs font-semibold text-ink";

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Chat with ${site.chatAssistant.name}`}
          className="fixed bottom-[168px] right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl ring-1 ring-black/10 transition hover:scale-105 md:bottom-[92px] md:right-5"
        >
          <Icon d={PATHS.chat} size={26} />
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-accent" aria-hidden="true" />
        </button>
      ) : null}

      {open ? (
        <div
          role="dialog"
          aria-label={site.chatAssistant.name}
          className="chat-panel z-[70] flex flex-col bg-paper ring-1 ring-line"
        >
          {/* Header */}
          <div className="flex items-center gap-2 bg-primary px-3 py-2.5 text-white">
            <AssistantAvatar px={32} iconSize={18} />
            <div className="min-w-0 flex-1">
              {/* Two stacked lines: the assistant name in full (13px, never
                  cut off) over the "Assistant · Online" status line. */}
              <p className="flex items-center gap-1.5 font-display text-[13px] font-semibold leading-tight">
                <span>{site.chatAssistant.name}</span>
                <span className="shrink-0 rounded bg-accent px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-[#12202e]">
                  AI
                </span>
              </p>
              <p className="flex items-center gap-1.5 text-[10px] opacity-90">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" aria-hidden="true" /> Assistant · Online
              </p>
            </div>
            <button
              type="button"
              onClick={() => resetAll()}
              aria-label="Restart conversation"
              className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10"
            >
              <Icon d={PATHS.reset} size={17} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10"
            >
              <Icon d={PATHS.chevron} size={17} />
            </button>
          </div>

          {view === "lead" ? (
            <div className="flex-1 overflow-y-auto p-3">
              <button
                type="button"
                onClick={() => setView(messages.length ? "chat" : "welcome")}
                className="text-xs font-bold text-primary"
              >
                ← Back to chat
              </button>
              <h3 className="mt-2 font-display text-sm font-semibold leading-snug text-ink">
                Talk to our team
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Leave your details and a representative will contact you. Your information is
                only used to follow up on your enquiry.
              </p>
              {site.phone ? (
                <a
                  href={telHref}
                  className="mt-2 flex min-h-[36px] items-center gap-2 rounded-md bg-primary/10 px-2.5 text-xs font-bold text-primary"
                >
                  <Icon d={PATHS.phone} size={14} /> Or call us: {site.phone}
                </a>
              ) : null}
              <form onSubmit={submitLead}>
                <label className={labelCls} htmlFor="chat-lead-name">Your name *</label>
                <input
                  id="chat-lead-name"
                  required
                  value={lead.name}
                  onChange={(e) => setLead({ ...lead, name: e.target.value })}
                  className={inputCls}
                />
                <label className={labelCls} htmlFor="chat-lead-phone">Phone number *</label>
                <input
                  id="chat-lead-phone"
                  required
                  type="tel"
                  placeholder="+92 300 1234567"
                  value={lead.phone}
                  onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                  className={inputCls}
                />
                <label className={labelCls} htmlFor="chat-lead-email">Email (optional)</label>
                <input
                  id="chat-lead-email"
                  type="email"
                  value={lead.email}
                  onChange={(e) => setLead({ ...lead, email: e.target.value })}
                  className={inputCls}
                />
                <label className={labelCls} htmlFor="chat-lead-help">How can we help? (optional)</label>
                <textarea
                  id="chat-lead-help"
                  rows={3}
                  value={lead.help}
                  onChange={(e) => setLead({ ...lead, help: e.target.value })}
                  className={inputCls}
                />
                <button
                  type="submit"
                  className="mt-4 flex min-h-[36px] w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-xs font-bold text-white transition hover:opacity-90"
                >
                  <Icon d={PATHS.headset} size={15} /> Request a call back
                </button>
              </form>
            </div>
          ) : (
            <>
              <div ref={scrollRef} className="pattern-dots-dark flex-1 overflow-y-auto p-3">
                {view === "welcome" ? (
                  <div>
                    <div className="flex flex-col items-center pt-1 text-center">
                      <AssistantAvatar px={44} iconSize={24} extra="shadow-sm" />
                      <h3 className="mt-2 font-display text-sm font-semibold leading-snug text-ink">
                        How can I help you today?
                      </h3>
                      <p className="mt-0.5 text-[10px] text-muted">
                        Ask about our projects, prices and locations.
                      </p>
                    </div>
                    <div className="mt-3 flex gap-1.5">
                      <AssistantAvatar px={24} iconSize={13} />
                      <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-[10px] py-[7px] text-xs leading-relaxed text-ink shadow-sm ring-1 ring-line">
                        Assalam-o-Alaikum! Welcome to {site.name}. I can help you explore our
                        projects, check prices and locations, or connect you with our sales
                        team. How may I help you today?
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-[5px]">
                      {quickActions.map((qa) => (
                        <button
                          key={qa.act}
                          type="button"
                          onClick={() => handleChip({ label: qa.label, act: qa.act })}
                          className="flex min-h-[30px] items-center gap-1.5 rounded-md bg-white px-[9px] py-[5px] text-left text-[11px] font-semibold text-ink shadow-sm ring-1 ring-line transition hover:ring-primary/50"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                            <Icon d={qa.icon} size={14} />
                          </span>
                          {qa.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    {messages.map((msg, idx) =>
                      msg.from === "user" ? (
                        <div key={msg.id} className="flex flex-col items-end">
                          <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-[10px] py-[7px] text-xs leading-relaxed text-white shadow-sm">
                            {msg.text}
                          </div>
                          <span className="mt-0.5 pr-1 text-[10px] text-muted">{msg.time}</span>
                        </div>
                      ) : (
                        <div key={msg.id} className="flex gap-1.5">
                          <AssistantAvatar px={24} iconSize={13} />
                          <div className="min-w-0 max-w-[85%]">
                            <div className="whitespace-pre-line rounded-2xl rounded-tl-md bg-white px-[10px] py-[7px] text-xs leading-relaxed text-ink shadow-sm ring-1 ring-line">
                              {msg.text}
                            </div>
                            <span className="mt-0.5 block pl-1 text-[10px] text-muted">{msg.time}</span>
                            {msg.card ? <PropertyCard l={msg.card} /> : null}
                            {msg.chips && idx === messages.length - 1 && !typing
                              ? renderChips(msg.chips)
                              : null}
                          </div>
                        </div>
                      )
                    )}
                    {typing ? (
                      <div className="flex gap-1.5">
                        <AssistantAvatar px={24} iconSize={13} />
                        <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-white px-3 py-2.5 shadow-sm ring-1 ring-line" aria-label="Assistant is typing">
                          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-primary/60" />
                          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-primary/60" style={{ animationDelay: "0.15s" }} />
                          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-primary/60" style={{ animationDelay: "0.3s" }} />
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>

              {/* Input + footer */}
              <div className="border-t border-line bg-white px-2.5 pb-1.5 pt-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleText(input);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about a property..."
                    aria-label="Ask about a property"
                    className="min-h-[36px] flex-1 rounded-full border border-line bg-paper px-3 text-xs text-ink outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    disabled={!input.trim()}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition ${
                      input.trim() ? "bg-primary hover:opacity-90" : "bg-primary/30"
                    }`}
                  >
                    <Icon d={PATHS.send} size={16} />
                  </button>
                </form>
                <div className="mt-1 flex flex-col gap-0.5 px-1 text-[10px] text-muted">
                  <button
                    type="button"
                    onClick={() => openLead(currentRef.current)}
                    className="flex items-center gap-1 self-start font-semibold text-primary"
                  >
                    <Icon d={PATHS.headset} size={13} /> Talk to our team
                  </button>
                  <span>AI assistant · details confirmed by our team</span>
                </div>
              </div>
            </>
          )}
        </div>
      ) : null}
    </>
  );
}
