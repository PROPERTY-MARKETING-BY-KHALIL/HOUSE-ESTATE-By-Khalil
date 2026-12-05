
"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Listing } from "@/data/listings";
import ListingCard from "@/components/ListingCard";
import { useFavourites } from "@/components/useFavourites";

// Modern compact filter system (factory standard — see FILTER-RESEARCH.md).
// Compact size system (same as the ChatAssistant, WORKFLOW §6): every filter
// button/chip is 30px high / 11px text / 5px 9px padding / 6px radius / 5px
// gap; panel controls 32px / 12px; pills 25px. 30px is the floor — smaller
// would break tap usability on phones.
// a slim sticky bar with one-click chips (purpose segmented control, type
// chips, favourites) + a search field + ONE "Filters" button that opens a
// single panel (popover on desktop, bottom sheet on mobile) holding the
// secondary filters. Everything applies instantly with a live result count;
// active filters show as removable pills with a Clear all action. Every
// filter section is data-driven: it renders only when the agency's listings
// actually carry that field, so nothing empty or invented is ever offered.

const BUDGETS = [
  { value: "under-1", label: "Under 1 Crore" },
  { value: "under-2", label: "Under 2 Crore" },
  { value: "under-5", label: "Under 5 Crore" },
  { value: "above-5", label: "Above 5 Crore" },
  { value: "on-request", label: "Price on Request" },
];

function uniq(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean))).sort();
}

function bedValue(l: Listing): number {
  const n =
    typeof l.bedrooms === "number"
      ? l.bedrooms
      : parseInt(String(l.bedrooms), 10);
  return Number.isFinite(n) ? n : NaN;
}

function Chip({
  active,
  onClick,
  children,
  label,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  label?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label}
      onClick={onClick}
      className={`inline-flex h-[30px] min-h-[30px] shrink-0 items-center gap-[5px] whitespace-nowrap rounded-md px-[9px] py-[5px] text-[11px] font-semibold transition ${
        active
          ? "bg-primary text-white shadow-sm"
          : "bg-white text-ink ring-1 ring-line hover:ring-primary/60"
      }`}
    >
      {children}
    </button>
  );
}

function PanelSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
        {title}
      </p>
      <div className="mt-1.5 flex flex-wrap gap-[5px]">{children}</div>
    </div>
  );
}

function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="13"
      height="13"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export default function ProjectsExplorer({
  listings,
  initialArea = "",
  initialPurpose = "",
  initialFavOnly = false,
}: {
  listings: Listing[];
  initialArea?: string;
  initialPurpose?: string;
  initialFavOnly?: boolean;
}) {
  const [purpose, setPurpose] = useState(initialPurpose || "all");
  const [type, setType] = useState("all");
  const [city, setCity] = useState("all");
  const [area, setArea] = useState(initialArea || "all");
  const [status, setStatus] = useState("all");
  const [budget, setBudget] = useState("all");
  const [beds, setBeds] = useState("all");
  const [sizeMin, setSizeMin] = useState(0);
  const [sizeMax, setSizeMax] = useState(0);
  const [search, setSearch] = useState("");
  const [favOnly, setFavOnly] = useState(initialFavOnly);
  const [panelOpen, setPanelOpen] = useState(false);
  const { favourites } = useFavourites();

  const purposes = useMemo(() => uniq(listings.map((l) => l.purpose)), [listings]);
  const types = useMemo(() => uniq(listings.map((l) => l.type)), [listings]);
  const cities = useMemo(() => uniq(listings.map((l) => l.city)), [listings]);
  const areas = useMemo(() => uniq(listings.map((l) => l.area)), [listings]);
  const statuses = useMemo(() => uniq(listings.map((l) => l.status)), [listings]);
  const budgetOptions = useMemo(
    () => BUDGETS.filter((b) => listings.some((l) => l.budget === b.value)),
    [listings]
  );
  const bedOptions = useMemo(() => {
    const nums = Array.from(
      new Set(listings.map(bedValue).filter((n) => Number.isFinite(n)))
    ).sort((a, b) => a - b);
    const opts = nums.filter((n) => n < 5).map((n) => String(n));
    if (nums.some((n) => n >= 5)) opts.push("5+");
    return opts;
  }, [listings]);
  const sizeSteps = useMemo(() => {
    const sizes = listings.map((l) => l.sizeSqft).filter((n) => n > 0);
    if (sizes.length === 0) return [] as number[];
    const lo = Math.floor(Math.min(...sizes) / 500) * 500;
    const hi = Math.ceil(Math.max(...sizes) / 500) * 500;
    const out: number[] = [];
    for (let v = lo; v <= hi; v += 500) out.push(v);
    return out;
  }, [listings]);

  const filtered = listings.filter((l) => {
    if (favOnly && !favourites.includes(l.slug)) return false;
    if (purpose !== "all" && l.purpose !== purpose) return false;
    if (type !== "all" && l.type !== type) return false;
    if (city !== "all" && l.city !== city) return false;
    if (area !== "all" && l.area !== area) return false;
    if (status !== "all" && l.status !== status) return false;
    if (budget !== "all" && l.budget !== budget) return false;
    if (beds !== "all") {
      const n = bedValue(l);
      if (!Number.isFinite(n)) return false;
      if (beds === "5+") {
        if (n < 5) return false;
      } else if (n !== Number(beds)) return false;
    }
    if (sizeMin > 0 && (l.sizeSqft <= 0 || l.sizeSqft < sizeMin)) return false;
    if (sizeMax > 0 && (l.sizeSqft <= 0 || l.sizeSqft > sizeMax)) return false;
    if (search) {
      const hay = `${l.title} ${l.area} ${l.city} ${l.description}`.toLowerCase();
      if (!hay.includes(search.toLowerCase())) return false;
    }
    return true;
  });

  function clearAll() {
    setPurpose("all");
    setType("all");
    setCity("all");
    setArea("all");
    setStatus("all");
    setBudget("all");
    setBeds("all");
    setSizeMin(0);
    setSizeMax(0);
    setSearch("");
    setFavOnly(false);
  }

  type Pill = { key: string; label: string; clear: () => void };
  const activePills: Pill[] = [];
  if (purpose !== "all")
    activePills.push({ key: "purpose", label: purpose, clear: () => setPurpose("all") });
  if (type !== "all")
    activePills.push({ key: "type", label: type, clear: () => setType("all") });
  if (area !== "all")
    activePills.push({ key: "area", label: area, clear: () => setArea("all") });
  if (city !== "all")
    activePills.push({ key: "city", label: city, clear: () => setCity("all") });
  if (beds !== "all")
    activePills.push({
      key: "beds",
      label: beds === "5+" ? "5+ Beds" : `${beds} Beds`,
      clear: () => setBeds("all"),
    });
  if (budget !== "all") {
    const b = BUDGETS.find((x) => x.value === budget);
    activePills.push({
      key: "budget",
      label: b ? b.label : budget,
      clear: () => setBudget("all"),
    });
  }
  if (sizeMin > 0)
    activePills.push({
      key: "sizeMin",
      label: `From ${sizeMin.toLocaleString()} sq ft`,
      clear: () => setSizeMin(0),
    });
  if (sizeMax > 0)
    activePills.push({
      key: "sizeMax",
      label: `Up to ${sizeMax.toLocaleString()} sq ft`,
      clear: () => setSizeMax(0),
    });
  if (status !== "all")
    activePills.push({ key: "status", label: status, clear: () => setStatus("all") });
  if (search.trim())
    activePills.push({
      key: "search",
      label: `Search: ${search.trim()}`,
      clear: () => setSearch(""),
    });
  if (favOnly)
    activePills.push({ key: "fav", label: "Favourites only", clear: () => setFavOnly(false) });
  const activeCount = activePills.length;

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanelOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panelOpen]);

  const hasPanelFilters =
    areas.length > 1 ||
    cities.length > 1 ||
    bedOptions.length > 0 ||
    budgetOptions.length > 0 ||
    sizeSteps.length > 1 ||
    statuses.length > 1;

  return (
    <div>
      {/* Slim sticky filter bar — replaces the old full-width dropdown grid. */}
      <div className="sticky top-16 z-30 -mx-4 border-b border-line bg-paper px-4 py-1.5 shadow-sm sm:-mx-5 sm:px-5 md:top-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <div
            className="flex shrink-0 items-center rounded-lg bg-white p-[3px] ring-1 ring-line"
            role="group"
            aria-label="Purpose"
          >
            {["all", ...purposes].map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={purpose === p}
                onClick={() => setPurpose(p)}
                className={`h-[30px] min-h-[30px] whitespace-nowrap rounded-md px-[9px] py-[5px] text-[11px] font-bold transition ${
                  purpose === p
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                {p === "all" ? "All" : p.replace("For ", "")}
              </button>
            ))}
          </div>
          <label className="relative order-3 w-full min-w-0 sm:order-none sm:w-auto sm:flex-1">
            <span className="sr-only">Search properties</span>
            <svg
              viewBox="0 0 24 24"
              width="13"
              height="13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              id="f-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search area, project..."
              className="h-[30px] min-h-[30px] w-full rounded-full border border-line bg-white py-[5px] pl-8 pr-2 text-[12px] font-normal"
            />
          </label>
          {hasPanelFilters ? (
            <button
              type="button"
              onClick={() => setPanelOpen((v) => !v)}
              aria-expanded={panelOpen}
              aria-haspopup="dialog"
              className="ml-auto inline-flex h-[30px] min-h-[30px] shrink-0 items-center gap-1.5 rounded-md bg-primary px-[9px] py-[5px] text-[11px] font-bold text-white shadow-sm transition hover:opacity-90 sm:ml-0"
            >
              <svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" />
                <circle cx="15" cy="7" r="2" />
                <circle cx="9" cy="12" r="2" />
                <circle cx="17" cy="17" r="2" />
              </svg>
              Filters
              {activeCount > 0 ? (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-extrabold text-[#12202e]">
                  {activeCount}
                </span>
              ) : null}
            </button>
          ) : null}
        </div>
        <div className="-mx-1 mt-1.5 flex gap-[5px] overflow-x-auto px-1 pb-0.5">
          <Chip active={type === "all"} onClick={() => setType("all")}>
            All Types
          </Chip>
          {types.map((t) => (
            <Chip
              key={t}
              active={type === t}
              onClick={() => setType(type === t ? "all" : t)}
            >
              {t}
            </Chip>
          ))}
          <Chip
            active={favOnly}
            onClick={() => setFavOnly(!favOnly)}
            label="Favourites only"
          >
            <HeartIcon />
            Favourites only
            {favourites.length > 0 ? <span>({favourites.length})</span> : null}
          </Chip>
        </div>
        {activePills.length > 0 ? (
          <div className="-mx-1 mt-1.5 flex items-center gap-[5px] overflow-x-auto px-1 pb-0.5">
            {activePills.map((pill) => (
              <span
                key={pill.key}
                className="inline-flex h-[25px] min-h-[25px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-primary/10 pl-2 pr-1 text-[11px] font-semibold text-primary"
              >
                {pill.label}
                <button
                  type="button"
                  onClick={pill.clear}
                  aria-label={`Remove filter: ${pill.label}`}
                  className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[12px] leading-none transition hover:bg-primary/20"
                >
                  ×
                </button>
              </span>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="min-h-[25px] shrink-0 px-1.5 text-[11px] font-bold text-primary underline underline-offset-2"
            >
              Clear all
            </button>
          </div>
        ) : null}

        {/* One filter panel: bottom sheet on mobile, popover on desktop. */}
        {panelOpen ? (
          <>
            <div
              className="fixed inset-0 z-[75] bg-black/50"
              onClick={() => setPanelOpen(false)}
              aria-hidden="true"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="More filters"
              className="fixed inset-x-0 bottom-0 z-[80] max-h-[70vh] overflow-y-auto rounded-t-2xl bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:right-4 sm:top-full sm:mt-2 sm:max-h-[70vh] sm:w-[300px] sm:rounded-2xl sm:border sm:border-line"
            >
              <div className="flex items-center justify-between">
                <p className="font-display text-[12px] font-semibold">Filters</p>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Close filters"
                  className="flex h-[30px] w-[30px] items-center justify-center rounded-full transition hover:bg-paper"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                  </svg>
                </button>
              </div>
              <div className="mt-2.5 flex flex-col gap-3">
                {areas.length > 1 ? (
                  <PanelSection title="Area">
                    <Chip active={area === "all"} onClick={() => setArea("all")}>
                      All Areas
                    </Chip>
                    {areas.map((a) => (
                      <Chip
                        key={a}
                        active={area === a}
                        onClick={() => setArea(area === a ? "all" : a)}
                      >
                        {a}
                      </Chip>
                    ))}
                  </PanelSection>
                ) : null}
                {cities.length > 1 ? (
                  <PanelSection title="City">
                    <Chip active={city === "all"} onClick={() => setCity("all")}>
                      All Cities
                    </Chip>
                    {cities.map((c) => (
                      <Chip
                        key={c}
                        active={city === c}
                        onClick={() => setCity(city === c ? "all" : c)}
                      >
                        {c}
                      </Chip>
                    ))}
                  </PanelSection>
                ) : null}
                {bedOptions.length > 0 ? (
                  <PanelSection title="Bedrooms">
                    <Chip active={beds === "all"} onClick={() => setBeds("all")}>
                      Any
                    </Chip>
                    {bedOptions.map((b) => (
                      <Chip
                        key={b}
                        active={beds === b}
                        onClick={() => setBeds(beds === b ? "all" : b)}
                      >
                        {b === "5+" ? "5+ Beds" : `${b} Beds`}
                      </Chip>
                    ))}
                  </PanelSection>
                ) : null}
                {budgetOptions.length > 0 ? (
                  <PanelSection title="Budget">
                    <Chip active={budget === "all"} onClick={() => setBudget("all")}>
                      Any Budget
                    </Chip>
                    {budgetOptions.map((b) => (
                      <Chip
                        key={b.value}
                        active={budget === b.value}
                        onClick={() => setBudget(budget === b.value ? "all" : b.value)}
                      >
                        {b.label}
                      </Chip>
                    ))}
                  </PanelSection>
                ) : null}
                {sizeSteps.length > 1 ? (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
                      Size (sq ft)
                    </p>
                    <div className="mt-1.5 flex gap-1.5">
                      <label className="flex flex-1 flex-col gap-0.5 text-[11px] font-semibold">
                        Min size
                        <select
                          value={sizeMin}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            setSizeMin(v);
                            if (sizeMax > 0 && v > sizeMax) setSizeMax(v);
                          }}
                          className="h-[32px] min-h-[32px] rounded-md border border-line bg-white px-2 py-1 text-[12px] font-normal"
                        >
                          <option value={0}>No min</option>
                          {sizeSteps.map((v) => (
                            <option key={v} value={v}>
                              {v.toLocaleString()} sq ft
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="flex flex-1 flex-col gap-0.5 text-[11px] font-semibold">
                        Max size
                        <select
                          value={sizeMax}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            setSizeMax(v);
                            if (v > 0 && sizeMin > v) setSizeMin(v);
                          }}
                          className="h-[32px] min-h-[32px] rounded-md border border-line bg-white px-2 py-1 text-[12px] font-normal"
                        >
                          <option value={0}>No max</option>
                          {sizeSteps.map((v) => (
                            <option key={v} value={v}>
                              {v.toLocaleString()} sq ft
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>
                ) : null}
                {statuses.length > 1 ? (
                  <PanelSection title="Status">
                    <Chip active={status === "all"} onClick={() => setStatus("all")}>
                      Any Status
                    </Chip>
                    {statuses.map((s) => (
                      <Chip
                        key={s}
                        active={status === s}
                        onClick={() => setStatus(status === s ? "all" : s)}
                      >
                        {s}
                      </Chip>
                    ))}
                  </PanelSection>
                ) : null}
              </div>
              <div className="sticky bottom-0 -mx-3 mt-3 flex items-center gap-2 border-t border-line bg-white px-3 pt-2 sm:static sm:mx-0 sm:px-0">
                <button
                  type="button"
                  onClick={clearAll}
                  disabled={activeCount === 0}
                  className="min-h-[30px] shrink-0 px-1.5 text-[11px] font-bold text-primary underline underline-offset-2 disabled:opacity-40"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  className="h-[32px] min-h-[32px] flex-1 rounded-md bg-primary px-3 text-[12px] font-bold text-white shadow-sm transition hover:opacity-90"
                >
                  Show {filtered.length}{" "}
                  {filtered.length === 1 ? "property" : "properties"}
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>

      <p className="mt-3 text-[11px] text-muted" aria-live="polite">
        Showing <span className="font-bold text-ink">{filtered.length}</span> of{" "}
        {listings.length} properties
        {activeCount > 0
          ? ` — ${activeCount} filter${activeCount === 1 ? "" : "s"} applied.`
          : "."}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((l) => (
            <ListingCard key={l.slug} listing={l} />
          ))}
        </div>
      ) : favOnly && activeCount === 1 ? (
        <div className="mt-8 rounded-2xl bg-white p-6 text-center ring-1 ring-line">
          <p className="font-display text-xl font-semibold">No favourites yet</p>
          <p className="mt-1 text-muted">
            Tap the heart on any listing to save it here.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-3 h-[30px] min-h-[30px] rounded-md bg-primary px-[9px] py-[5px] text-[11px] font-bold text-white transition hover:opacity-90"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl bg-white p-6 text-center ring-1 ring-line">
          <p className="font-display text-xl font-semibold">
            No properties match these filters
          </p>
          <p className="mt-1 text-muted">
            Try widening your search, or clear the filters to see everything
            again.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-3 h-[30px] min-h-[30px] rounded-md bg-primary px-[9px] py-[5px] text-[11px] font-bold text-white transition hover:opacity-90"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
