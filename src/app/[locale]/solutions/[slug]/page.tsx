import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Users } from "lucide-react";
import { Link } from "@/i18n/provider";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { Icon } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/button";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { toCard } from "@/components/projects/to-card";
import { divisions } from "@/content/site";
import { getPackages, getPublishedProjects } from "@/lib/queries";
import { PackagesSection } from "@/components/divisions/packages-section";
import { alternatesFor, localizePath, locales } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

export const revalidate = 300;
type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => divisions.map((d) => ({ locale, slug: d.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, c } = await getI18n(params);
  const { slug } = await params;
  const d = c.divisions.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: d.seoTitle, description: `${d.tagline} ${d.summary}`, alternates: alternatesFor(locale, `/solutions/${d.slug}`) };
}

const formType = { DIASPORA: "DIASPORA", TECHNOLOGY: "AI_DEMO" } as const;

export default async function DivisionPage({ params }: Props) {
  const { locale, t, c } = await getI18n(params);
  const { slug } = await params;
  const d = c.divisions.find((x) => x.slug === slug);
  if (!d) notFound();
  const p = t.divisionPage;
  const [projects, packages] = await Promise.all([getPublishedProjects(locale, d.key), getPackages(locale, d.key)]);
  const others = c.divisions.filter((x) => x.slug !== d.slug);
  const type = (formType as Record<string, "DIASPORA" | "AI_DEMO">)[d.key] ?? "PROPOSAL";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const pageUrl = `${siteUrl}${localizePath(locale, `/solutions/${d.slug}`)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: d.title,
      description: d.summary,
      serviceType: d.title,
      url: pageUrl,
      areaServed: ["Africa", "Europe", "North America", "South America"],
      provider: { "@type": "Organization", name: "Mind Mark International", url: siteUrl },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: d.title,
        itemListElement: [...d.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.description } })),
          ...packages.map((pk) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: pk.name, description: pk.summary } }))],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.common.home, item: `${siteUrl}${localizePath(locale, "/")}` },
        { "@type": "ListItem", position: 2, name: t.solutionsPage.eyebrow, item: `${siteUrl}${localizePath(locale, "/solutions")}` },
        { "@type": "ListItem", position: 3, name: d.title, item: pageUrl },
      ],
    },
  ];
  const sections = [
    { id: "overview", label: p.overview },
    { id: "services", label: t.packages.catalogEyebrow },
    ...(packages.length ? [{ id: "packages", label: t.packages.eyebrow }] : []),
    { id: "inquire", label: p.getStarted },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        homeLabel={t.common.home}
        eyebrow={`${t.common.division} ${d.number}`}
        title={d.title}
        intro={d.tagline}
        image={d.detailImage}
        crumbs={[{ label: t.solutionsPage.eyebrow, href: "/solutions" }, { label: d.shortTitle }]}
      >
        <ButtonLink href="#inquire">{d.key === "EVENTS" ? t.packages.commercialProposal : d.cta.primary}</ButtonLink>
        <ButtonLink href={`/book-consultation?service=${encodeURIComponent(d.key)}`} variant="outline-light">{t.common.bookConsultation}</ButtonLink>
      </PageHero>

      {/* In-page navigation */}
      <nav aria-label={d.title} className="sticky top-[72px] z-30 border-b border-mist-200 bg-white/90 backdrop-blur-xl">
        <div className="container-x flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-forest-800 transition-colors hover:bg-mist">{s.label}</a>
          ))}
        </div>
      </nav>

      <section id="overview" className="scroll-mt-36 py-24 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow={p.overview} title={d.tagline} />
            <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-slate-ink">{d.intro}</p></Reveal>
          </div>
          <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-lift">
            <Image src={d.image} alt="" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      <section id="services" className="scroll-mt-36 bg-mist py-24 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={t.packages.catalogEyebrow} title={p.deliverTitle} />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.services.map((s, i) => (
              <StaggerItem key={s.title} className="group relative overflow-hidden rounded-[22px] bg-white p-8 shadow-card ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-700 text-emerald-300 transition-colors duration-500 group-hover:bg-emerald-500 group-hover:text-forest-950">
                    <Icon name={d.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-bold text-forest-900/20">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-forest-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">{s.description}</p>
                <span className="absolute bottom-0 left-0 h-1 w-0 bg-emerald-500 transition-all duration-500 group-hover:w-full" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <PackagesSection items={packages} t={t} />

      {d.process && (
        <section className="py-24">
          <div className="container-x">
            <SectionHeading align="center" eyebrow={p.processEyebrow} title={p.processTitle} />
            <ol className="mt-14 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {d.process.map((step, i) => (
                <Reveal key={step} delay={i * 0.1} className="relative rounded-2xl bg-forest-800 p-6 text-center text-white">
                  <span className="font-display text-3xl font-extrabold text-emerald-300">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-display font-bold">{step}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {d.extras && (
        <section className="py-24">
          <div className="container-x">
            <SectionHeading eyebrow={d.key === "DIASPORA" ? p.geoEyebrow : p.techEyebrow} title={d.key === "DIASPORA" ? p.geoTitle : p.techTitle} />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {d.extras.map((x, i) => (
                <Reveal key={x.title} delay={i * 0.08} className="rounded-2xl border border-mist-200 p-7">
                  <span className="block h-1 w-10 rounded bg-emerald-500" />
                  <h3 className="mt-5 font-display text-lg font-bold text-forest-900">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-ink">{x.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-forest-900 py-20 text-white">
        <div className="container-x grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center">
          <span className="grid h-20 w-20 place-items-center rounded-3xl bg-emerald-500 text-forest-950"><Users className="h-9 w-9" /></span>
          <div>
            <p className="eyebrow eyebrow-light">{p.whoWeServe}</p>
            <p className="mt-3 font-display text-2xl font-bold leading-snug lg:text-3xl">{d.whoWeServe}</p>
          </div>
        </div>
      </section>

      {d.key === "DIASPORA" && (
        <section className="py-24">
          <div className="container-x">
            <Reveal className="relative overflow-hidden rounded-[28px] border-2 border-dashed border-emerald-500/40 bg-mist p-10 lg:p-14">
              <span className="inline-flex rounded-full bg-amber-300 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-950">{p.initiativeBadge}</span>
              <h2 className="mt-5 max-w-3xl font-display text-3xl font-extrabold text-forest-900">{p.initiativeTitle}</h2>
              <p className="mt-4 max-w-3xl text-lg text-slate-ink">{p.initiativeBody}</p>
              <p className="mt-6 max-w-3xl text-slate-ink"><strong className="text-forest-800">{p.visionLabel}</strong> {p.vision}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/contact?type=DIASPORA">{p.registerInterest}</ButtonLink>
                <ButtonLink href="/join" variant="outline">{t.common.joinNetwork}</ButtonLink>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="py-24">
          <div className="container-x">
            <SectionHeading eyebrow={p.relatedEyebrow} title={p.relatedTitle} />
            <div className="mt-10"><ProjectShowcase projects={projects.map(toCard)} /></div>
          </div>
        </section>
      )}

      <section id="inquire" className="scroll-mt-36 bg-mist py-24 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow={p.getStarted} title={d.cta.primary} intro={p.getStartedIntro} />
            <div className="mt-10 space-y-3">
              <p className="text-sm font-bold uppercase tracking-wider text-forest-700">{p.otherDivisions}</p>
              {others.map((o) => (
                <Link key={o.slug} href={`/solutions/${o.slug}`} className="group flex items-center justify-between rounded-xl bg-white px-5 py-4 text-sm font-semibold text-forest-900 ring-1 ring-forest-900/5 transition-colors hover:bg-forest-700 hover:text-white">
                  <span className="flex items-center gap-3"><Icon name={o.icon} className="h-4 w-4 text-emerald-600 group-hover:text-emerald-300" />{o.title}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] bg-white p-7 shadow-card sm:p-10">
            <InquiryForm defaultType={type} defaultService={d.title} submitLabel={d.cta.primary} />
          </div>
        </div>
      </section>
    </>
  );
}
