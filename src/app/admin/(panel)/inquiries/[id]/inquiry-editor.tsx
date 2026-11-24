"use client";


import { Card, DeleteButton, FormError, Select, SubmitButton, TextArea, useActionForm } from "@/components/admin/ui";
import { deleteInquiry, updateInquiry } from "@/app/admin/actions/content";
import { inquiryStatusLabel } from "@/lib/labels";

export function InquiryEditor({ id, status, notes, followUpAt }: { id: string; status: string; notes: string | null; followUpAt: string }) {
  const { state, onSubmit, pending } = useActionForm(updateInquiry.bind(null, id), {});
  return (
    <Card className="h-fit">
      <h2 className="font-display text-lg font-bold text-forest-900">Follow-up</h2>
      <form onSubmit={onSubmit} className="mt-5 grid gap-5">
        <Select label="Status" name="status" defaultValue={status} options={Object.entries(inquiryStatusLabel).map(([value, label]) => ({ value, label }))} />
        <div>
          <label className="label" htmlFor="followUpAt">Follow-up date</label>
          <input id="followUpAt" name="followUpAt" type="datetime-local" defaultValue={followUpAt} className="field" />
        </div>
        <TextArea label="Internal notes" name="internalNotes" defaultValue={notes} rows={7} hint="Visible to administrators only." />
        <FormError {...state} />
        <div className="flex items-center justify-between">
          <SubmitButton pending={pending}>Save changes</SubmitButton>
          <DeleteButton onDelete={() => deleteInquiry(id)} confirmText="Permanently delete this inquiry and its personal data? This cannot be undone." />
        </div>
      </form>
    </Card>
  );
}
