import { notFound } from "next/navigation";
import OfferForm from "@/components/admin/OfferForm";
import PageHeader from "@/components/admin/PageHeader";
import { buttonClass } from "@/components/ui/Button";
import { adminRead } from "@/lib/admin/data";
import { offerFromDoc } from "@/lib/db/seasonal";

export default async function EditOfferPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const db = await adminRead();
  const found = Number.isInteger(id) ? await db.offers.findOne({ _id: id }) : null;
  if (!found) notFound();
  const offer = offerFromDoc(found);
  return (
    <>
      <PageHeader title="Edit offer">
        <a href={`/?festival=offer-${offer.id}`} target="_blank" className={buttonClass({ variant: "secondary", size: "sm" })}>
          Preview on site
        </a>
      </PageHeader>
      <OfferForm offer={offer} />
    </>
  );
}
