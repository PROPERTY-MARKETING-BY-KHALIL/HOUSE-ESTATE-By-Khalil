"use client";

import { useEffect, useRef, useState } from "react";

export default function Counters({ stats }: { stats: { label: string; value: number }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {stats.map((s) => (
        <Counter key={s.label} label={s.label} value={s.value} animate={shown} />
      ))}
    </div>
  );
}

function Counter({ label, value, animate }: { label: string; value: number; animate: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!animate) return;
    const dur = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      setN(Math.round(value * k));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animate, value]);
  return (
    <div className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-line">
      <p className="text-3xl font-extrabold text-primary">{n.toLocaleString()}+</p>
      <p className="mt-1 text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}
