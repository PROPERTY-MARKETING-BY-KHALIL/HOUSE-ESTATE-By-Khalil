import Link from "next/link";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 text-center">
      <p className="text-6xl font-extrabold text-primary">404</p>
      <h1 className="mt-3 text-3xl font-extrabold">Page Not Found</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-7 inline-block rounded-lg bg-accent px-6 py-3 font-bold text-[#12202e]"
      >
        Back to {site.name} Home
      </Link>
    </section>
  );
}
