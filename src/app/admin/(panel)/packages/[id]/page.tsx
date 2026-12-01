import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { PackageForm } from "./package-form";

export const metadata = { title: "Edit package" };

export default async function EditPackage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = id === "new" ? null : await prisma.servicePackage.findUnique({ where: { id } });
  if (id !== "new" && !item) notFound();
  return (
    <>
      <Link href="/admin/packages" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:underline"><ArrowLeft className="h-4 w-4" /> All packages</Link>
      <h1 className="mb-8 font-display text-3xl font-extrabold text-forest-900">{item ? "Edit package" : "New package"}</h1>
      <PackageForm item={item} />
    </>
  );
}
