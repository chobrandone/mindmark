import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVars, siteUrl } from "../fonts";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { I18nProvider } from "@/i18n/provider";
import { alternatesFor, locales } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";
import { getBookingEnabled } from "@/lib/queries";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t, c } = await getI18n(params);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.homeTitle, template: "%s — Mind Mark International" },
    description: c.site.description,
    openGraph: { type: "website", siteName: c.site.name, title: t.meta.homeTitle, description: c.site.description, locale: locale === "fr" ? "fr_FR" : "en_US", alternateLocale: locale === "fr" ? "en_US" : "fr_FR" },
    twitter: { card: "summary_large_image" },
    alternates: alternatesFor(locale, "/"),
  };
}

export const viewport: Viewport = { themeColor: "#06292f" };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode } & LocaleParams) {
  const { locale, t, c } = await getI18n(params);
  const bookingEnabled = await getBookingEnabled();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: c.site.name,
    slogan: c.site.tagline,
    description: c.site.description,
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    areaServed: ["Africa", "Europe", "North America", "South America"],
    knowsLanguage: ["en", "fr"],
  };

  return (
    <html lang={locale} className={fontVars}>
      <body>
        <I18nProvider value={{ locale, t, c, bookingEnabled }}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-leaf-500 focus:px-4 focus:py-2 focus:text-brand-950">
            {t.common.skip}
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
          <MobileCtaBar />
          <CookieConsent />
        </I18nProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
