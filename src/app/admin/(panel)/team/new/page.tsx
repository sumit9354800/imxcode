import MemberForm from "@/components/admin/MemberForm";
import PageHeader from "@/components/admin/PageHeader";
import { listProjectChoices } from "@/lib/admin/data";

export default async function NewMemberPage() {
  return (
    <>
      <PageHeader title="Add team member" />
      <MemberForm photo="" projects={await listProjectChoices()} />
    </>
  );
}
