import type { Metadata } from "next";
import { Info, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { toCard } from "@/components/projects/to-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";
import { CtaSection } from "@/components/home/cta-section";
import { images } from "@/content/site";
import { getPublishedProjects } from "@/lib/queries";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export const revalidate = 300;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: { absolute: t.meta.projectsTitle }, description: t.meta.projectsDesc, alternates: alternatesFor(locale, "/our-projects") };
}

export default async function ProjectsPage({ params }: LocaleParams) {
  const { locale, t } = await getI18n(params);
  const p = t.projectsPage;
  const f = t.review.founder;
  const all = await getPublishedProjects(locale);
  const company = all.filter((x) => x.kind === "COMPANY");
  const founder = all.filter((x) => x.kind === "FOUNDER_EXPERIENCE");

  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={t.projects.eyebrow} title={t.projects.title} highlight={t.projects.highlight} intro={p.intro} image={images.team} crumbs={[{ label: t.projects.eyebrow }]}>
        <ButtonLink href="#portfolio">{t.projects.explore}</ButtonLink>
        <ButtonLink href="/contact?type=PROPOSAL" variant="outline-light">{t.projects.discuss}</ButtonLink>
      </PageHero>

      <section id="portfolio" className="scroll-mt-28 pt-20 lg:pt-24">
        <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.review.companyWorkEyebrow} title={p.portfolioTitle} />
          <Reveal className="flex max-w-md items-start gap-3 rounded-2xl bg-mist p-5 text-sm text-slate-ink">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <span>{p.permissionNote} <strong className="text-forest-800">{p.proposedWord}</strong>.</span>
          </Reveal>
        </div>
        <div className="mt-10">
          {company.length > 0 ? (
            <ProjectShowcase projects={company.map(toCard)} variant="bands" />
          ) : (
            <div className="container-x"><p className="rounded-2xl bg-mist p-10 text-center text-slate-ink">{p.empty}</p></div>
          )}
        </div>
      </section>

      {founder.length > 0 && (
        <section className="border-t-4 border-emerald-500/30 pt-20 lg:pt-24">
          <div className="container-x">
            <SectionHeading eyebrow={f.eyebrow} title={f.title} />
            <p className="mt-6 flex max-w-3xl items-start gap-3 rounded-2xl bg-amber-50 p-5 text-sm text-amber-900">
              <Info className="mt-0.5 h-5 w-5 shrink-0" /> {f.note}
            </p>
          </div>
          <div className="mt-6">
            <ProjectShowcase projects={founder.map(toCard)} variant="bands" showFilters={false} />
          </div>
        </section>
      )}

      <div className="h-20" />
      <CtaSection t={t} />
    </>
  );
}
