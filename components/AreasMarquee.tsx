import { Fragment } from "react";

export default function AreasMarquee({ areas }: { areas: string[] }) {
  if (areas.length === 0) return null;
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {areas.map((a) => (
        <Fragment key={a}>
          <span className="whitespace-nowrap px-4 text-sm font-bold uppercase tracking-wider text-primary">
            {a}
          </span>
          <span className="text-accent" aria-hidden="true">•</span>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-b border-line bg-white py-3">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
