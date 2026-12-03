import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, Building2, Flag } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/motion";
import { ButtonLink } from "@/components/ui/button";
import { images } from "@/content/site";
import { getProjectBySlug } from "@/lib/queries";
import { alternatesFor } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

export const revalidate = 300;
type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await getI18n(params);
  const { slug } = await params;
  const p = await getProjectBySlug(slug, locale);
  if (!p) return {};
  return { title: p.title, description: p.summary.slice(0, 160), alternates: alternatesFor(locale, `/our-projects/${p.slug}`) };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, t, c } = await getI18n(params);
  const { slug } = await params;
  const p = await getProjectBySlug(slug, locale);
  if (!p) notFound();
  const d = t.projectDetail;
  const div = c.divisions.find((x) => x.key === p.division)!;
  const blocks = [
    { title: t.review.scope, body: p.scope },
    { title: d.objectives, body: p.objectives },
    { title: d.role, body: p.role },
    { title: d.deliverables, body: p.deliverables },
    { title: d.results, body: p.results },
  ].filter((b) => b.body);
  const status = t.projects.status[p.status];

  return (
    <>
      <PageHero
        homeLabel={t.common.home}
        eyebrow={status}
        title={p.title}
        image={p.imageUrl || div.detailImage || images.office}
        crumbs={[{ label: t.projects.eyebrow, href: "/our-projects" }, { label: p.title.length > 40 ? p.title.slice(0, 40) + "…" : p.title }]}
      />
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_340px]">
          <div>
            {p.kind === "FOUNDER_EXPERIENCE" && (
              <p className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900"><strong>{t.review.founder.eyebrow}.</strong> {t.review.founder.note}</p>
            )}
            {p.status === "PROPOSED" && (
              <p className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900">{d.proposedNotice}</p>
            )}
            <Reveal><p className="text-xl leading-relaxed text-forest-900">{p.summary}</p></Reveal>
            <div className="mt-12 space-y-10">
              {blocks.map((b) => (
                <Reveal key={b.title}>
                  <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-forest-900"><CheckCircle2 className="h-6 w-6 text-emerald-500" />{b.title}</h2>
                  <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-ink">{b.body}</p>
                </Reveal>
              ))}
            </div>
            {p.imageUrl && (
              <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-[28px]">
                <Image src={p.imageUrl} alt={p.title} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
              </div>
            )}
            {p.gallery.length > 0 && (
              <div className="mt-14">
                <h2 className="font-display text-2xl font-bold text-forest-900">{t.projectsExtra.gallery}</h2>
                <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
                  {p.gallery.map((src, i) => (
                    <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={src} alt={`${p.title} — ${i + 1}`} fill sizes="(min-width:768px) 20vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <aside className="h-fit space-y-5 rounded-[24px] bg-forest-900 p-8 text-white lg:sticky lg:top-28">
            <Meta Icon={Flag} label={d.status} value={status} />
            <Meta Icon={Building2} label={d.division} value={div.title} />
            <Meta Icon={MapPin} label={d.location} value={p.location} />
            {p.client && p.clientConsent && <Meta Icon={Building2} label={d.client} value={p.client} />}
            {p.videoUrl && <a href={p.videoUrl} target="_blank" rel="noopener noreferrer" className="block text-sm font-semibold text-emerald-300 underline">{t.review.watchVideo}</a>}
            <div className="pt-4"><ButtonLink href="/contact?type=PROPOSAL" className="w-full">{t.projects.discuss}</ButtonLink></div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Meta({ Icon, label, value }: { Icon: typeof Flag; label: string; value: string }) {
  return (
    <div className="flex gap-4 border-b border-white/10 pb-5">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-white/50">{label}</p>
        <p className="mt-1 font-semibold">{value}</p>
      </div>
    </div>
  );
}
