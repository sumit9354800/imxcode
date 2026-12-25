import { notFound } from "next/navigation";
import FestivalForm from "@/components/admin/FestivalForm";
import PageHeader from "@/components/admin/PageHeader";
import { buttonClass } from "@/components/ui/Button";
import { adminRead } from "@/lib/admin/data";
import { festivalFromDoc } from "@/lib/db/seasonal";

export default async function EditFestivalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await adminRead();
  const found = await db.festivals.findOne({ _id: decodeURIComponent(id) });
  if (!found) notFound();
  const festival = festivalFromDoc(found);
  return (
    <>
      <PageHeader title={festival.name}>
        <a href={`/?festival=${festival.id}`} target="_blank" className={buttonClass({ variant: "secondary", size: "sm" })}>
          Preview on site
        </a>
      </PageHeader>
      <FestivalForm festival={festival} />
    </>
  );
}
