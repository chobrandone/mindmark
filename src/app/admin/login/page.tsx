import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (await getSession()) redirect("/admin");
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-forest-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="grid-lines-dark absolute inset-0" />
        <div className="absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-[100px]" />
        <p className="relative font-display text-xl font-extrabold tracking-[0.06em]">MIND MARK <span className="text-xs tracking-[0.3em] text-emerald-300">INTERNATIONAL</span></p>
        <div className="relative">
          <p className="eyebrow eyebrow-light">Administration</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight">Leads, projects, and content, in one secure workspace.</h1>
        </div>
        <p className="relative text-sm text-white/50">Authorized personnel only. Activity is logged.</p>
      </div>
      <div className="flex items-center justify-center bg-mist p-6">
        <div className="w-full max-w-sm rounded-[24px] bg-white p-8 shadow-card">
          <h2 className="font-display text-2xl font-extrabold text-forest-900">Sign in</h2>
          <p className="mt-1 text-sm text-slate-ink">Use your administrator account.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
