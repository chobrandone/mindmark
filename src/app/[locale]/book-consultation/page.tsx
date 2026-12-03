import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { BookingWidget } from "@/components/booking/booking-widget";
import { Reveal } from "@/components/ui/motion";
import { images } from "@/content/site";
import { alternatesFor } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { notFound } from "next/navigation";
import { getBookingEnabled } from "@/lib/queries";

// Reads ?type= / ?service= from the URL, so render per request.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ service?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.meta.bookingTitle, description: t.meta.bookingDesc, alternates: alternatesFor(locale, "/book-consultation") };
}

export default async function BookConsultationPage({ params, searchParams }: Props) {
  const { t } = await getI18n(params);
  // Hidden until an admin enables booking (calendar configured).
  if (!(await getBookingEnabled())) notFound();
  const { service } = await searchParams;
  const b = t.booking;
  return (
    <>
      <PageHero homeLabel={t.common.home} eyebrow={b.eyebrow} title={b.title} highlight={b.highlight} intro={b.intro} image={images.meeting} crumbs={[{ label: t.common.bookConsultation }]} />
      <section className="bg-mist py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.55fr_1.45fr]">
          <Reveal className="space-y-4 lg:pt-4">
            {b.benefits.map((x) => (
              <p key={x} className="flex items-start gap-3 font-semibold text-forest-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" /> {x}
              </p>
            ))}
          </Reveal>
          <BookingWidget defaultService={service} />
        </div>
      </section>
    </>
  );
}
