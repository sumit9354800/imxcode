import { Plus } from "lucide-react";
import ItemList from "@/components/admin/ItemList";
import PageHeader from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { listTestimonials } from "@/lib/admin/data";
import { reorderTestimonials, setTestimonialPublished } from "@/lib/admin/people-actions";
import { images, type ImageKey } from "@/lib/images";

export default async function TestimonialsAdminPage() {
  const items = await listTestimonials();
  return (
    <>
      <PageHeader title="Testimonials">
        <ButtonLink href="/admin/testimonials/new">
          <Plus size={17} aria-hidden="true" /> Add testimonial
        </ButtonLink>
      </PageHeader>
      <ItemList
        noun="testimonials"
        editBase="/admin/testimonials"
        reorder={reorderTestimonials}
        setLive={setTestimonialPublished}
        empty={{ title: "No testimonials yet", text: "Add what a client said about your work." }}
        rows={items.map((item) => {
          const slot = `testimonial${item._id}` as ImageKey;
          return {
            id: item._id,
            title: item.name,
            subtitle: [item.company, `“${item.quote.slice(0, 60)}${item.quote.length > 60 ? "…" : ""}”`].filter(Boolean).join(" · "),
            picture: item.image ? { src: item.image } : images[slot] ? { slot } : undefined,
            round: true,
            live: item.published,
          };
        })}
      />
    </>
  );
}
