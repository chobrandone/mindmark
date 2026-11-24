import Image from "next/image";
import { Link } from "@/i18n/provider";
import { ChevronRight } from "lucide-react";
import { AnimatedHeading, Reveal } from "@/components/ui/motion";

export function PageHero({
  eyebrow, title, intro, image, crumbs = [], highlight, children, homeLabel = "Home",
}: {
  homeLabel?: string; eyebrow: string; title: string; intro?: string; image: string; crumbs?: { label: string; href?: string }[]; highlight?: string[]; children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-900 pb-20 pt-[150px] text-white lg:pb-28 lg:pt-[200px]">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-900/90 to-forest-900/40" />
      <div className="grid-lines-dark absolute inset-0" />
      <div className="pointer-events-none absolute -right-[12%] top-0 hidden h-full w-[34%] -skew-x-[14deg] border-l-[8px] border-emerald-500/70 bg-emerald-500/[0.07] lg:block" />

      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60">
          <Link href="/" className="hover:text-emerald-300">{homeLabel}</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <ChevronRight className="h-3.5 w-3.5" />
              {c.href ? <Link href={c.href} className="hover:text-emerald-300">{c.label}</Link> : <span className="text-emerald-300">{c.label}</span>}
            </span>
          ))}
        </nav>
        <Reveal><span className="eyebrow eyebrow-light">{eyebrow}</span></Reveal>
        <AnimatedHeading as="h1" immediate text={title} highlight={highlight} className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl" />
        {intro && (
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.4} className="mt-9 flex flex-wrap gap-4">{children}</Reveal>}
      </div>
    </section>
  );
}
