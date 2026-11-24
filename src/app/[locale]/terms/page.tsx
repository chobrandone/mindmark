import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.termsTitle, alternates: alternatesFor(locale, "/terms") };
}

export default async function TermsPage({ params }: LocaleParams) {
  const { locale, t } = await getI18n(params);
  return (
    <LegalPage title={t.meta.termsTitle} t={t}>
      {locale === "fr" ? (
        <>
          <p>En accédant à ce site, vous acceptez les présentes conditions d’utilisation. Si vous ne les acceptez pas, veuillez ne pas utiliser le site.</p>
          <h2>Utilisation du site</h2>
          <p>Vous ne pouvez utiliser ce site qu’à des fins licites. Vous ne devez pas tenter d’accéder sans autorisation à une partie du site, à ses serveurs ou aux systèmes connectés, ni perturber son fonctionnement.</p>
          <h2>Information uniquement</h2>
          <p>Le contenu de ce site est fourni à titre d’information générale sur Mind Mark International et ses services. Il ne constitue pas un conseil juridique, financier ou en investissement réglementé. Les activités d’engagement de la diaspora dans l’investissement se limitent au networking, au partage d’informations et à la mise en relation avec des professionnels dûment qualifiés ou agréés lorsque nécessaire.</p>
          <h2>Projets et initiatives</h2>
          <p>Les initiatives portant la mention « Proposée » sont en cours de développement ; leurs détails, dates et participants restent soumis à confirmation.</p>
          <h2>Propriété intellectuelle</h2>
          <p>Le nom, le logo et le contenu de Mind Mark International sont protégés. Vous ne pouvez pas les reproduire sans autorisation écrite préalable.</p>
          <h2>Liens externes</h2>
          <p>Le site peut renvoyer vers des sites ou services tiers (par exemple WhatsApp ou des réseaux sociaux). Nous ne sommes pas responsables de leur contenu ni de leurs pratiques.</p>
          <h2>Limitation de responsabilité</h2>
          <p>Dans les limites permises par la loi, Mind Mark International ne saurait être tenue responsable de toute perte résultant de l’utilisation de ce site ou de la confiance accordée à son contenu.</p>
          <h2>Modifications</h2>
          <p>Nous pouvons mettre à jour ces conditions périodiquement. La poursuite de l’utilisation du site vaut acceptation des conditions mises à jour.</p>
        </>
      ) : (
        <>
          <p>By accessing this website you agree to these Terms of Use. If you do not agree, please do not use the site.</p>
          <h2>Use of the website</h2>
          <p>You may use this website for lawful purposes only. You must not attempt to gain unauthorized access to any part of the site, its servers, or connected systems, or interfere with its operation.</p>
          <h2>Information only</h2>
          <p>Content on this website is provided for general information about Mind Mark International and its services. It does not constitute legal, financial, or regulated investment advice. Diaspora investment engagement activities are limited to networking, information sharing, and introductions to appropriately qualified or licensed professionals where required.</p>
          <h2>Projects and initiatives</h2>
          <p>Initiatives labelled “Proposed” are in development; details, dates, and participants are subject to confirmation.</p>
          <h2>Intellectual property</h2>
          <p>The Mind Mark International name, logo, and site content are protected. You may not reproduce them without prior written permission.</p>
          <h2>Third-party links</h2>
          <p>The site may link to third-party websites or services (for example, WhatsApp or social networks). We are not responsible for their content or practices.</p>
          <h2>Limitation of liability</h2>
          <p>To the extent permitted by law, Mind Mark International is not liable for any loss arising from use of, or reliance on, this website.</p>
          <h2>Changes</h2>
          <p>We may update these terms from time to time. Continued use of the site constitutes acceptance of the updated terms.</p>
        </>
      )}
    </LegalPage>
  );
}
