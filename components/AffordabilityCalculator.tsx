"use client";

import { useMemo, useState } from "react";

function moneyLabel(p: number): string {
  if (p >= 1e7) return `PKR ${(p / 1e7).toFixed(2)} Crore`;
  if (p >= 1e5) return `PKR ${(p / 1e5).toFixed(1)} Lakh`;
  return `PKR ${Math.round(p).toLocaleString("en-PK")}`;
}

export default function AffordabilityCalculator() {
  const [price, setPrice] = useState(25000000);
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(10);
  const [ratePct, setRatePct] = useState(12);

  const { downPayment, loan, monthly } = useMemo(() => {
    const down = (price * downPct) / 100;
    const principal = Math.max(0, price - down);
    const months = Math.max(1, Math.round(years * 12));
    const r = ratePct / 100 / 12;
    const m =
      r > 0
        ? (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
        : principal / months;
    return { downPayment: down, loan: principal, monthly: m };
  }, [price, downPct, years, ratePct]);

  const labelCls = "block text-sm font-bold";
  const valueCls = "text-sm font-semibold text-primary";
  const rangeCls = "mt-2 w-full accent-[#12202e]";
  const numCls = "mt-2 min-h-[44px] w-full rounded-lg border border-line px-3 py-2";

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="calc-price">
            Property Price — <span className={valueCls}>{moneyLabel(price)}</span>
          </label>
          <input
            id="calc-price"
            type="range"
            min={1000000}
            max={200000000}
            step={500000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className={rangeCls}
          />
          <input
            type="number"
            min={0}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value) || 0)}
            className={numCls}
            aria-label="Property price in PKR"
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="calc-down">
            Down Payment — <span className={valueCls}>{downPct}% ({moneyLabel(downPayment)})</span>
          </label>
          <input
            id="calc-down"
            type="range"
            min={0}
            max={80}
            step={5}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className={rangeCls}
          />
          <p className="mt-2 text-sm text-muted">
            Amount to arrange in instalments: <strong>{moneyLabel(loan)}</strong>
          </p>
        </div>
        <div>
          <label className={labelCls} htmlFor="calc-years">
            Payment Period — <span className={valueCls}>{years} years</span>
          </label>
          <input
            id="calc-years"
            type="range"
            min={1}
            max={30}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className={rangeCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="calc-rate">
            Assumed Annual Rate — <span className={valueCls}>{ratePct}%</span>
          </label>
          <input
            id="calc-rate"
            type="range"
            min={0}
            max={30}
            step={0.5}
            value={ratePct}
            onChange={(e) => setRatePct(Number(e.target.value))}
            className={rangeCls}
          />
        </div>
      </div>
      <div className="mt-7 rounded-xl bg-paper p-5 text-center">
        <p className="text-sm font-semibold text-muted">Estimated monthly payment</p>
        <p className="mt-1 text-3xl font-extrabold text-primary sm:text-4xl">
          PKR {Math.round(monthly).toLocaleString("en-PK")}
          <span className="text-base font-bold text-muted"> / month</span>
        </p>
        <p className="mx-auto mt-2 max-w-xl text-xs text-muted">
          Estimate only, for planning. It uses the assumed annual rate above and is
          not a financing offer — confirm the actual payment plan with the seller
          or your bank before deciding.
        </p>
      </div>
    </div>
  );
}
