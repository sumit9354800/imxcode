import { Plus } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import ProjectList from "@/components/admin/ProjectList";
import { ButtonLink } from "@/components/ui/Button";
import { listCategories, listProjects } from "@/lib/admin/data";

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const [{ status }, rows, categories] = await Promise.all([searchParams, listProjects(), listCategories()]);

  return (
    <>
      <PageHeader title="Projects">
        <ButtonLink href="/admin/projects/new">
          <Plus size={17} aria-hidden="true" /> Add project
        </ButtonLink>
      </PageHeader>
      <ProjectList rows={rows} services={categories.map((c) => c.name)} initialStatus={status === "draft" || status === "published" ? status : ""} />
    </>
  );
}
