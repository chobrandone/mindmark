import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@/i18n/provider";
import { PageHero } from "@/components/layout/page-hero";
import { Icon } from "@/components/ui/icons";
import { ImageReveal, Reveal } from "@/components/ui/motion";
import { ButtonLink } from "@/components/ui/button";
import { CtaSection } from "@/components/home/cta-section";
import { images } from "@/content/site";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.solutionsTitle, description: t.meta.solutionsDesc, alternates: alternatesFor(locale, "/solutions") };
}

export default async function SolutionsPage({ params }: LocaleParams) {
  const { t, c } = await getI18n(params);
  const s = t.solutionsPage;
  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={s.eyebrow} title={s.title} highlight={s.highlight} intro={s.intro} image={images.meeting} crumbs={[{ label: s.eyebrow }]}>
        <ButtonLink href="#divisions">{s.exploreDivision}</ButtonLink>
        <ButtonLink href="/contact?type=PROPOSAL" variant="outline-light">{t.common.requestProposal}</ButtonLink>
      </PageHero>

      <section id="divisions" className="scroll-mt-28 py-24 lg:py-32">
        <div className="container-x space-y-24 lg:space-y-32">
          {c.divisions.map((d, i) => (
            <article key={d.slug} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <div className="relative">
                  <ImageReveal className="relative aspect-[5/4] overflow-hidden rounded-[28px] shadow-lift">
                    <Image src={d.detailImage} alt="" fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent" />
                  </ImageReveal>
                  <span className={`absolute -top-6 grid h-24 w-24 place-items-center rounded-3xl bg-forest-700 font-display text-3xl font-extrabold text-emerald-300 shadow-lift ${i % 2 ? "-left-4 lg:-left-6" : "-right-4 lg:-right-6"}`}>
                    {d.number}
                  </span>
                </div>
              </div>
              <div>
                <Reveal>
                  <span className="inline-flex items-center gap-3 rounded-full bg-mist px-4 py-2 text-sm font-semibold text-forest-700">
                    <Icon name={d.icon} className="h-4 w-4 text-emerald-600" /> {t.common.division} {d.number}
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-forest-900 lg:text-4xl">{d.title}</h2>
                  <p className="mt-3 font-semibold text-emerald-600">{d.tagline}</p>
                  <p className="mt-5 text-lg leading-relaxed text-slate-ink">{d.summary}</p>
                </Reveal>
                <Reveal delay={0.1}>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {d.services.slice(0, 6).map((sv) => (
                      <li key={sv.title} className="flex items-start gap-2.5 text-sm font-medium text-forest-900">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600"><Check className="h-3 w-3" strokeWidth={3} /></span>
                        {sv.title}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/solutions/${d.slug}`} className="group mt-9 inline-flex items-center gap-3 font-bold text-forest-700">
                    {s.explore} {d.shortTitle}
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-forest-700 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-emerald-500 group-hover:text-forest-950">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaSection t={t} />
    </>
  );
}
