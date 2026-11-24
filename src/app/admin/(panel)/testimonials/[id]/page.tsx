import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { TestimonialForm } from "./testimonial-form";

export const metadata = { title: "Edit testimonial" };

export default async function EditTestimonial({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = id === "new" ? null : await prisma.testimonial.findUnique({ where: { id } });
  if (id !== "new" && !item) notFound();
  return (
    <>
      <Link href="/admin/testimonials" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:underline"><ArrowLeft className="h-4 w-4" /> All testimonials</Link>
      <h1 className="mb-8 font-display text-3xl font-extrabold text-forest-900">{item ? "Edit testimonial" : "New testimonial"}</h1>
      <TestimonialForm item={item} />
    </>
  );
}
