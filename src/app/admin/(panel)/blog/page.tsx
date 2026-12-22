import { Plus } from "lucide-react";
import ItemList from "@/components/admin/ItemList";
import PageHeader from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { listPosts } from "@/lib/admin/data";
import { setPostPublished } from "@/lib/admin/people-actions";
import { showDate } from "@/lib/db/people";
import { blogCover } from "@/lib/images";

export default async function BlogAdminPage() {
  const posts = await listPosts();
  return (
    <>
      <PageHeader title="Blog">
        <ButtonLink href="/admin/blog/new">
          <Plus size={17} aria-hidden="true" /> Write article
        </ButtonLink>
      </PageHeader>
      <ItemList
        noun="articles"
        editBase="/admin/blog"
        setLive={setPostPublished}
        empty={{ title: "No articles yet", text: "Write your first article for the blog." }}
        rows={posts.map((post) => {
          const cover = blogCover({ id: post._id, image: post.image });
          return {
            id: post._id,
            title: post.title,
            subtitle: `${showDate(post.date)} · ${post.category}`,
            badge: post.featured ? "Featured" : undefined,
            picture: "slot" in cover || cover.src ? cover : undefined,
            live: post.published,
          };
        })}
      />
    </>
  );
}
