import { Hero } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhySection } from "@/components/home/why-section";
import { ProcessSection } from "@/components/home/process-section";
import { GlobalSection } from "@/components/home/global-section";
import { AiBand } from "@/components/home/ai-band";
import { Testimonials } from "@/components/home/testimonials";
import { TeamSection } from "@/components/home/team-section";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/home/cta-section";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";
import { getFaqs, getPublishedProjects, getTeam, getTestimonials } from "@/lib/queries";
import { getI18n, type LocaleParams } from "@/i18n/server";
import { toCard } from "@/components/projects/to-card";
import { LeadBand } from "@/components/home/lead-band";

export const revalidate = 300;

export default async function HomePage({ params }: LocaleParams) {
  const { locale, t, c } = await getI18n(params);
  const [projects, testimonials, team, faqs] = await Promise.all([getPublishedProjects(locale), getTestimonials(locale), getTeam(locale), getFaqs(locale)]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />
      <AboutSection t={t} c={c} />
      <ServicesSection t={t} c={c} />
      <WhySection t={t} c={c} />
      <ProcessSection />
      <GlobalSection />

      {projects.length > 0 && (
        <section className="py-24 lg:py-32">
          <div className="container-x">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} highlight={t.projects.highlight} intro={t.projects.intro} />
              <Reveal delay={0.2} className="shrink-0"><ButtonLink href="/our-projects" variant="secondary">{t.projects.explore}</ButtonLink></Reveal>
            </div>
            <div className="mt-12">
              <ProjectShowcase projects={projects.slice(0, 6).map(toCard)} />
            </div>
          </div>
        </section>
      )}

      <AiBand t={t} c={c} />
      <Testimonials items={testimonials} />
      <TeamSection members={team} t={t} />
      <LeadBand t={t} />
      <FaqSection faqs={faqs} />
      <CtaSection t={t} />
    </>
  );
}
