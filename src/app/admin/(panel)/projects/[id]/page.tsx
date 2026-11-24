import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { ProjectForm } from "./project-form";

export const metadata = { title: "Edit project" };

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = id === "new" ? null : await prisma.project.findUnique({ where: { id } });
  if (id !== "new" && !project) notFound();
  return (
    <>
      <Link href="/admin/projects" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:underline"><ArrowLeft className="h-4 w-4" /> All projects</Link>
      <h1 className="mb-8 font-display text-3xl font-extrabold text-forest-900">{project ? "Edit project" : "New project"}</h1>
      <ProjectForm project={project} />
    </>
  );
}
