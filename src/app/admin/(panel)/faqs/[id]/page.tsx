import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { FaqForm } from "./faq-form";

export const metadata = { title: "Edit FAQ" };

export default async function EditFaq({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = id === "new" ? null : await prisma.faq.findUnique({ where: { id } });
  if (id !== "new" && !item) notFound();
  return (
    <>
      <Link href="/admin/faqs" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:underline"><ArrowLeft className="h-4 w-4" /> All FAQs</Link>
      <h1 className="mb-8 font-display text-3xl font-extrabold text-forest-900">{item ? "Edit FAQ" : "New FAQ"}</h1>
      <FaqForm item={item} />
    </>
  );
}
