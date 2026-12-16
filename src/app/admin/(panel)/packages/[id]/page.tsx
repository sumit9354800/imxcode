import { notFound } from "next/navigation";
import PackageForm from "@/components/admin/PackageForm";
import PageHeader from "@/components/admin/PageHeader";
import { adminRead } from "@/lib/admin/data";
import { withId } from "@/lib/db/schema";

export default async function EditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const db = await adminRead();
  const item = await db.packages.findOne({ _id: id });
  if (!item) notFound();

  return (
    <>
      <PageHeader title="Edit package" />
      <PackageForm item={withId(item)} />
    </>
  );
}
