import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SignupForm } from "@/components/forms/signup-form";
import { Reveal } from "@/components/ui/motion";
import { images } from "@/content/site";
import { alternatesFor } from "@/i18n/config";
import { getI18n, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.joinTitle, description: t.meta.joinDesc, alternates: alternatesFor(locale, "/join") };
}

export default async function JoinPage({ params }: LocaleParams) {
  const { t } = await getI18n(params);
  const j = t.join;
  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={j.eyebrow} title={j.title} highlight={j.highlight} intro={j.intro} image={images.team} crumbs={[{ label: t.common.joinNetwork }]} />
      <section className="bg-mist py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal className="space-y-4 lg:pt-4">
            {j.benefits.map((x) => (
              <p key={x} className="flex items-start gap-3 font-semibold text-forest-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" /> {x}
              </p>
            ))}
          </Reveal>
          <div className="rounded-[28px] bg-white p-7 shadow-card ring-1 ring-forest-900/5 sm:p-10">
            <SignupForm />
          </div>
        </div>
      </section>
    </>
  );
}
