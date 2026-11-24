import "server-only";
import { notFound } from "next/navigation";
import { en } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";
import { isLocale, type Locale } from "./config";
import { getContent } from "@/content";

export function getDictionary(locale: Locale) {
  return locale === "fr" ? fr : en;
}

/** Resolve the [locale] route param (404 for anything unsupported) plus its strings and content. */
export async function getI18n(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, t: getDictionary(locale), c: getContent(locale) };
}

export type LocaleParams = { params: Promise<{ locale: string }> };
