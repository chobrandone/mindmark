import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Target, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { ProcessSection } from "@/components/home/process-section";
import { TeamSection } from "@/components/home/team-section";
import { CtaSection } from "@/components/home/cta-section";
import { WhySection } from "@/components/home/why-section";
import { ButtonLink } from "@/components/ui/button";
import { images } from "@/content/site";
import { getTeam } from "@/lib/queries";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export const revalidate = 300;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: { absolute: t.meta.aboutTitle }, description: t.meta.aboutDesc, alternates: alternatesFor(locale, "/about") };
}

export default async function AboutPage({ params }: LocaleParams) {
  const { locale, t, c } = await getI18n(params);
  const a = t.aboutPage;
  const team = await getTeam(locale);
  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={a.eyebrow} title={a.title} highlight={a.highlight} intro={a.intro} image={images.office} crumbs={[{ label: a.eyebrow }]} />

      <section className="py-24 lg:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={a.whoEyebrow} title={a.whoTitle} highlight={a.whoHighlight} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-slate-ink">{a.whoP1}</p>
              <p className="mt-4 text-lg leading-relaxed text-slate-ink">{a.whoP2}</p>
            </Reveal>
          </div>
          <div className="relative">
            <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-lift">
              <Image src={images.handshake} alt={a.handshakeAlt} fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
            </ImageReveal>
            <div className="dot-pattern absolute -bottom-6 -right-6 -z-10 h-40 w-40" />
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 lg:py-28">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            { Icon: Target, title: t.homeAbout.missionTitle, body: t.homeAbout.mission },
            { Icon: Eye, title: t.homeAbout.visionTitle, body: t.homeAbout.vision },
            { Icon: HeartHandshake, title: a.commitmentTitle, body: a.commitment },
          ].map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.1} className={`group rounded-[24px] p-9 transition-all duration-500 hover:-translate-y-1 ${i === 1 ? "bg-forest-700 text-white" : "bg-white shadow-card"}`}>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl ${i === 1 ? "bg-emerald-500 text-forest-950" : "bg-emerald-500/10 text-emerald-600"}`}>
                <Icon className="h-7 w-7" strokeWidth={1.5} />
              </span>
              <h2 className={`mt-7 font-display text-2xl font-bold ${i === 1 ? "text-white" : "text-forest-900"}`}>{title}</h2>
              <p className={`mt-3 leading-relaxed ${i === 1 ? "text-white/75" : "text-slate-ink"}`}>{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={a.valuesEyebrow} title={a.valuesTitle} highlight={a.valuesHighlight} />
          <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.coreValues.map((v, i) => (
              <StaggerItem key={v.title} className="group relative overflow-hidden rounded-2xl border border-mist-200 p-8 transition-colors duration-500 hover:border-transparent hover:bg-forest-800">
                <span className="font-display text-5xl font-extrabold text-mist-200 transition-colors group-hover:text-emerald-500/30">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-forest-900 transition-colors group-hover:text-white">{v.title}</h3>
                <p className="mt-2 text-slate-ink transition-colors group-hover:text-white/70">{v.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <WhySection t={t} c={c} />
      <ProcessSection steps={a.approach} eyebrow={a.approachEyebrow} title={a.approachTitle} />
      <TeamSection members={team} t={t} />

      <section className="pb-8">
        <div className="container-x flex flex-col items-center gap-6 text-center">
          <p className="font-display text-2xl font-bold text-forest-900">{a.exploreLine}</p>
          <ButtonLink href="/solutions">{t.common.exploreSolutions}</ButtonLink>
        </div>
      </section>
      <div className="h-16" />
      <CtaSection t={t} />
    </>
  );
}
