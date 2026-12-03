import type { MetadataRoute } from "next";
import { divisions } from "@/content/site";
import { getBookingEnabled, getPublishedProjects } from "@/lib/queries";
import { localizePath } from "@/i18n/config";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [projects, bookingEnabled] = await Promise.all([getPublishedProjects(), getBookingEnabled()]);
  const paths: { path: string; priority: number; lastModified?: Date }[] = [
    ...["/", "/about", "/solutions", "/global-connections", "/our-projects", "/ai-portal", "/contact", ...(bookingEnabled ? ["/book-consultation"] : []), "/join", "/privacy-policy", "/terms", "/cookie-policy"].map((path) => ({ path, priority: path === "/" ? 1 : 0.7 })),
    ...divisions.map((d) => ({ path: `/solutions/${d.slug}`, priority: 0.8 })),
    ...projects.map((p) => ({ path: `/our-projects/${p.slug}`, priority: 0.6, lastModified: p.updatedAt })),
  ];
  const url = (l: "en" | "fr", p: string) => `${base}${localizePath(l, p) === "/" ? "" : localizePath(l, p)}`;
  // One entry per language, each declaring its alternate (hreflang) versions.
  return paths.flatMap(({ path, priority, lastModified }) =>
    (["en", "fr"] as const).map((l) => ({
      url: url(l, path),
      priority,
      lastModified,
      changeFrequency: "monthly" as const,
      alternates: { languages: { en: url("en", path), fr: url("fr", path) } },
    })),
  );
}
