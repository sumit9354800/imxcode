import { Plus } from "lucide-react";
import ItemList from "@/components/admin/ItemList";
import PageHeader from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { adminRead } from "@/lib/admin/data";
import { setOfferEnabled } from "@/lib/admin/seasonal-actions";
import { offerFromDoc } from "@/lib/db/seasonal";
import { currentTime, statusOf } from "@/lib/seasonal";

export const metadata = { title: "Offers" };

export default async function OffersPage() {
  const db = await adminRead();
  const now = currentTime();
  const offers = (await db.offers.find().sort({ startAt: -1 }).toArray()).map(offerFromDoc);
  const rank = (status: string) => ["Live now", "Scheduled", "Off", "Ended"].indexOf(status);
  const sorted = offers.map((offer) => ({ offer, status: statusOf(offer, now) })).sort((a, b) => rank(a.status.label) - rank(b.status.label));

  return (
    <>
      <PageHeader title="Offers">
        <ButtonLink href="/admin/offers/new">
          <Plus size={17} aria-hidden="true" /> Add offer
        </ButtonLink>
      </PageHeader>
      <p className="-mt-2 mb-4 text-sm text-muted">Discounts shown as a line at the top of the site, a popup, or both. Enquiries that came from an offer show its code.</p>
      <ItemList
        noun="offers"
        editBase="/admin/offers"
        setLive={setOfferEnabled}
        empty={{ title: "No offers yet", text: "Add a discount for a festival or a launch, with a start and end date." }}
        rows={sorted.map(({ offer, status }) => ({
          id: offer.id,
          title: offer.title,
          subtitle: `${status.label} · ${status.detail}${offer.code ? ` · ${offer.code}` : ""}`,
          badge: offer.badge || undefined,
          picture: offer.image ? { src: offer.image } : undefined,
          live: offer.enabled,
        }))}
      />
    </>
  );
}
