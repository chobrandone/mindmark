import "server-only";
import type { Division, Project } from "@prisma/client";
import { prisma, safeQuery } from "./db";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";

/** Pick the French value when viewing in French and a translation exists; otherwise fall back to English. */
const pick = <T extends string | null>(locale: Locale, en: T, fr: string | null | undefined): T | string => (locale === "fr" && fr ? fr : en);

function localizeProject(p: Project, locale: Locale) {
  return {
    ...p,
    title: pick(locale, p.title, p.titleFr),
    location: pick(locale, p.location, p.locationFr),
    summary: pick(locale, p.summary, p.summaryFr),
    objectives: pick(locale, p.objectives, p.objectivesFr),
    role: pick(locale, p.role, p.roleFr),
    deliverables: pick(locale, p.deliverables, p.deliverablesFr),
    results: pick(locale, p.results, p.resultsFr),
  };
}

export async function getPublishedProjects(locale: Locale = "en", division?: Division) {
  const rows = await safeQuery(
    () => prisma.project.findMany({
      where: { published: true, ...(division ? { division } : {}) },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    }),
    [],
  );
  return rows.map((p) => localizeProject(p, locale));
}

export async function getProjectBySlug(slug: string, locale: Locale = "en") {
  const p = await safeQuery(() => prisma.project.findFirst({ where: { slug, published: true } }), null);
  return p ? localizeProject(p, locale) : null;
}

/** Only testimonials that are published AND have documented client permission. */
export async function getTestimonials(locale: Locale) {
  const rows = await safeQuery(
    () => prisma.testimonial.findMany({ where: { published: true, clientPermission: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }),
    [],
  );
  return rows.map((r) => ({ id: r.id, quote: pick(locale, r.quote, r.quoteFr), authorName: r.authorName, authorRole: pick(locale, r.authorRole, r.authorRoleFr), company: r.company, imageUrl: r.imageUrl }));
}

export async function getTeam(locale: Locale) {
  const rows = await safeQuery(() => prisma.teamMember.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }), []);
  return rows.map((m) => ({ id: m.id, name: m.name, role: pick(locale, m.role, m.roleFr), bio: pick(locale, m.bio, m.bioFr), imageUrl: m.imageUrl, linkedinUrl: m.linkedinUrl }));
}

export async function getPackages(locale: Locale, division: Division) {
  const rows = await safeQuery(
    () => prisma.servicePackage.findMany({ where: { published: true, division }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
    [],
  );
  return rows.map((p) => ({
    id: p.id,
    kind: p.kind,
    highlighted: p.highlighted,
    name: pick(locale, p.name, p.nameFr),
    summary: pick(locale, p.summary, p.summaryFr),
    features: pick(locale, p.features, p.featuresFr).split("\n").map((f) => f.trim()).filter(Boolean),
    priceLabel: locale === "fr" ? p.priceLabelFr || p.priceLabel : p.priceLabel,
  }));
}

export async function getFaqs(locale: Locale) {
  const rows = await safeQuery(() => prisma.faq.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }), null);
  if (rows && rows.length > 0) {
    return rows.map((f) => ({ id: f.id, question: pick(locale, f.question, f.questionFr), answer: pick(locale, f.answer, f.answerFr) }));
  }
  return getContent(locale).defaultFaqs.map((f, i) => ({ id: String(i), question: f.question, answer: f.answer }));
}
