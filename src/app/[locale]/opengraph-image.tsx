import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { LOGO_MIND, LOGO_STOPS, LOGO_TEXT, LOGO_VIEWBOX } from "@/components/ui/logo-paths";
import { isLocale } from "@/i18n/config";

export const alt = "Mind Mark International";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social-share card (Facebook, LinkedIn, WhatsApp, X) generated per language. */
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = getContent(isLocale(locale) ? locale : "en");
  const stops = LOGO_STOPS.map(([at, color]) => `<stop offset="${at}%" stop-color="${color}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="636" height="260" viewBox="${LOGO_VIEWBOX}"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="191" y1="0" x2="1409" y2="0">${stops}</linearGradient></defs><path fill="url(#g)" fill-rule="evenodd" d="${LOGO_MIND}"/><path fill="#fff" fill-rule="evenodd" d="${LOGO_TEXT}"/></svg>`;
  const logo = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #031a1e 0%, #083a42 65%, #0b6673 100%)", color: "white", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={318} height={130} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>{c.site.tagline}</div>
          <div style={{ marginTop: 24, fontSize: 30, color: "rgba(255,255,255,0.75)" }}>{c.site.subTagline}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#a0e38c" }}>
          {c.site.regions.map((r) => <div key={r} style={{ display: "flex", padding: "8px 20px", borderRadius: 999, border: "1px solid rgba(160,227,140,0.5)" }}>{r}</div>)}
        </div>
      </div>
    ),
    size,
  );
}
