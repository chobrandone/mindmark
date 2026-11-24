"use client";


import type { TeamMember } from "@prisma/client";
import { Card, Field, FormError, ImageField, SubmitButton, TextArea, Toggle, useActionForm } from "@/components/admin/ui";
import { saveTeamMember } from "@/app/admin/actions/content";

export function TeamForm({ item }: { item: TeamMember | null }) {
  const { state, onSubmit, pending } = useActionForm(saveTeamMember.bind(null, item?.id ?? null), {});
  return (
    <form onSubmit={onSubmit} className="grid max-w-3xl gap-6">
      <Card className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" name="name" defaultValue={item?.name} required />
          <Field label="Role / title" name="role" defaultValue={item?.role} required />
        </div>
        <TextArea label="Short bio" name="bio" defaultValue={item?.bio} />
        <Field label="LinkedIn URL" name="linkedinUrl" defaultValue={item?.linkedinUrl} placeholder="https://www.linkedin.com/in/…" />
        <ImageField defaultValue={item?.imageUrl} />
      </Card>
      <Card className="grid gap-5">
        <h2 className="font-display font-bold text-forest-900">Français <span className="text-sm font-normal text-slate-ink">(optional)</span></h2>
        <Field label="Fonction" name="roleFr" defaultValue={item?.roleFr} />
        <TextArea label="Biographie courte" name="bioFr" defaultValue={item?.bioFr} />
      </Card>
      <Card className="grid gap-4">
        <Toggle label="Published" name="published" defaultChecked={item?.published} />
        <Field label="Sort order" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
        <FormError {...state} />
        <div><SubmitButton pending={pending}>Save team member</SubmitButton></div>
      </Card>
    </form>
  );
}
