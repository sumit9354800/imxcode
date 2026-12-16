import ImageManager, { type ManagedSlot, type ManagedSpot } from "@/components/admin/ImageManager";
import PageHeader from "@/components/admin/PageHeader";
import type { ImageManifest } from "@/components/images/ImageManifestProvider";
import { navigation, serviceGroups } from "@/data/navigation";
import { adminRead } from "@/lib/admin/data";
import { siteImages } from "@/lib/db/schema";
import generated from "@/lib/generated/image-manifest.json";
import { readImageFolder } from "@/lib/image-files";
import { images, type ImageSlot } from "@/lib/images";

const names: Record<string, string> = {
  ...Object.fromEntries(navigation.map((item) => [item.href, item.label])),
  ...Object.fromEntries(serviceGroups.flatMap((group) => group.items.map((item) => [item.href, `Service: ${item.label}`]))),
  "/contact": "Contact",
  "/resources": "Resources",
};

/** Spots that aren't on a page of their own share one group */
const pageName = (page: string) => names[page] ?? (page === "/team/[id]" ? "Team" : "App screens and messages");

export default async function ImagesPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const [{ page }, db] = await Promise.all([searchParams, adminRead()]);
  const added = new Map((await db.select().from(siteImages)).map((row) => [row.path, row.url]));
  const files = process.env.NODE_ENV === "development" ? readImageFolder() : (generated as ImageManifest);

  const spot = (path: string, ratio: string, size: string, fallback?: string): ManagedSpot => {
    const original = files[path]?.src ?? fallback ?? null;
    return { path, ratio, size, url: added.get(path) ?? original, original, added: added.has(path) };
  };

  const slots: ManagedSlot[] = (Object.entries(images) as [string, ImageSlot][]).map(([key, slot]) => ({
    key,
    page: pageName(slot.page),
    title: slot.shows,
    desktop: spot(slot.src, slot.ratio, slot.size, slot.fallback),
    mobile: slot.mobile ? spot(slot.mobile, slot.mobileRatio ?? slot.ratio, slot.mobileSize ?? slot.size) : null,
  }));

  const known = new Set(slots.map((slot) => slot.page));

  return (
    <>
      <PageHeader title="Images" />
      <ImageManager slots={slots} initialPage={page && known.has(page) ? page : "Home"} />
    </>
  );
}
