"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";

type Variant = "full" | "sell" | "rates";

export default function LeadForm({
  formId, variant = "full",
}: {
  formId: string; variant?: Variant;
}) {
  const [sent, setSent] = useState(false);
  const cities = [...site.cities, "Other"];

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = { form: formId };
    fd.forEach((v, k) => {
      data[k] = String(v);
    });
    try {
      const key = "estate_leads";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.push({ ...data, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev));
    } catch {
      // localStorage unavailable; the WhatsApp handoff below still delivers the lead.
    }
    const lines = Object.entries(data)
      .filter(([k, v]) => k !== "form" && k !== "consent" && v)
      .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`);
    const text = encodeURIComponent(
      `New enquiry from the ${site.name} website (${formId}):\n${lines.join("\n")}`
    );
    setSent(true);
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank");
  }

  const inputCls = "w-full rounded-lg border border-line px-3 py-2";
  const labelCls = "mt-4 block text-sm font-semibold";

  return (
    <form onSubmit={onSubmit} className="max-w-xl">
      <label className={labelCls} htmlFor={`${formId}-full_name`}>Full Name *</label>
      <input id={`${formId}-full_name`} name="full_name" required className={inputCls} />
      <label className={labelCls} htmlFor={`${formId}-email`}>Email{variant === "rates" ? "" : " *"}</label>
      <input id={`${formId}-email`} name="email" type="email" required={variant !== "rates"} className={inputCls} />
      <label className={labelCls} htmlFor={`${formId}-phone`}>Phone *</label>
      <input id={`${formId}-phone`} name="phone" required className={inputCls} />
      {variant === "full" ? (
        <>
          <label className={labelCls} htmlFor={`${formId}-city`}>City</label>
          <select id={`${formId}-city`} name="city" className={inputCls}>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </>
      ) : null}
      {variant === "sell" ? (
        <>
          <label className={labelCls} htmlFor={`${formId}-property_type`}>Property Type</label>
          <input id={`${formId}-property_type`} name="property_type" className={inputCls} />
          <label className={labelCls} htmlFor={`${formId}-property_location`}>Property Location</label>
          <input id={`${formId}-property_location`} name="property_location" className={inputCls} />
          <label className={labelCls} htmlFor={`${formId}-expected_price`}>Expected Price</label>
          <input id={`${formId}-expected_price`} name="expected_price" className={inputCls} />
        </>
      ) : null}
      {variant !== "rates" ? (
        <>
          <label className={labelCls} htmlFor={`${formId}-message`}>Message *</label>
          <textarea id={`${formId}-message`} name="message" rows={4} required className={inputCls} />
        </>
      ) : null}
      <label className="mt-4 flex items-start gap-2 text-sm">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          By sending this form you agree to our <Link href="/privacy" className="text-primary underline">Privacy Policy</Link>.
        </span>
      </label>
      <button type="submit" className="mt-5 rounded-lg bg-accent px-5 py-2.5 font-bold text-[#12202e]">
        Send
      </button>
      {sent ? (
        <p className="mt-3 text-sm font-semibold text-primary">
          Thank you — WhatsApp should open with your message ready to send.
        </p>
      ) : null}
    </form>
  );
}
