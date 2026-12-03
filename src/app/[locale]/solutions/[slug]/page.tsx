import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, FileCheck2, Users } from "lucide-react";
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
import { getBookingEnabled, getPublishedProjects } from "@/lib/queries";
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

const formType = { DIASPORA: "PARTNERSHIP", TECHNOLOGY: "AI_DEMO" } as const;

export default async function DivisionPage({ params }: Props) {
  const { locale, t, c } = await getI18n(params);
  const { slug } = await params;
  const d = c.divisions.find((x) => x.slug === slug);
  if (!d) notFound();
  const p = t.divisionPage;
  const r = t.review;
  const [projects, bookingEnabled] = await Promise.all([getPublishedProjects(locale, d.key), getBookingEnabled()]);
  const others = c.divisions.filter((x) => x.slug !== d.slug);
  const type = (formType as Record<string, "PARTNERSHIP" | "AI_DEMO">)[d.key] ?? "PROPOSAL";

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
        itemListElement: d.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.description } })),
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
    { id: "commission", label: r.commission.eyebrow },
    { id: "receive", label: r.receive.eyebrow },
    { id: "inquire", label: d.cta.primary },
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
        <ButtonLink href="#inquire">{d.cta.primary}</ButtonLink>
        {d.key === "DIASPORA" ? (
          <ButtonLink href="/join" variant="outline-light">{t.common.joinNetwork}</ButtonLink>
        ) : bookingEnabled ? (
          <ButtonLink href={`/book-consultation?service=${d.key}`} variant="outline-light">{t.common.bookConsultation}</ButtonLink>
        ) : null}
      </PageHero>

      <nav aria-label={d.title} className="sticky top-[72px] z-30 border-b border-mist-200 bg-white/90 backdrop-blur-xl">
        <div className="container-x flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-forest-800 transition-colors hover:bg-mist">{s.label}</a>
          ))}
        </div>
      </nav>

      {/* Overview + who we serve */}
      <section id="overview" className="scroll-mt-36 py-20 lg:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow={p.overview} title={d.tagline} />
            <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-slate-ink">{d.intro}</p></Reveal>
            <Reveal delay={0.15} className="mt-8 flex gap-4 rounded-2xl bg-mist p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest-700 text-emerald-300"><Users className="h-5 w-5" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">{p.whoWeServe}</p>
                <p className="mt-1.5 font-medium leading-relaxed text-forest-900">{d.whoWeServe}</p>
              </div>
            </Reveal>
          </div>
          <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src={d.image} alt="" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      {/* What you can commission */}
      <section id="commission" className="scroll-mt-36 bg-mist py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow={r.commission.eyebrow} title={r.commission.title} />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.services.map((s) => (
              <StaggerItem key={s.title} className="rounded-[22px] bg-white p-7 ring-1 ring-forest-900/5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-700 text-emerald-300"><Icon name={d.icon} className="h-5 w-5" /></span>
                <h3 className="mt-5 font-display text-lg font-bold text-forest-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">{s.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Division-specific focus: events support, U.S.–Cameroon corridor, AI workflows */}
      {d.focus && (
        <section className="py-20 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow={d.shortTitle} title={d.focus.title} />
            <ol className={`mt-12 grid gap-4 ${d.focus.items.length > 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {d.focus.items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.05} className="rounded-2xl border border-mist-200 p-6">
                  <span className="font-display text-sm font-extrabold text-emerald-600">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-forest-900">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-ink">{it.body}</p>
                </Reveal>
              ))}
            </ol>
            {d.focus.note && <p className="mt-6 text-sm italic text-slate-ink">{d.focus.note}</p>}
          </div>
        </section>
      )}

      {/* What you receive */}
      <section id="receive" className="scroll-mt-36 bg-forest-900 py-20 text-white lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading dark eyebrow={r.receive.eyebrow} title={r.receive.title} />
            <Reveal delay={0.1}><p className="mt-5 text-white/70">{r.receive.note}</p></Reveal>
          </div>
          <ul className="grid gap-3">
            {d.deliverables.map((x, i) => (
              <Reveal key={x} delay={i * 0.05} className="flex items-center gap-4 rounded-2xl bg-white/[0.06] px-5 py-4 ring-1 ring-white/10">
                <FileCheck2 className="h-5 w-5 shrink-0 text-emerald-300" />
                <span className="font-semibold">{x}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {d.extras && (
        <section className="py-20">
          <div className="container-x">
            <SectionHeading eyebrow={p.geoEyebrow} title={p.geoTitle} />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

      {d.key === "DIASPORA" && (
        <section className="pb-20">
          <div className="container-x grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-[28px] bg-forest-800 p-10 text-white">
              <h2 className="font-display text-2xl font-extrabold">{r.diasporaInvite.title}</h2>
              <p className="mt-3 text-white/70">{r.diasporaInvite.body}</p>
              <div className="mt-7"><ButtonLink href="#inquire">{d.cta.primary}</ButtonLink></div>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[28px] border-2 border-dashed border-emerald-500/40 bg-mist p-10">
              <span className="inline-flex rounded-full bg-amber-300 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-950">{p.initiativeBadge}</span>
              <h2 className="mt-4 font-display text-xl font-extrabold text-forest-900">{p.initiativeTitle}</h2>
              <p className="mt-3 text-sm text-slate-ink">{p.initiativeBody}</p>
              <div className="mt-6"><ButtonLink href="/contact?type=DIASPORA" variant="outline">{p.registerInterest}</ButtonLink></div>
            </Reveal>
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="pb-20">
          <div className="container-x">
            <SectionHeading eyebrow={p.relatedEyebrow} title={p.relatedTitle} />
            <div className="mt-10"><ProjectShowcase projects={projects.map(toCard)} /></div>
          </div>
        </section>
      )}

      <section id="inquire" className="scroll-mt-36 bg-mist py-20 lg:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow={p.getStarted} title={d.cta.primary} intro={p.getStartedIntro} />
            <ul className="mt-8 space-y-2.5">
              {d.deliverables.slice(0, 3).map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-sm font-medium text-forest-900"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{x}</li>
              ))}
            </ul>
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
            <InquiryForm defaultType={type} lockType defaultService={d.title} submitLabel={d.cta.primary} />
          </div>
        </div>
      </section>
    </>
  );
}
