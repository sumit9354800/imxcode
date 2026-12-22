import { notFound } from "next/navigation";
import MemberForm from "@/components/admin/MemberForm";
import PageHeader from "@/components/admin/PageHeader";
import { buttonClass } from "@/components/ui/Button";
import { adminRead, listProjectChoices } from "@/lib/admin/data";
import { withId } from "@/lib/db/schema";
import { isUploaded } from "@/lib/images";

export default async function EditMemberPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await adminRead();
  const [found, projects] = await Promise.all([db.team.findOne({ _id: decodeURIComponent(id) }), listProjectChoices()]);
  if (!found) notFound();
  const member = withId(found);

  return (
    <>
      <PageHeader title={member.name}>
        {member.published && (
          <a href={`/team/${member.id}`} target="_blank" className={buttonClass({ variant: "secondary", size: "sm" })}>
            View on site
          </a>
        )}
      </PageHeader>
      {/* Photos from the code or Admin › Images stay until a new one is uploaded here */}
      <MemberForm member={member} photo={isUploaded(member.image) ? member.image : ""} projects={projects} />
    </>
  );
}
