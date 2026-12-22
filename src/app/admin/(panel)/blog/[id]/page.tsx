import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import PostForm from "@/components/admin/PostForm";
import { buttonClass } from "@/components/ui/Button";
import { adminRead, listMemberChoices } from "@/lib/admin/data";
import { withId } from "@/lib/db/schema";
import { isUploaded } from "@/lib/images";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await adminRead();
  const [found, authors] = await Promise.all([db.posts.findOne({ _id: decodeURIComponent(id) }), listMemberChoices()]);
  if (!found) notFound();
  const post = withId(found);

  return (
    <>
      <PageHeader title="Edit article">
        {post.published && (
          <a href={`/blog/${post.slug}`} target="_blank" className={buttonClass({ variant: "secondary", size: "sm" })}>
            View on site
          </a>
        )}
      </PageHeader>
      {/* Covers set under Admin › Images stay until a new one is uploaded here */}
      <PostForm post={post} cover={isUploaded(post.image) ? post.image : ""} authors={authors} />
    </>
  );
}
