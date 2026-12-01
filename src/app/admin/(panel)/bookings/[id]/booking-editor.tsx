"use client";

import { Card, DeleteButton, FormError, Select, SubmitButton, TextArea, useActionForm } from "@/components/admin/ui";
import { deleteBooking, updateBooking } from "@/app/admin/actions/content";
import { bookingStatusLabel } from "@/lib/labels";

export function BookingEditor({ id, status, notes }: { id: string; status: string; notes: string | null }) {
  const { state, onSubmit, pending } = useActionForm(updateBooking.bind(null, id), {} as { error?: string; ok?: boolean; emailed?: boolean });
  return (
    <Card className="h-fit">
      <h2 className="font-display text-lg font-bold text-forest-900">Manage</h2>
      <form onSubmit={onSubmit} className="mt-5 grid gap-5">
        <Select label="Status" name="status" defaultValue={status} options={Object.entries(bookingStatusLabel).map(([value, label]) => ({ value, label }))} />
        <TextArea label="Internal notes (meeting link, agenda…)" name="internalNotes" defaultValue={notes} rows={6} />
        <FormError error={state.error} ok={state.ok} okText={state.emailed ? "Saved — the client was emailed a calendar update." : "Saved."} />
        <div className="flex items-center justify-between">
          <SubmitButton pending={pending}>Save</SubmitButton>
          <DeleteButton onDelete={async () => { await deleteBooking(id); window.location.href = "/admin/bookings"; }} confirmText="Permanently delete this booking and its personal data? This cannot be undone." />
        </div>
      </form>
    </Card>
  );
}
