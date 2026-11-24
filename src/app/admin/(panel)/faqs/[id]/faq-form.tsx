"use client";


import type { Faq } from "@prisma/client";
import { Card, Field, FormError, SubmitButton, TextArea, Toggle, useActionForm } from "@/components/admin/ui";
import { saveFaq } from "@/app/admin/actions/content";

export function FaqForm({ item }: { item: Faq | null }) {
  const { state, onSubmit, pending } = useActionForm(saveFaq.bind(null, item?.id ?? null), {});
  return (
    <form onSubmit={onSubmit} className="grid max-w-3xl gap-6">
      <Card className="grid gap-5">
        <Field label="Question" name="question" defaultValue={item?.question} required />
        <TextArea label="Answer" name="answer" defaultValue={item?.answer} rows={6} required />
        <Field label="Question (français)" name="questionFr" defaultValue={item?.questionFr} />
        <TextArea label="Réponse (français)" name="answerFr" defaultValue={item?.answerFr} rows={6} hint="Optional: the English text is shown on the French site when empty." />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category" name="category" defaultValue={item?.category ?? "General"} />
          <Field label="Sort order" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
        </div>
        <Toggle label="Published" name="published" defaultChecked={item?.published ?? true} />
        <FormError {...state} />
        <div><SubmitButton pending={pending}>Save FAQ</SubmitButton></div>
      </Card>
    </form>
  );
}
