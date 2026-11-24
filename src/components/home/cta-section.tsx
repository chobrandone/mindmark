import Image from "next/image";
import { Mail, MessageSquareText, Handshake } from "lucide-react";
import { Link } from "@/i18n/provider";
import { ButtonLink } from "@/components/ui/button";
import { AnimatedHeading, Reveal } from "@/components/ui/motion";
import { images } from "@/content/site";
import type { I18nProps } from "@/i18n/config";

const cardMeta = [
  { Icon: MessageSquareText, href: "/contact?type=PROPOSAL" },
  { Icon: Handshake, href: "/contact?type=PARTNERSHIP" },
  { Icon: Mail, href: "/contact" },
];

export function CtaSection({ t }: Pick<I18nProps, "t">) {
  return (
    <section className="relative px-4 pb-24 pt-4 sm:px-6 lg:pb-32">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[36px] bg-forest-800">
        <Image src={images.contact} alt="" fill sizes="100vw" className="object-cover opacity-25 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-900/90 to-forest-800/60" />
        <div className="grid-lines-dark absolute inset-0" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-400/30 blur-[100px]" />
        <div className="pointer-events-none absolute -right-[10%] top-0 hidden h-full w-[38%] -skew-x-[14deg] border-l-[10px] border-emerald-500/70 bg-emerald-500/10 lg:block" />

        <div className="relative grid gap-12 px-6 py-16 sm:px-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-16 lg:py-24">
          <div>
            <Reveal><span className="eyebrow eyebrow-light">{t.cta.eyebrow}</span></Reveal>
            <AnimatedHeading text={t.cta.title} highlight={t.cta.highlight} className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl" />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-lg text-white/70">{t.cta.body}</p>
            </Reveal>
            <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/contact?type=PROPOSAL">{t.common.requestProposal}</ButtonLink>
              <ButtonLink href="/contact" variant="outline-light">{t.common.contactOurTeam}</ButtonLink>
            </Reveal>
          </div>
          <div className="grid gap-4">
            {t.cta.cards.map(({ title, body }, i) => {
              const { Icon, href } = cardMeta[i];
              return (
                <Reveal key={title} delay={0.15 * i}>
                  <Link href={href} className="group flex items-center gap-5 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur transition-all duration-500 hover:translate-x-1 hover:bg-white hover:ring-white">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-emerald-500 text-forest-950"><Icon className="h-6 w-6" /></span>
                    <span>
                      <span className="block font-display text-lg font-bold text-white transition-colors group-hover:text-forest-900">{title}</span>
                      <span className="block text-sm text-white/60 transition-colors group-hover:text-slate-ink">{body}</span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
