import { logoSocialDpBase64, logoIconBase64 } from "@/data/branding";

// Serves the agency's real social-DP logo as /apple-touch-icon.png (see
// build_vercel.py note: the binary app/apple-icon.png cannot travel a
// text-only git push, so the icon is served from the base64 embedded in
// data/branding.ts instead).
export const dynamic = "force-static";

export function GET() {
  const bytes = Buffer.from(logoSocialDpBase64 || logoIconBase64, "base64");
  return new Response(bytes, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
