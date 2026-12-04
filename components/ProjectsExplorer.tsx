"use client";

import { useMemo, useState } from "react";
import type { Listing } from "@/data/listings";
import ListingCard from "@/components/ListingCard";
import { useFavourites } from "@/components/useFavourites";
import { site } from "@/data/site";

const BUDGETS = [
  { value: "all", label: "Any Budget" },
  { value: "under-1", label: "Under 1 Crore" },
  { value: "under-2", label: "Under 2 Crore" },
  { value: "under-5", label: "Under 5 Crore" },
  { value: "above-5", label: "Above 5 Crore" },
  { value: "on-request", label: "Price on Request" },
];

function uniq(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean))).sort();
}

function Select({
  id, label, value, onChange, options,
}: {
  id: string; label: string; value: string;
  onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold">
      {label}
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[44px] rounded-lg border border-line bg-white px-3 py-2 font-normal"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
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
  const [search, setSearch] = useState("");
  const [favOnly, setFavOnly] = useState(initialFavOnly);
  const { favourites } = useFavourites();

  const purposes = useMemo(() => uniq(listings.map((l) => l.purpose)), [listings]);
  const types = useMemo(() => uniq(listings.map((l) => l.type)), [listings]);
  const cities = useMemo(() => uniq(listings.map((l) => l.city)), [listings]);
  const areas = useMemo(() => uniq(listings.map((l) => l.area)), [listings]);
  const statuses = useMemo(() => uniq(listings.map((l) => l.status)), [listings]);

  const filtered = listings.filter((l) => {
    if (favOnly && !favourites.includes(l.slug)) return false;
    if (purpose !== "all" && l.purpose !== purpose) return false;
    if (type !== "all" && l.type !== type) return false;
    if (city !== "all" && l.city !== city) return false;
    if (area !== "all" && l.area !== area) return false;
    if (status !== "all" && l.status !== status) return false;
    if (budget !== "all" && l.budget !== budget) return false;
    if (search) {
      const hay = `${l.title} ${l.area} ${l.city} ${l.description}`.toLowerCase();
      if (!hay.includes(search.toLowerCase())) return false;
    }
    return true;
  });

  const allFirst = (label: string) => [{ value: "all", label }, ];

  return (
    <div>
      <p className="text-muted">
        Showing <span>{filtered.length}</span> of {listings.length} projects. Filter by
        purpose, type, city, area, status or budget.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        <Select id="f-purpose" label="Purpose" value={purpose} onChange={setPurpose}
          options={[...allFirst("All Purposes"), ...purposes.map((v) => ({ value: v, label: v }))]} />
        <Select id="f-type" label="Type" value={type} onChange={setType}
          options={[...allFirst("All Types"), ...types.map((v) => ({ value: v, label: v }))]} />
        <Select id="f-city" label="City" value={city} onChange={setCity}
          options={[...allFirst("All Cities"), ...cities.map((v) => ({ value: v, label: v }))]} />
        <Select id="f-area" label="Area" value={area} onChange={setArea}
          options={[...allFirst("All Areas"), ...areas.map((v) => ({ value: v, label: v }))]} />
        <Select id="f-status" label="Status" value={status} onChange={setStatus}
          options={[...allFirst("Any Status"), ...statuses.map((v) => ({ value: v, label: v }))]} />
        <Select id="f-budget" label="Budget" value={budget} onChange={setBudget} options={BUDGETS} />
        <label className="col-span-2 flex flex-col gap-1 text-sm font-semibold md:col-span-1">
          Search
          <input
            id="f-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Area, project..."
            className="min-h-[44px] rounded-lg border border-line bg-white px-3 py-2 font-normal"
          />
        </label>
        <label className="flex min-h-[44px] cursor-pointer items-center gap-2 self-end rounded-lg bg-white px-3 py-2 text-sm font-semibold ring-1 ring-line">
          <input
            id="f-favourites"
            type="checkbox"
            checked={favOnly}
            onChange={(e) => setFavOnly(e.target.checked)}
            className="h-5 w-5"
            style={{ accentColor: site.brand.accent }}
          />
          Favourites only
          {favourites.length > 0 ? <span className="text-muted">({favourites.length})</span> : null}
        </label>
      </div>
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((l) => (
            <ListingCard key={l.slug} listing={l} />
          ))}
        </div>
      ) : favOnly ? (
        <p className="mt-8 text-muted">
          No favourites yet. Tap the heart on any listing to save it here.
        </p>
      ) : (
        <p className="mt-8 text-muted">No projects match these filters. Try widening your search.</p>
      )}
    </div>
  );
}
