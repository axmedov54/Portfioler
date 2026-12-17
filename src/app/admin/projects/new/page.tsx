import { saveProject } from "@/app/admin/actions";
import { ProjectForm } from "@/components/admin/project-form";
import { requireAdmin } from "@/lib/session";

export default async function NewProjectPage() {
  await requireAdmin();
  return <ProjectForm title="Yangi loyiha" action={saveProject.bind(null, null)} />;
}
