import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import ProjectForm from "@/components/admin/ProjectForm";
import { buttonClass } from "@/components/ui/Button";
import { adminRead, listCategories } from "@/lib/admin/data";
import { projects } from "@/lib/db/schema";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const db = await adminRead();
  const [project] = Number.isInteger(id) ? await db.select().from(projects).where(eq(projects.id, id)) : [];
  if (!project) notFound();

  return (
    <>
      <PageHeader title="Edit project">
        {project.status === "published" && (
          <a href={`/work/${project.slug}`} target="_blank" className={buttonClass({ variant: "secondary", size: "sm" })}>
            View on site
          </a>
        )}
      </PageHeader>
      <ProjectForm project={project} categories={await listCategories()} />
    </>
  );
}
