import type { Metadata } from "next";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { listings } from "@/data/listings";

export const metadata: Metadata = { title: "All Projects" };

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-extrabold">All Projects</h1>
      <div className="mt-6">
        <ProjectsExplorer listings={listings} />
      </div>
    </section>
  );
}
