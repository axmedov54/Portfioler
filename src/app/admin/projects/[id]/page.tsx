import { redirect } from "next/navigation";
import { saveProject } from "@/app/admin/actions";
import { ProjectForm } from "@/components/admin/project-form";
import { getAllProjects } from "@/lib/projects-store";
import { requireAdmin } from "@/lib/session";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const project = (await getAllProjects()).find((item) => item.slug === id);
  if (!project) redirect("/admin");
  return <ProjectForm title="Loyihani tahrirlash" project={project} action={saveProject.bind(null, id)} />;
}
