import PageHeader from "@/components/admin/PageHeader";
import ProjectForm from "@/components/admin/ProjectForm";
import { listCategories } from "@/lib/admin/data";

export default async function NewProjectPage() {
  return (
    <>
      <PageHeader title="Add project" />
      <ProjectForm categories={await listCategories()} />
    </>
  );
}
