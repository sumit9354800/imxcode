import { Plus } from "lucide-react";
import ItemList from "@/components/admin/ItemList";
import PageHeader from "@/components/admin/PageHeader";
import SeasonalSwitches from "@/components/admin/SeasonalSwitches";
import { ButtonLink } from "@/components/ui/Button";
import { adminRead } from "@/lib/admin/data";
import { setFestivalEnabled } from "@/lib/admin/seasonal-actions";
import { festivalFromDoc } from "@/lib/db/seasonal";
import { currentTime, currentWindow, EFFECTS, pickFestival, statusOf } from "@/lib/seasonal";

export const metadata = { title: "Festivals" };

export default async function FestivalsPage() {
  const db = await adminRead();
  const [docs, meta] = await Promise.all([db.festivals.find().toArray(), db.meta.findOne({ _id: "seasonal" })]);
  const now = currentTime();
  const festivals = docs.map(festivalFromDoc);
  // Live first, then the next to start, then the rest
  const rank = (status: string) => ["Live now", "Scheduled", "Off", "Ended"].indexOf(status);
  const sorted = festivals
    .map((festival) => ({ festival, status: statusOf(festival, now), start: currentWindow(festival, now).start }))
    .sort((a, b) => rank(a.status.label) - rank(b.status.label) || a.start - b.start);
  const live = pickFestival(festivals, "/", null, now);

  return (
    <>
      <PageHeader title="Festivals">
        <ButtonLink href="/admin/festivals/new">
          <Plus size={17} aria-hidden="true" /> Add festival
        </ButtonLink>
      </PageHeader>
      <p className="-mt-2 mb-4 text-sm text-muted">
        {live ? (
          <>
            On the site now: <b className="text-ink">{live.name}</b>.{" "}
            <a href={`/?festival=${live.id}`} target="_blank" className="font-semibold text-brand">See it</a>
          </>
        ) : (
          "No festival is on the site right now."
        )}
      </p>
      <SeasonalSwitches initial={{ paused: meta?.paused ?? false, visitorToggle: meta?.visitorToggle ?? true }} />
      <ItemList
        noun="festivals"
        editBase="/admin/festivals"
        setLive={setFestivalEnabled}
        empty={{ title: "No festivals yet", text: "Add a festival to show an animation, colour or greeting on its dates." }}
        rows={sorted.map(({ festival, status }) => ({
          id: festival.id,
          title: festival.name,
          subtitle: `${status.label} · ${status.detail} · ${EFFECTS.find((item) => item.id === festival.effect)?.label ?? ""}`,
          badge: status.label === "Live now" ? "Live now" : undefined,
          live: festival.enabled,
        }))}
      />
    </>
  );
}
