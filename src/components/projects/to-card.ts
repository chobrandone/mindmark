import type { ProjectCard } from "./project-showcase";

type Row = {
  slug: string; title: string; division: string; status: ProjectCard["status"]; location: string; summary: string; imageUrl: string | null;
  client?: string | null; clientConsent?: boolean; objectives?: string | null; role?: string | null; gallery?: string[];
  scope?: string | null; results?: string | null; videoUrl?: string | null; kind?: string;
};

/** Reduce a (localized) project row to the fields the client gallery needs. Client names only with recorded consent. */
export const toCard = (p: Row): ProjectCard => ({
  slug: p.slug, title: p.title, division: p.division, status: p.status, location: p.location, summary: p.summary, imageUrl: p.imageUrl,
  client: p.clientConsent ? p.client ?? null : null, objectives: p.objectives ?? null, role: p.role ?? null, gallery: p.gallery ?? [],
  scope: p.scope ?? null, results: p.results ?? null, videoUrl: p.videoUrl ?? null, kind: p.kind ?? "COMPANY",
});
