import { Plus } from "lucide-react";
import ItemList from "@/components/admin/ItemList";
import PageHeader from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { listMembers } from "@/lib/admin/data";
import { reorderMembers, setMemberPublished } from "@/lib/admin/people-actions";
import { teamPhoto } from "@/lib/images";

export default async function TeamPage() {
  const members = await listMembers();
  return (
    <>
      <PageHeader title="Team">
        <ButtonLink href="/admin/team/new">
          <Plus size={17} aria-hidden="true" /> Add member
        </ButtonLink>
      </PageHeader>
      <ItemList
        noun="team"
        editBase="/admin/team"
        reorder={reorderMembers}
        setLive={setMemberPublished}
        empty={{ title: "No team members yet", text: "Add the people who build your projects." }}
        rows={members.map((member) => ({
          id: member._id,
          title: member.name,
          subtitle: `${member.role} · ${member.projectCount} ${member.projectCount === 1 ? "project" : "projects"}`,
          picture: teamPhoto({ id: member._id, image: member.image }),
          round: true,
          live: member.published,
        }))}
      />
    </>
  );
}
