import { Plus } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import ProjectList from "@/components/admin/ProjectList";
import { ButtonLink } from "@/components/ui/Button";
import { workServices } from "@/data/work-services";
import { listProjects } from "@/lib/admin/data";

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const [{ status }, rows] = await Promise.all([searchParams, listProjects()]);

  return (
    <>
      <PageHeader title="Projects">
        <ButtonLink href="/admin/projects/new">
          <Plus size={17} aria-hidden="true" /> Add project
        </ButtonLink>
      </PageHeader>
      <ProjectList rows={rows} services={workServices.map((service) => service.name)} initialStatus={status === "draft" || status === "published" ? status : ""} />
    </>
  );
}
