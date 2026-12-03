"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/icons";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { CookieSettingsLink } from "./cookie-consent";
import { Link, useI18n } from "@/i18n/provider";
import { site } from "@/content/site";

export function Footer() {
  const { t, c, bookingEnabled } = useI18n();
  const socials = [
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}` : "", label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-white">
      <div className="grid-lines-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 border-b border-white/10 py-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow eyebrow-light">{t.footer.stayConnected}</p>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{t.footer.newsletterTitle}</h2>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{c.site.footerBlurb}</p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition-colors hover:bg-emerald-500 hover:text-forest-950">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">{t.footer.quickLinks}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {c.nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-white/65 transition-colors hover:text-white">{n.label}</Link></li>
            ))}
            {bookingEnabled && <li><Link href="/book-consultation" className="text-white/65 transition-colors hover:text-white">{t.common.bookConsultation}</Link></li>}
            <li><Link href="/join" className="text-white/65 transition-colors hover:text-white">{t.common.joinNetwork}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">{t.footer.ourSolutions}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {c.divisions.map((d) => (
              <li key={d.slug}><Link href={`/solutions/${d.slug}`} className="text-white/65 transition-colors hover:text-white">{d.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">{t.footer.connect}</h3>
          <ul className="mt-5 space-y-4 text-sm text-white/65">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />{c.site.location}</li>
            {site.contact.email && <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a></li>}
            {site.contact.phone && <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><a href={`tel:${site.contact.phone}`} className="hover:text-white">{site.contact.phone}</a></li>}
          </ul>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:text-white">
            {t.footer.sendInquiry} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-4 pb-24 pt-6 text-xs md:pb-6 text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Mind Mark International. {t.footer.rights} · {c.site.tagline}</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-white">{t.footer.privacy}</Link>
            <Link href="/terms" className="hover:text-white">{t.footer.terms}</Link>
            <Link href="/cookie-policy" className="hover:text-white">{t.footer.cookies}</Link>
            <CookieSettingsLink />
          </div>
        </div>
      </div>
    </footer>
  );
}
