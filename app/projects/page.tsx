import type { Metadata } from "next";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { listings } from "@/data/listings";

export const metadata: Metadata = { title: "All Projects" };

export default function ProjectsPage({
  searchParams,
}: {
  searchParams?: { area?: string; purpose?: string; fav?: string };
}) {
  return (
    <section className="pattern-dots-dark mx-auto max-w-6xl bg-paper px-4 py-10 sm:px-5 sm:py-12">
      <p className="text-[13px] font-bold uppercase tracking-[0.09em] text-primary">
        Every door, one place
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-[1.2] sm:text-4xl">All Projects</h1>
      <div className="mt-6">
        <ProjectsExplorer
          listings={listings}
          initialArea={searchParams?.area || ""}
          initialPurpose={searchParams?.purpose || ""}
          initialFavOnly={searchParams?.fav === "1"}
        />
      </div>
    </section>
  );
}
