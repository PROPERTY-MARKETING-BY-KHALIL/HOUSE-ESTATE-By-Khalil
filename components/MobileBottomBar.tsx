"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const tel = site.phone ? `tel:${site.phone.replace(/[^+0-9]/g, "")}` : "";
  const wa = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
        "Assalam-o-Alaikum, I have a property enquiry."
      )}`
    : "";
  if (!tel && !wa) return null;
  const itemCls =
    "relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-bold";
  // Subtle active state: a short gold bar at the top of the current item.
  const activeBar = (
    <span aria-hidden="true" className="absolute inset-x-6 top-0 h-[3px] rounded-full bg-accent" />
  );
  const homeActive = pathname === "/";
  const listingsActive = pathname.startsWith("/projects");
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 shadow-[0_-2px_12px_rgba(0,0,0,0.08)] backdrop-blur pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid grid-cols-4">
        <Link href="/" aria-current={homeActive ? "page" : undefined} className={`${itemCls} text-primary ${homeActive ? "bg-primary/5" : ""}`}>
          {homeActive ? activeBar : null}
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 11.5L12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 10v9h12v-9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 19v-5h4v5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Home
        </Link>
        {tel ? (
          <a href={tel} className={`${itemCls} text-primary`}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
            </svg>
            Call
          </a>
        ) : (
          <span />
        )}
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={`${itemCls} text-[#128c4b]`}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24a8.2 8.2 0 0 1 8.24 8.24c0 4.54-3.7 8.24-8.24 8.24z" />
            </svg>
            WhatsApp
          </a>
        ) : (
          <span />
        )}
        <Link href="/projects" aria-current={listingsActive ? "page" : undefined} className={`${itemCls} text-primary ${listingsActive ? "bg-primary/5" : ""}`}>
          {listingsActive ? activeBar : null}
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d="M12 3l9 8h-3v9a1 1 0 0 1-1 1h-4v-6H11v6H7a1 1 0 0 1-1-1v-9H3l9-8z" />
          </svg>
          Listings
        </Link>
      </div>
    </nav>
  );
}
