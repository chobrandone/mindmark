import type { Metadata } from "next";
import { Network, Handshake, Sparkles, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { GlobalSection } from "@/components/home/global-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { ButtonLink } from "@/components/ui/button";
import { CtaSection } from "@/components/home/cta-section";
import { images } from "@/content/site";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.globalTitle, description: t.meta.globalDesc, alternates: alternatesFor(locale, "/global-connections") };
}

const icons = [Network, Handshake, Sparkles, TrendingUp];

export default async function GlobalConnectionsPage({ params }: LocaleParams) {
  const { t } = await getI18n(params);
  const g = t.globalPage;
  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={g.eyebrow} title={g.title} highlight={g.highlight} intro={g.intro} image={images.globe} crumbs={[{ label: g.eyebrow }]}>
        <ButtonLink href="/contact?type=PARTNERSHIP">{t.common.becomePartner}</ButtonLink>
        <ButtonLink href="/contact" variant="outline-light">{t.common.contactOurTeam}</ButtonLink>
      </PageHero>

      <GlobalSection showCta={false} />

      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={g.approachEyebrow} title={g.approachTitle} highlight={g.approachHighlight} />
          <div className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {g.approach.map(({ title, body }, i) => {
              const I = icons[i];
              return (
                <Reveal key={title} delay={i * 0.12} className="group relative rounded-[24px] bg-mist p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-forest-700">
                  <span className="absolute right-6 top-6 font-display text-5xl font-extrabold text-forest-900/5 transition-colors group-hover:text-white/10">0{i + 1}</span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-emerald-600 shadow-card transition-colors group-hover:bg-emerald-500 group-hover:text-forest-950"><I className="h-6 w-6" /></span>
                  <h3 className="mt-8 font-display text-2xl font-bold text-forest-900 transition-colors group-hover:text-white">{title}</h3>
                  <p className="mt-2 text-slate-ink transition-colors group-hover:text-white/70">{body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <CtaSection t={t} />
    </>
  );
}
