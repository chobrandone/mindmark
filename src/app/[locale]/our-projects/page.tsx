import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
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
  const projects = await getPublishedProjects(locale);
  const confirmed = projects.filter((x) => x.status !== "PROPOSED").length;

  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={t.projects.eyebrow} title={t.projects.title} highlight={t.projects.highlight} intro={p.intro} image={images.team} crumbs={[{ label: t.projects.eyebrow }]}>
        <ButtonLink href="#portfolio">{t.projects.explore}</ButtonLink>
        <ButtonLink href="/contact?type=PROPOSAL" variant="outline-light">{t.projects.discuss}</ButtonLink>
      </PageHero>

      <section id="portfolio" className="scroll-mt-28 py-24 lg:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow={p.portfolio} title={p.portfolioTitle} />
            <Reveal className="flex max-w-md items-start gap-3 rounded-2xl bg-mist p-5 text-sm text-slate-ink">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span>{p.permissionNote} <strong className="text-forest-800">{p.proposedWord}</strong>.</span>
            </Reveal>
          </div>
          <div className="mt-12">
            {projects.length > 0 ? (
              <ProjectShowcase projects={projects.map(toCard)} variant="profiles" />
            ) : (
              <p className="rounded-2xl bg-mist p-10 text-center text-slate-ink">{p.empty}</p>
            )}
          </div>
          {confirmed === 0 && projects.length > 0 && <p className="mt-10 text-center text-sm text-slate-ink">{p.pending}</p>}
        </div>
      </section>
      <CtaSection t={t} />
    </>
  );
}
