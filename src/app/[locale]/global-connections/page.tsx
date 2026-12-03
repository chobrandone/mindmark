import type { Metadata } from "next";
import { Building, Handshake, Info, MapPinned, Network, Sparkles, Target, TrendingUp, Globe2 } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { GlobalSection } from "@/components/home/global-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { ButtonLink } from "@/components/ui/button";
import { images } from "@/content/site";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.globalTitle, description: t.meta.globalDesc, alternates: alternatesFor(locale, "/global-connections") };
}

const approachIcons = [Network, Handshake, Sparkles, TrendingUp];

export default async function GlobalConnectionsPage({ params }: LocaleParams) {
  const { t } = await getI18n(params);
  const g = t.globalPage;
  const r = t.review.global;
  const tiers = [
    { Icon: Building, label: r.baseLabel, title: r.baseTitle, body: r.baseBody, tone: "dark" },
    { Icon: Target, label: r.focusLabel, title: r.focusTitle, body: r.focusBody, tone: "green" },
    { Icon: Globe2, label: r.marketsLabel, title: r.marketsTitle, body: r.marketsBody, tone: "light" },
    { Icon: MapPinned, label: r.devLabel, title: r.devTitle, body: r.devBody, tone: "outline" },
  ] as const;
  const toneCls = {
    dark: "bg-forest-900 text-white",
    green: "bg-emerald-500 text-forest-950",
    light: "bg-mist text-forest-900",
    outline: "border-2 border-dashed border-mist-200 text-forest-900",
  };

  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={g.eyebrow} title={g.title} highlight={g.highlight} intro={g.intro} image={images.globe} crumbs={[{ label: g.eyebrow }]}>
        <ButtonLink href="/contact?type=PARTNERSHIP">{r.partnerCta}</ButtonLink>
        <ButtonLink href="/contact" variant="outline-light">{t.common.contactOurTeam}</ButtonLink>
      </PageHero>

      {/* Where we are vs. where we work vs. what is being built */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {tiers.map(({ Icon, label, title, body, tone }, i) => (
              <Reveal key={label} delay={i * 0.06} className={`flex flex-col rounded-[24px] p-8 ${toneCls[tone]}`}>
                <Icon className="h-7 w-7 opacity-80" />
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] opacity-70">{label}</p>
                <h2 className="mt-2 font-display text-2xl font-extrabold">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed opacity-80">{body}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm text-slate-ink"><Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {r.note}</p>
        </div>
      </section>

      <GlobalSection showCta={false} />

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={g.approachEyebrow} title={g.approachTitle} highlight={g.approachHighlight} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {g.approach.map(({ title, body }, i) => {
              const I = approachIcons[i];
              return (
                <Reveal key={title} delay={i * 0.08} className="rounded-[24px] bg-mist p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-emerald-600 shadow-card"><I className="h-6 w-6" /></span>
                  <h3 className="mt-6 font-display text-xl font-bold text-forest-900">{title}</h3>
                  <p className="mt-2 text-slate-ink">{body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <Reveal className="flex flex-col items-start gap-6 rounded-[28px] bg-forest-800 p-10 text-white lg:flex-row lg:items-center lg:justify-between lg:p-14">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold">{r.partnerTitle}</h2>
              <p className="mt-3 text-white/70">{r.partnerBody}</p>
            </div>
            <ButtonLink href="/contact?type=PARTNERSHIP" className="shrink-0">{r.partnerCta}</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
