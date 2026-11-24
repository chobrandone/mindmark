import type { Metadata } from "next";
import { Bot, CreditCard, KeyRound, LifeBuoy, Languages, Workflow, Clock } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { ButtonLink } from "@/components/ui/button";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: { absolute: t.meta.aiTitle }, description: t.meta.aiDesc, alternates: alternatesFor(locale, "/ai-portal") };
}

const icons = [KeyRound, Bot, Workflow, CreditCard, LifeBuoy, Languages];

export default async function AiPortalPage({ params }: LocaleParams) {
  const { t, c } = await getI18n(params);
  const a = t.aiPortalPage;
  const tech = c.divisions.find((d) => d.key === "TECHNOLOGY")!;
  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={a.eyebrow} title={a.title} highlight={a.highlight} intro={a.intro} image={tech.detailImage} crumbs={[{ label: a.eyebrow }]}>
        <ButtonLink href="#demo">{a.demo}</ButtonLink>
        <ButtonLink href="#waitlist" variant="outline-light">{a.waitlist}</ButtonLink>
      </PageHero>

      <div className="bg-emerald-500">
        <div className="container-x flex flex-wrap items-center justify-center gap-3 py-4 text-center text-sm font-bold text-forest-950">
          <Clock className="h-4 w-4" /> {a.comingSoon}
        </div>
      </div>

      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={a.offerEyebrow} title={a.offerTitle} highlight={a.offerHighlight} />
          <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {a.features.map(({ title, body }, i) => {
              const I = icons[i];
              return (
                <StaggerItem key={title} className="group rounded-[24px] border border-mist-200 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-transparent hover:shadow-lift">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest-700 text-emerald-300 transition-colors group-hover:bg-emerald-500 group-hover:text-forest-950"><I className="h-6 w-6" /></span>
                  <h3 className="mt-6 font-display text-xl font-bold text-forest-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-ink">{body}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="bg-mist py-24 lg:py-28">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div id="demo" className="scroll-mt-28 rounded-[28px] bg-white p-7 shadow-card sm:p-10">
            <p className="eyebrow">{a.demo}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-forest-900">{a.demoTitle}</h2>
            <p className="mt-3 text-slate-ink">{a.demoBody}</p>
            <div className="mt-8"><InquiryForm defaultType="AI_DEMO" lockType defaultService={tech.title} submitLabel={a.demo} compact /></div>
          </div>
          <div id="waitlist" className="scroll-mt-28 rounded-[28px] bg-forest-900 p-7 text-white sm:p-10">
            <p className="eyebrow eyebrow-light">{a.waitlist}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold">{a.waitlistTitle}</h2>
            <p className="mt-3 text-white/70">{a.waitlistBody}</p>
            <div className="mt-8 rounded-2xl bg-white p-6 text-ink">
              <InquiryForm defaultType="PORTAL_WAITLIST" lockType defaultService={tech.title} submitLabel={a.joinWaitlist} compact />
            </div>
            <p className="mt-6 text-xs leading-relaxed text-white/50">{a.notes}</p>
          </div>
        </div>
      </section>
    </>
  );
}
