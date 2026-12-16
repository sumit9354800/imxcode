import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PackageForm from "@/components/admin/PackageForm";
import PageHeader from "@/components/admin/PageHeader";
import { adminRead } from "@/lib/admin/data";
import { packages } from "@/lib/db/schema";

export default async function EditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const db = await adminRead();
  const [item] = Number.isInteger(id) ? await db.select().from(packages).where(eq(packages.id, id)) : [];
  if (!item) notFound();

  return (
    <>
      <PageHeader title="Edit package" />
      <PackageForm item={item} />
    </>
  );
}
