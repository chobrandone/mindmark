"use client";


import { AdminHeader, Card, Field, FormError, SubmitButton, useActionForm } from "@/components/admin/ui";
import { changePassword } from "@/app/admin/actions/content";

export default function AccountPage() {
  const { state, onSubmit, pending } = useActionForm(changePassword, {});
  return (
    <>
      <AdminHeader title="Account" description="Change your administrator password. Use at least 12 characters." />
      <Card className="max-w-lg">
        <form onSubmit={onSubmit} className="grid gap-5">
          <Field label="Current password" name="current" type="password" autoComplete="current-password" required />
          <Field label="New password" name="next" type="password" autoComplete="new-password" required minLength={12} />
          <Field label="Confirm new password" name="confirm" type="password" autoComplete="new-password" required minLength={12} />
          <FormError {...state} okText="Password updated." />
          <div><SubmitButton pending={pending}>Update password</SubmitButton></div>
        </form>
      </Card>
    </>
  );
}
