import type { Metadata } from "next";
import { Globe2, Handshake, Mail, MessageSquareText, Users, Phone, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Link } from "@/i18n/provider";
import { images, site } from "@/content/site";
import { alternatesFor } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { FaqSection } from "@/components/home/faq-section";
import { getFaqs } from "@/lib/queries";

// Reads ?type= / ?service= from the URL, so render per request.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ type?: string; service?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.contactTitle, description: t.meta.contactDesc, alternates: alternatesFor(locale, "/contact") };
}

const icons = { GENERAL: Mail, PROPOSAL: MessageSquareText, PARTNERSHIP: Handshake, DIASPORA: Users, AI_DEMO: Globe2 } as const;
const allowed = new Set(Object.keys(icons));

export default async function ContactPage({ params, searchParams }: Props) {
  const { locale, t, c } = await getI18n(params);
  const p = t.contactPage;
  const { type, service } = await searchParams;
  // Pre-select the division when arriving from a division button (?service=COMMUNICATIONS …).
  const defaultService = c.divisions.find((d) => d.key === service)?.title;
  const faqs = await getFaqs(locale);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const defaultType = (type && allowed.has(type) ? type : "GENERAL") as keyof typeof icons;

  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={p.eyebrow} title={p.title} highlight={p.highlight} intro={p.intro} image={images.contact} crumbs={[{ label: p.eyebrow }]} />

      <section className="relative -mt-12 pb-24 lg:pb-32">
        <div className="container-x relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {c.inquiryTypes.map((it, i) => {
            const I = icons[it.value];
            const active = it.value === defaultType;
            return (
              <Reveal key={it.value} delay={i * 0.06}>
                <Link href={`/contact?type=${it.value}#form`} scroll={false} className={`group flex h-full flex-col rounded-2xl p-6 shadow-card ring-1 transition-all duration-500 hover:-translate-y-1 ${active ? "bg-forest-700 text-white ring-forest-700" : "bg-white ring-forest-900/5"}`}>
                  <span className={`grid h-12 w-12 place-items-center rounded-xl ${active ? "bg-emerald-500 text-forest-950" : "bg-emerald-500/10 text-emerald-600"}`}><I className="h-5 w-5" /></span>
                  <span className="mt-5 font-display text-base font-bold">{it.label}</span>
                  <span className={`mt-1.5 text-xs leading-relaxed ${active ? "text-white/70" : "text-slate-ink"}`}>{it.body}</span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div id="form" className="container-x mt-16 grid scroll-mt-28 gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-[28px] bg-white p-7 shadow-card ring-1 ring-forest-900/5 sm:p-10">
            <p className="eyebrow">{p.formEyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-forest-900">{p.formTitle}</h2>
            <div className="mt-8">
              <InquiryForm key={`${defaultType}-${service ?? ""}`} defaultType={defaultType} defaultService={defaultService} submitLabel={defaultType === "PROPOSAL" ? t.common.requestProposal : p.sendInquiry} />
            </div>
          </div>
          <aside className="space-y-5">
            <div className="rounded-[24px] bg-forest-900 p-8 text-white">
              <h3 className="font-display text-xl font-bold">Mind Mark International</h3>
              <ul className="mt-6 space-y-5 text-sm text-white/75">
                <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-emerald-400" />{c.site.location}</li>
                {site.contact.email && <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-emerald-400" /><a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a></li>}
                {site.contact.phone && <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-emerald-400" /><a href={`tel:${site.contact.phone}`} className="hover:text-white">{site.contact.phone}</a></li>}
              </ul>
              {site.contact.whatsapp && (
                <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-bold text-forest-950 hover:bg-emerald-400">
                  <WhatsAppIcon className="h-5 w-5" /> {t.whatsapp.cta}
                </a>
              )}
            </div>
            <div className="rounded-[24px] bg-mist p-8">
              <h3 className="font-display text-lg font-bold text-forest-900">{p.focusTitle}</h3>
              <p className="mt-2 text-sm text-slate-ink">{c.site.regions.join(" · ")}</p>
              <p className="mt-4 text-sm text-slate-ink">{p.focusBody}</p>
            </div>
          </aside>
        </div>
      </section>
      <FaqSection faqs={faqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
