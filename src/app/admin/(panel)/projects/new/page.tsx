import { listMemberChoices } from "@/lib/admin/data";
import PageHeader from "@/components/admin/PageHeader";
import ProjectForm from "@/components/admin/ProjectForm";

export default async function NewProjectPage() {
  return (
    <>
      <PageHeader title="Add project" />
      <ProjectForm team={await listMemberChoices()} />
    </>
  );
}
