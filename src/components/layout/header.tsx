"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, MapPin, Mail, Languages } from "lucide-react";
import clsx from "clsx";
import { Logo } from "@/components/ui/logo";
import { Icon } from "@/components/ui/icons";
import { Link, useI18n } from "@/i18n/provider";
import { localizePath, stripLocale } from "@/i18n/config";
import { site } from "@/content/site";

/** Compact link to the same page in the other language (desktop header). */
function LanguageLink() {
  const { locale } = useI18n();
  const pathname = stripLocale(usePathname() || "/");
  const other = locale === "fr" ? "en" : "fr";
  return (
    <NextLink href={localizePath(other, pathname)} hrefLang={other} lang={other} aria-label={other === "fr" ? "Français" : "English"}
      className="grid h-10 min-w-10 place-items-center rounded-full bg-mist px-2.5 text-xs font-bold uppercase tracking-wider text-forest-800 transition-colors hover:bg-forest-700 hover:text-white">
      {other}
    </NextLink>
  );
}

function LanguageSwitch({ dark = false }: { dark?: boolean }) {
  const { locale, t } = useI18n();
  const pathname = stripLocale(usePathname() || "/");
  return (
    <div className={clsx("flex w-fit items-center rounded-full p-1 text-[0.7rem] font-bold", dark ? "bg-white/10" : "bg-mist")} role="group" aria-label={t.common.languageLabel}>
      {(["en", "fr"] as const).map((l) => (
        <NextLink
          key={l}
          href={localizePath(l, pathname)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          aria-label={l === "en" ? "English" : "Français"}
          className={clsx(
            "rounded-full px-2.5 py-1.5 uppercase tracking-wider transition-colors",
            l === locale ? "bg-forest-700 text-white" : dark ? "text-white/70 hover:text-white" : "text-forest-800/70 hover:text-forest-800",
          )}
        >
          {l}
        </NextLink>
      ))}
    </div>
  );
}

export function Header() {
  const { t, c, bookingEnabled } = useI18n();
  const pathname = stripLocale(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const megaTrigger = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setMega(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Return focus to the Solutions trigger if it was inside the submenu.
      if (megaTrigger.current?.parentElement?.contains(document.activeElement)) megaTrigger.current.focus();
      setMega(false);
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const navCls = (href: string) =>
    clsx("relative flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[0.73rem] font-semibold uppercase tracking-[0.03em] 2xl:px-2.5 transition-colors", isActive(href) ? "text-forest-700" : "text-forest-900/70 hover:text-forest-700");

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className={clsx("hidden bg-forest-900 text-white/75 transition-all duration-500 lg:block", scrolled ? "h-0 overflow-hidden opacity-0" : "h-10 opacity-100")}>
        <div className="container-x flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-emerald-400" /> {c.site.location}</span>
            {site.contact.email && (
              <a href={`mailto:${site.contact.email}`} className="flex items-center gap-2 hover:text-white"><Mail className="h-3.5 w-3.5 text-emerald-400" /> {site.contact.email}</a>
            )}
          </div>
          <p className="flex items-center gap-2 tracking-wide">
            <Languages className="h-3.5 w-3.5 text-emerald-400" />
            {c.site.regions.map((r, i) => (
              <span key={r}>{i > 0 && <span className="mx-1.5 text-white/40">·</span>}<span className="text-emerald-400">{r}</span></span>
            ))}
          </p>
        </div>
      </div>

      <div className={clsx("transition-all duration-500", scrolled ? "bg-white/90 shadow-[0_10px_40px_-20px_rgb(7_42_26/0.35)] backdrop-blur-xl" : "bg-white")}>
        <div className={clsx("mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-5 transition-all duration-500 md:px-8 xl:px-6 2xl:px-8", scrolled ? "h-[72px]" : "h-[88px]")}>
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
            {c.nav.map((item) =>
              item.children ? (
                <div key={item.href} className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMega(false); }}>
                  <Link ref={megaTrigger} href={item.href} className={navCls(item.href)} aria-expanded={mega} aria-haspopup="true" onFocus={() => setMega(true)} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setMega(true); } }}>
                    {item.label}
                    <ChevronDown className={clsx("h-3.5 w-3.5 transition-transform", mega && "rotate-180")} />
                    {isActive(item.href) && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-500" />}
                  </Link>
                  <AnimatePresence>
                    {mega && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                        className="absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-4"
                      >
                        <div className="grid grid-cols-[1fr_230px] overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-forest-900/5">
                          <ul className="grid gap-1 p-3">
                            {c.divisions.map((d) => (
                              <li key={d.slug}>
                                <Link href={`/solutions/${d.slug}`} className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-mist">
                                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-forest-700/5 text-forest-700 transition-colors group-hover:bg-emerald-500 group-hover:text-forest-950">
                                    <Icon name={d.icon} className="h-5 w-5" />
                                  </span>
                                  <span>
                                    <span className="block text-sm font-bold text-forest-900">{d.title}</span>
                                    <span className="mt-0.5 block text-xs text-slate-ink">{d.tagline}</span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <div className="relative flex flex-col justify-end bg-forest-800 p-6 text-white">
                            <div className="dot-pattern absolute inset-0 opacity-30" />
                            <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">{t.header.fiveDivisions}</p>
                            <p className="relative mt-2 font-display text-xl font-bold leading-snug">{t.header.megaTitle}</p>
                            <Link href="/solutions" className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:text-white">
                              {t.header.allSolutions} <ArrowUpRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link key={item.href} href={item.href} className={navCls(item.href)}>
                  {item.label}
                  {isActive(item.href) && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-500" />}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block xl:hidden"><LanguageSwitch /></div>
            <div className="hidden xl:block"><LanguageLink /></div>
            {/* Proposal call to action: always visible from tablet width up, in both languages */}
            <Link
              href="/contact?type=PROPOSAL"
              className="group hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-forest-700 px-4 py-3 2xl:px-5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-emerald-500 hover:text-forest-950 md:inline-flex"
            >
              {t.common.requestProposal}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button type="button" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full bg-mist text-forest-800 xl:hidden" aria-label={t.common.openMenu}>
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-forest-950/50 backdrop-blur-sm xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-forest-900 p-6 text-white xl:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between">
                <Logo dark />
                <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10" aria-label={t.common.closeMenu}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6"><LanguageSwitch dark /></div>
              <nav className="mt-6 flex flex-col" aria-label="Mobile">
                {c.nav.map((item, i) => (
                  <motion.div key={item.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                    <Link href={item.href} className={clsx("block border-b border-white/10 py-4 font-display text-xl font-bold", isActive(item.href) ? "text-emerald-300" : "text-white")}>
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="flex flex-col gap-1 border-b border-white/10 py-3 pl-3">
                        {c.divisions.map((d) => (
                          <Link key={d.slug} href={`/solutions/${d.slug}`} className="py-1.5 text-sm text-white/70 hover:text-emerald-300">
                            {d.number} · {d.shortTitle}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>
{bookingEnabled && (
              <Link href="/book-consultation" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-4 text-sm font-bold uppercase tracking-wider text-white">
                {t.common.bookConsultation}
              </Link>
              )}
              <Link href="/contact?type=PROPOSAL" className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-4 text-sm font-bold uppercase tracking-wider text-forest-950">
                {t.common.requestProposal} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
