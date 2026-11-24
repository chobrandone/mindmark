import { PageHero } from "./page-hero";
import { images } from "@/content/site";
import type { Dictionary } from "@/i18n/config";

export function LegalPage({ title, t, children }: { title: string; t: Dictionary; children: React.ReactNode }) {
  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={t.legal.eyebrow} title={title} image={images.office} crumbs={[{ label: title }]} />
      <section className="py-20">
        <div className="container-x max-w-3xl">
          <p className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900">{t.legal.draft}</p>
          <p className="mt-8 text-sm text-slate-ink">{t.legal.updated} {t.legal.date}</p>
          <div className="prose-legal mt-4">{children}</div>
        </div>
      </section>
    </>
  );
}
