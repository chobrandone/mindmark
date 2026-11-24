import type { Locale } from "@/i18n/config";
import { enContent, type Content } from "./site";
import { frContent } from "./site.fr";

export function getContent(locale: Locale): Content {
  return locale === "fr" ? frContent : enContent;
}
