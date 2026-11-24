import type { ProjectCard } from "./project-showcase";

/** Reduce a (localized) project row to the fields the client gallery needs. */
export const toCard = (p: { slug: string; title: string; division: string; status: ProjectCard["status"]; location: string; summary: string; imageUrl: string | null }): ProjectCard => ({
  slug: p.slug, title: p.title, division: p.division, status: p.status, location: p.location, summary: p.summary, imageUrl: p.imageUrl,
});
