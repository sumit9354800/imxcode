import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import TestimonialForm from "@/components/admin/TestimonialForm";
import { adminRead } from "@/lib/admin/data";
import { withId } from "@/lib/db/schema";

export default async function EditTestimonialPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const db = await adminRead();
  const found = Number.isInteger(id) ? await db.testimonials.findOne({ _id: id }) : null;
  if (!found) notFound();
  return (
    <>
      <PageHeader title="Edit testimonial" />
      <TestimonialForm item={withId(found)} />
    </>
  );
}
