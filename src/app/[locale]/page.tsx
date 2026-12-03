import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services-section";
import { WhoWeServe } from "@/components/home/who-we-serve";
import { GlobalSection } from "@/components/home/global-section";
import { AiBand } from "@/components/home/ai-band";
import { Testimonials } from "@/components/home/testimonials";
import { CtaSection } from "@/components/home/cta-section";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { toCard } from "@/components/projects/to-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";
import { getPublishedProjects, getTestimonials } from "@/lib/queries";
import { getI18n, type LocaleParams } from "@/i18n/server";

export const revalidate = 300;

/** Homepage sequence (Dec 2026 review): hero, five divisions, who we serve, featured work, global focus, AI, contact. */
export default async function HomePage({ params }: LocaleParams) {
  const { locale, t, c } = await getI18n(params);
  const [projects, testimonials] = await Promise.all([getPublishedProjects(locale), getTestimonials(locale)]);
  const featured = projects.filter((p) => p.kind === "COMPANY").slice(0, 3);

  return (
    <>
      <Hero />
      <ServicesSection t={t} c={c} />
      <WhoWeServe t={t} />

      {featured.length > 0 && (
        <section className="bg-mist py-20 lg:py-28">
          <div className="container-x">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} highlight={t.projects.highlight} intro={t.projects.intro} />
              <Reveal delay={0.1} className="shrink-0"><ButtonLink href="/our-projects" variant="secondary">{t.projects.explore}</ButtonLink></Reveal>
            </div>
            <div className="mt-12"><ProjectShowcase projects={featured.map(toCard)} /></div>
          </div>
        </section>
      )}
      <Testimonials items={testimonials} />

      <GlobalSection />
      <AiBand t={t} c={c} />
      <CtaSection t={t} />
    </>
  );
}
