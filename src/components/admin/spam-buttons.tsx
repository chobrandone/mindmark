"use client";

import { useTransition } from "react";
import { emptySpam, setInquirySpam } from "@/app/admin/actions/content";
import { DeleteButton } from "./ui";

export function SpamToggle({ id, isSpam }: { id: string; isSpam: boolean }) {
  const [pending, start] = useTransition();
  return (
    <button type="button" disabled={pending} onClick={() => start(() => setInquirySpam(id, !isSpam))}
      className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-forest-800 ring-1 ring-mist-200 hover:bg-mist disabled:opacity-50">
      {isSpam ? "Not spam" : "Mark as spam"}
    </button>
  );
}

export function EmptySpam({ count }: { count: number }) {
  return <DeleteButton onDelete={emptySpam} label="Empty spam" confirmText={`Permanently delete all ${count} spam messages? This cannot be undone.`} />;
}
