export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (v: string | undefined | null): v is Locale => !!v && (locales as readonly string[]).includes(v);

/** English lives at the root ("/about"); French is prefixed ("/fr/about"). */
export function localizePath(locale: Locale, href: string) {
  if (!href.startsWith("/") || href.startsWith("/api") || href.startsWith("/admin")) return href;
  const clean = stripLocale(href);
  if (locale === defaultLocale) return clean;
  return clean === "/" ? "/fr" : `/fr${clean}`;
}

/** Remove any leading locale segment from a path. */
export function stripLocale(path: string) {
  const m = path.match(/^\/(en|fr)(?=\/|$|\?|#)/);
  if (!m) return path || "/";
  const rest = path.slice(m[0].length);
  return rest === "" ? "/" : rest.startsWith("/") ? rest : `/${rest}`;
}

/** Canonical + hreflang alternates for page metadata. */
export function alternatesFor(locale: Locale, path: string) {
  return {
    canonical: localizePath(locale, path),
    languages: { en: localizePath("en", path), fr: localizePath("fr", path), "x-default": localizePath("en", path) },
  };
}

export type { Dictionary } from "./dictionaries/en";
export type { Content } from "@/content/site";
/** Props shape for server components that render localized copy. */
export type I18nProps = { t: import("./dictionaries/en").Dictionary; c: import("@/content/site").Content };
