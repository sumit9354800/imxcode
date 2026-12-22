import PageHeader from "@/components/admin/PageHeader";
import PostForm from "@/components/admin/PostForm";
import { listMemberChoices } from "@/lib/admin/data";

export default async function NewPostPage() {
  return (
    <>
      <PageHeader title="Write article" />
      <PostForm cover="" authors={await listMemberChoices()} />
    </>
  );
}
