import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { CookieSettingsLink } from "@/components/layout/cookie-consent";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.cookieTitle, alternates: alternatesFor(locale, "/cookie-policy") };
}

export default async function CookiePolicyPage({ params }: LocaleParams) {
  const { locale, t } = await getI18n(params);
  return (
    <LegalPage title={t.meta.cookieTitle} t={t}>
      {locale === "fr" ? (
        <>
          <p>La présente politique explique comment Mind Mark International utilise les cookies et technologies similaires sur ce site.</p>
          <h2>Cookies essentiels</h2>
          <p>Indispensables au fonctionnement du site, par exemple pour mémoriser votre choix en matière de cookies et maintenir la connexion sécurisée des administrateurs. Ils ne peuvent pas être désactivés.</p>
          <h2>Cookies de mesure d’audience (facultatifs)</h2>
          <p>Avec votre accord, nous mesurons la fréquentation et les conversions afin d’améliorer le site. Les scripts de mesure d’audience ne sont chargés que si vous choisissez « Accepter la mesure d’audience ».</p>
          <h2>Gérer vos préférences</h2>
          <p>Vous pouvez modifier votre choix à tout moment :</p>
        </>
      ) : (
        <>
          <p>This policy explains how Mind Mark International uses cookies and similar technologies on this website.</p>
          <h2>Essential cookies</h2>
          <p>Required for the site to function, for example to remember your cookie choice and to keep administrators securely signed in. These cannot be switched off.</p>
          <h2>Analytics cookies (optional)</h2>
          <p>With your consent, we use analytics to measure traffic and conversions so we can improve the site. Analytics scripts are not loaded unless you choose “Accept analytics”.</p>
          <h2>Managing your preferences</h2>
          <p>You can change your choice at any time:</p>
        </>
      )}
      <p className="rounded-xl bg-forest-900 px-5 py-4 text-white"><CookieSettingsLink /></p>
    </LegalPage>
  );
}
