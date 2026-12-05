import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileBottomBar from "@/components/MobileBottomBar";
import BackToTop from "@/components/BackToTop";
import ChatAssistant from "@/components/ChatAssistant";
import { site } from "@/data/site";
import { logoSocialDp } from "@/data/branding";

// Master Design Brief typography: editorial serif display (Fraunces, the
// freely available Recoleta-tier equivalent) + clean sans (Inter, the
// Inter Display equivalent). Banned defaults are never used.
const displayFont = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.heroText,
  // Tab icon = the agency's real social-DP logo as a data URI (data/branding.ts),
  // so the favicon works on ANY deploy — app/icon.png is also generated, but a
  // text-only git push cannot carry that binary. Omitted when no logo was given.
  ...(logoSocialDp ? { icons: { icon: logoSocialDp, apple: logoSocialDp } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {/* Spacer so the sticky mobile bottom bar never covers footer content */}
        <div className="h-[calc(56px+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />
        <WhatsAppFloat />
        <BackToTop />
        <MobileBottomBar />
        {site.chatAssistant.enabled ? <ChatAssistant /> : null}
      </body>
    </html>
  );
}
