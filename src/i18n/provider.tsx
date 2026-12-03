"use client";

import NextLink from "next/link";
import { createContext, useContext, type ComponentProps } from "react";
import { localizePath, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import type { Content } from "@/content/site";

/** bookingEnabled: consultation booking links show only once an admin turns booking on. */
type I18n = { locale: Locale; t: Dictionary; c: Content; bookingEnabled: boolean };
const Ctx = createContext<I18n | null>(null);

export function I18nProvider({ value, children }: { value: I18n; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n must be used inside I18nProvider");
  return v;
}

/** Drop-in replacement for next/link that keeps visitors in their language. */
export function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const ctx = useContext(Ctx);
  const h = typeof href === "string" && ctx ? localizePath(ctx.locale, href) : href;
  return <NextLink href={h} {...props} />;
}
