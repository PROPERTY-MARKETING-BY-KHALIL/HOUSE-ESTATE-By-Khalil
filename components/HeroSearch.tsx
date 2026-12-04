"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSearch({ areas }: { areas: string[] }) {
  const router = useRouter();
  const [area, setArea] = useState("");
  const [purpose, setPurpose] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (area) params.set("area", area);
    if (purpose) params.set("purpose", purpose);
    const qs = params.toString();
    router.push(qs ? `/projects?${qs}` : "/projects");
  }

  const fieldCls =
    "min-h-[48px] w-full rounded-lg border border-white/40 bg-white px-3 py-2.5 text-[15px] text-ink";

  return (
    <form
      onSubmit={onSubmit}
      className="mt-8 flex max-w-2xl flex-col gap-2.5 rounded-2xl bg-white/10 p-3 backdrop-blur sm:flex-row sm:items-end"
    >
      <label className="flex flex-1 flex-col gap-1 text-left text-[13px] font-bold uppercase tracking-wide text-white/90">
        Area
        <select value={area} onChange={(e) => setArea(e.target.value)} className={fieldCls}>
          <option value="">All Areas</option>
          {areas.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-1 flex-col gap-1 text-left text-[13px] font-bold uppercase tracking-wide text-white/90">
        Purpose
        <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className={fieldCls}>
          <option value="">Buy or Rent</option>
          <option value="For Sale">For Sale</option>
          <option value="For Rent">For Rent</option>
        </select>
      </label>
      <button
        type="submit"
        className="min-h-[48px] rounded-lg bg-accent px-6 text-[15px] font-extrabold text-[#12202e] transition hover:opacity-90"
      >
        Search
      </button>
    </form>
  );
}
