"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";
import { startTransition, useActionState, useTransition } from "react";

/**
 * Like <form action={…}> but without React 19's automatic field reset, so admins
 * never lose their input when the server returns a validation error.
 */
export function useActionForm<S extends object>(fn: (prev: Awaited<S>, fd: FormData) => Promise<S>, initial: Awaited<S>) {
  const [state, dispatch, pending] = useActionState<S, FormData>(fn, initial);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => dispatch(fd));
  };
  return { state, onSubmit, pending };
}
import { Loader2, Plus, Trash2 } from "lucide-react";
import clsx from "clsx";

export function AdminHeader({ title, description, action }: { title: string; description?: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-forest-900">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-slate-ink">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-forest-600">
          <Plus className="h-4 w-4" /> {action.label}
        </Link>
      )}
    </div>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("rounded-2xl bg-white p-6 shadow-card ring-1 ring-forest-900/5", className)}>{children}</div>;
}

export function SubmitButton({ children, pending: pendingProp }: { children: React.ReactNode; pending?: boolean }) {
  const status = useFormStatus();
  const pending = pendingProp ?? status.pending;
  return (
    <button disabled={pending} className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-6 py-3 text-sm font-bold text-white hover:bg-forest-600 disabled:opacity-60">
      {pending && <Loader2 className="h-4 w-4 animate-spin" />} {children}
    </button>
  );
}

export function DeleteButton({ onDelete, label = "Delete", confirmText = "Delete this item permanently? This cannot be undone." }: { onDelete: () => Promise<void>; label?: string; confirmText?: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => { if (confirm(confirmText)) start(() => onDelete()); }}
      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
    >
      {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />} {label}
    </button>
  );
}

export function Field({ label, name, defaultValue, type = "text", required, hint, ...rest }: { label: string; name: string; defaultValue?: string | number | null; type?: string; required?: boolean; hint?: string } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "defaultValue">) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}{required && " *"}</label>
      <input id={name} name={name} type={type} required={required} defaultValue={defaultValue ?? ""} className="field" {...rest} />
      {hint && <p className="mt-1 text-xs text-slate-ink">{hint}</p>}
    </div>
  );
}

export function TextArea({ label, name, defaultValue, rows = 4, required, hint }: { label: string; name: string; defaultValue?: string | null; rows?: number; required?: boolean; hint?: string }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}{required && " *"}</label>
      <textarea id={name} name={name} rows={rows} required={required} defaultValue={defaultValue ?? ""} className="field resize-y" />
      {hint && <p className="mt-1 text-xs text-slate-ink">{hint}</p>}
    </div>
  );
}

export function Select({ label, name, defaultValue, options }: { label: string; name: string; defaultValue?: string; options: { value: string; label: string }[] }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <select id={name} name={name} defaultValue={defaultValue} className="field">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Toggle({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label className="flex items-start gap-3 rounded-xl border border-mist-200 p-4">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-0.5 h-4 w-4 accent-emerald-600" />
      <span>
        <span className="block text-sm font-semibold text-forest-900">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-slate-ink">{hint}</span>}
      </span>
    </label>
  );
}

export function ImageField({ defaultValue }: { defaultValue?: string | null }) {
  return (
    <div className="grid gap-4 rounded-xl border border-mist-200 p-4 sm:grid-cols-[96px_1fr]">
      <div className="h-24 w-24 overflow-hidden rounded-lg bg-mist">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {defaultValue && <img src={defaultValue} alt="" className="h-full w-full object-cover" />}
      </div>
      <div className="grid gap-3">
        <div>
          <label className="label" htmlFor="imageFile">Upload image (JPEG/PNG/WebP, max 4 MB)</label>
          <input id="imageFile" name="imageFile" type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="text-sm" />
        </div>
        <div>
          <label className="label" htmlFor="imageUrl">…or image URL</label>
          <input id="imageUrl" name="imageUrl" defaultValue={defaultValue ?? ""} placeholder="/api/media/… or https://images.unsplash.com/…" className="field" />
        </div>
      </div>
    </div>
  );
}

export function FormError({ error, ok, okText = "Saved." }: { error?: string; ok?: boolean; okText?: string }) {
  if (error) return <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>;
  if (ok) return <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">{okText}</p>;
  return null;
}

export function Badge({ children, tone = "grey" }: { children: React.ReactNode; tone?: "green" | "grey" | "amber" | "blue" | "red" | "dark" }) {
  const tones = {
    green: "bg-emerald-100 text-emerald-800", grey: "bg-mist-200 text-forest-800", amber: "bg-amber-100 text-amber-900",
    blue: "bg-sky-100 text-sky-900", red: "bg-red-100 text-red-800", dark: "bg-forest-800 text-white",
  };
  return <span className={clsx("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", tones[tone])}>{children}</span>;
}
