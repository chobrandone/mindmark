"use client";


import type { Project } from "@prisma/client";
import { Card, Field, FormError, ImageField, Select, SubmitButton, TextArea, Toggle, useActionForm } from "@/components/admin/ui";
import { saveProject } from "@/app/admin/actions/content";
import { divisions } from "@/content/site";

export function ProjectForm({ project }: { project: Project | null }) {
  const { state, onSubmit, pending } = useActionForm(saveProject.bind(null, project?.id ?? null), {});
  return (
    <form onSubmit={onSubmit} className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
      <div className="grid h-fit gap-6">
      <Card className="grid gap-5">
        <Field label="Project title" name="title" defaultValue={project?.title} required />
        <Field label="URL slug" name="slug" defaultValue={project?.slug} hint="Leave blank to generate from the title." />
        <div className="grid gap-5 sm:grid-cols-2">
          <Select label="Division / category" name="division" defaultValue={project?.division ?? "COMMUNICATIONS"} options={divisions.map((d) => ({ value: d.key, label: d.title }))} />
          <Select label="Status" name="status" defaultValue={project?.status ?? "PROPOSED"} options={[{ value: "COMPLETED", label: "Completed" }, { value: "ONGOING", label: "In Progress" }, { value: "PROPOSED", label: "Planned" }]} />
        </div>
        <Select label="Type" name="kind" defaultValue={project?.kind ?? "COMPANY"} options={[
          { value: "COMPANY", label: "Mind Mark International project" },
          { value: "FOUNDER_EXPERIENCE", label: "Selected Founder Experience (prior work, credited)" },
        ]} />
        <Field label="Location" name="location" defaultValue={project?.location} required />
        <TextArea label="Short description" name="summary" defaultValue={project?.summary} rows={3} required />
        <TextArea label="Scope" name="scope" defaultValue={project?.scope} rows={3} hint="What the engagement covered." />
        <TextArea label="Objectives" name="objectives" defaultValue={project?.objectives} />
        <TextArea label="Mind Mark International’s role" name="role" defaultValue={project?.role} />
        <TextArea label="Deliverables" name="deliverables" defaultValue={project?.deliverables} />
        <TextArea label="Verified results" name="results" defaultValue={project?.results} hint="Only include results that can be verified." />
      </Card>
      <Card className="grid gap-5">
        <h2 className="font-display font-bold text-forest-900">Français <span className="text-sm font-normal text-slate-ink">(optional: English is shown on the French site when a field is empty)</span></h2>
        <Field label="Titre du projet" name="titleFr" defaultValue={project?.titleFr} />
        <Field label="Lieu" name="locationFr" defaultValue={project?.locationFr} />
        <TextArea label="Description courte" name="summaryFr" defaultValue={project?.summaryFr} rows={3} />
        <TextArea label="Périmètre" name="scopeFr" defaultValue={project?.scopeFr} rows={3} />
        <TextArea label="Objectifs" name="objectivesFr" defaultValue={project?.objectivesFr} />
        <TextArea label="Rôle de Mind Mark International" name="roleFr" defaultValue={project?.roleFr} />
        <TextArea label="Livrables" name="deliverablesFr" defaultValue={project?.deliverablesFr} />
        <TextArea label="Résultats vérifiés" name="resultsFr" defaultValue={project?.resultsFr} />
      </Card>
      </div>
      <div className="grid h-fit gap-6">
        <Card className="grid gap-4">
          <h2 className="font-display font-bold text-forest-900">Client</h2>
          <Field label="Client or partner" name="client" defaultValue={project?.client} />
          <Toggle label="Client consent obtained" name="clientConsent" defaultChecked={project?.clientConsent} hint="Required before a client name can be stored or shown." />
        </Card>
        <Card className="grid gap-4">
          <h2 className="font-display font-bold text-forest-900">Image</h2>
          <ImageField defaultValue={project?.imageUrl} />
          <Field label="Video link (optional)" name="videoUrl" defaultValue={project?.videoUrl} placeholder="https://www.youtube.com/watch?v=…" hint="Only approved footage." />
        </Card>
        <Card className="grid gap-4">
          <h2 className="font-display font-bold text-forest-900">Gallery</h2>
          <div>
            <label className="label" htmlFor="galleryFiles">Add photos (select several, max 4 MB each)</label>
            <input id="galleryFiles" name="galleryFiles" type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" className="text-sm" />
          </div>
          <TextArea label="Current gallery (one image URL per line — delete a line to remove it)" name="gallery" defaultValue={project?.gallery.join("\n")} rows={4} />
        </Card>
        <Card className="grid gap-4">
          <h2 className="font-display font-bold text-forest-900">Visibility</h2>
          <Toggle label="Published" name="published" defaultChecked={project?.published} hint="Visible on the website." />
          <Toggle label="Featured" name="featured" defaultChecked={project?.featured} hint="Shown first in listings." />
          <Field label="Sort order" name="sortOrder" type="number" defaultValue={project?.sortOrder ?? 0} />
          <FormError {...state} />
          <SubmitButton pending={pending}>Save project</SubmitButton>
        </Card>
      </div>
    </form>
  );
}
