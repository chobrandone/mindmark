"use client";


import type { Testimonial } from "@prisma/client";
import { Card, Field, FormError, ImageField, SubmitButton, TextArea, Toggle, useActionForm } from "@/components/admin/ui";
import { saveTestimonial } from "@/app/admin/actions/content";

export function TestimonialForm({ item }: { item: Testimonial | null }) {
  const { state, onSubmit, pending } = useActionForm(saveTestimonial.bind(null, item?.id ?? null), {});
  return (
    <form onSubmit={onSubmit} className="grid max-w-3xl gap-6">
      <Card className="grid gap-5">
        <TextArea label="Quote" name="quote" defaultValue={item?.quote} rows={5} required />
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Author name" name="authorName" defaultValue={item?.authorName} required />
          <Field label="Role" name="authorRole" defaultValue={item?.authorRole} />
          <Field label="Company" name="company" defaultValue={item?.company} />
        </div>
        <ImageField defaultValue={item?.imageUrl} />
      </Card>
      <Card className="grid gap-5">
        <h2 className="font-display font-bold text-forest-900">Français <span className="text-sm font-normal text-slate-ink">(optional)</span></h2>
        <TextArea label="Citation (traduction approuvée par le client)" name="quoteFr" defaultValue={item?.quoteFr} rows={5} />
        <Field label="Fonction" name="authorRoleFr" defaultValue={item?.authorRoleFr} />
      </Card>
      <Card className="grid gap-4">
        <Toggle label="Client permission documented" name="clientPermission" defaultChecked={item?.clientPermission} hint="Confirm the client has approved this exact wording for publication." />
        <Toggle label="Published" name="published" defaultChecked={item?.published} />
        <Field label="Sort order" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
        <FormError {...state} />
        <div><SubmitButton pending={pending}>Save testimonial</SubmitButton></div>
      </Card>
    </form>
  );
}
