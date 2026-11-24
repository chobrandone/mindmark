import type { Metadata } from "next";
import { Link } from "@/i18n/provider";
import { LegalPage } from "@/components/layout/legal-page";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.privacyTitle, alternates: alternatesFor(locale, "/privacy-policy") };
}

const a = "font-semibold text-forest-700 underline";

export default async function PrivacyPage({ params }: LocaleParams) {
  const { locale, t } = await getI18n(params);
  return (
    <LegalPage title={t.meta.privacyTitle} t={t}>
      {locale === "fr" ? (
        <>
          <p>Mind Mark International (« nous ») respecte votre vie privée. La présente politique explique quelles informations personnelles nous recueillons sur ce site, comment nous les utilisons et les choix dont vous disposez.</p>
          <h2>Informations recueillies</h2>
          <ul>
            <li><strong>Formulaires de demande et de proposition :</strong> nom, entreprise, fonction, e-mail professionnel, numéro de téléphone/WhatsApp, pays, service concerné, type de demande, détails du projet et budget facultatif.</li>
            <li><strong>Lettre d’information :</strong> votre adresse e-mail et votre consentement à l’abonnement.</li>
            <li><strong>Données techniques :</strong> cookies essentiels au fonctionnement du site et, uniquement avec votre accord, données de mesure d’audience.</li>
          </ul>
          <h2>Utilisation de vos informations</h2>
          <ul>
            <li>Répondre à votre demande, préparer des propositions et assurer le suivi.</li>
            <li>Vous envoyer notre lettre d’information lorsque vous y avez consenti. Vous pouvez vous désabonner à tout moment.</li>
            <li>Comprendre et améliorer les performances du site, lorsque vous avez accepté les cookies de mesure d’audience.</li>
          </ul>
          <h2>Bases légales et consentement</h2>
          <p>Nous traitons les données de demande afin de donner suite à votre requête et sur la base du consentement donné lors de l’envoi d’un formulaire. Les communications marketing ne sont envoyées qu’avec votre consentement.</p>
          <h2>Partage</h2>
          <p>Nous ne vendons pas vos informations personnelles. Nous pouvons les partager avec des prestataires qui hébergent ou soutiennent notre site et nos systèmes, dans le cadre d’engagements appropriés de confidentialité et de protection des données, ou lorsque la loi l’exige.</p>
          <h2>Transferts internationaux</h2>
          <p>Nos activités couvrant l’Afrique, l’Europe et les Amériques, vos informations peuvent être traitées dans d’autres pays que le vôtre. Le cas échéant, nous appliquons des garanties appropriées.</p>
          <h2>Conservation et sécurité</h2>
          <p>Nous conservons les informations personnelles uniquement le temps nécessaire aux finalités ci-dessus et les protégeons par des mesures techniques et organisationnelles appropriées, notamment des connexions chiffrées et un accès administrateur restreint.</p>
          <h2>Vos droits</h2>
          <p>Selon votre lieu de résidence, vous pouvez disposer de droits d’accès, de rectification, d’effacement ou de limitation du traitement, ainsi que du droit de retirer votre consentement. Pour exercer ces droits, veuillez <Link href="/contact" className={a}>nous contacter</Link>.</p>
          <h2>Cookies</h2>
          <p>Consultez notre <Link href="/cookie-policy" className={a}>politique relative aux cookies</Link> pour plus de détails et pour modifier vos préférences.</p>
        </>
      ) : (
        <>
          <p>Mind Mark International (“we”, “us”) respects your privacy. This policy explains what personal information we collect through this website, how we use it, and the choices you have.</p>
          <h2>Information we collect</h2>
          <ul>
            <li><strong>Inquiry and proposal forms:</strong> name, company, title, business email, phone/WhatsApp number, country, service of interest, inquiry type, project details, and optional budget.</li>
            <li><strong>Newsletter:</strong> your email address and your subscription consent.</li>
            <li><strong>Technical data:</strong> essential cookies required to operate the site and, only with your consent, analytics data about how the site is used.</li>
          </ul>
          <h2>How we use your information</h2>
          <ul>
            <li>To respond to your inquiry, prepare proposals, and follow up on your request.</li>
            <li>To send newsletters and updates when you have opted in. You may unsubscribe at any time.</li>
            <li>To understand and improve site performance, where you have accepted analytics cookies.</li>
          </ul>
          <h2>Legal bases and consent</h2>
          <p>We process inquiry data to take steps at your request and based on the consent you give when submitting a form. Marketing communications are sent only with your consent.</p>
          <h2>Sharing</h2>
          <p>We do not sell personal information. We may share it with service providers who host or support our website and business systems, under appropriate confidentiality and data protection terms, or where required by law.</p>
          <h2>International transfers</h2>
          <p>As we operate across Africa, Europe, and the Americas, your information may be processed in countries other than your own. Where required, we apply appropriate safeguards.</p>
          <h2>Retention and security</h2>
          <p>We keep personal information only as long as necessary for the purposes above and protect it with appropriate technical and organizational measures, including encrypted connections and restricted administrative access.</p>
          <h2>Your rights</h2>
          <p>Depending on your location, you may have rights to access, correct, delete, or restrict use of your personal information, and to withdraw consent. To exercise these rights, please <Link href="/contact" className={a}>contact us</Link>.</p>
          <h2>Cookies</h2>
          <p>See our <Link href="/cookie-policy" className={a}>Cookie Policy</Link> for details and to change your preferences.</p>
        </>
      )}
    </LegalPage>
  );
}
