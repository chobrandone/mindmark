import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { isLocale } from "@/i18n/config";

export const alt = "Mind Mark International";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social-share card (Facebook, LinkedIn, WhatsApp, X) generated per language. */
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = getContent(isLocale(locale) ? locale : "en");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #04170e 0%, #0f4d2e 70%, #14643c 100%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#0b3a25", border: "2px solid #34d399", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>M</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 3 }}>MIND MARK</div>
            <div style={{ fontSize: 16, letterSpacing: 8, color: "#6ee7b7" }}>INTERNATIONAL</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>{c.site.tagline}</div>
          <div style={{ marginTop: 24, fontSize: 30, color: "rgba(255,255,255,0.75)" }}>{c.site.subTagline}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#6ee7b7" }}>
          {c.site.regions.map((r) => <div key={r} style={{ display: "flex", padding: "8px 20px", borderRadius: 999, border: "1px solid rgba(110,231,183,0.5)" }}>{r}</div>)}
        </div>
      </div>
    ),
    size,
  );
}
