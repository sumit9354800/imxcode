import type { Metadata } from "next";
import { notFound } from "next/navigation";

import SmartImage from "@/components/images/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { getProjects } from "@/lib/db/queries";
import { readImageFolder } from "@/lib/image-files";
import { images, projectGallerySlots, type ImageSlot } from "@/lib/images";
import { ensureContent } from "@/lib/content/server";

export const metadata: Metadata = { title: "Image slots", robots: { index: false } };

/** Development only: which pictures are in place and which are missing */
export default async function ImageSlotsPage() {
  await ensureContent();
  if (process.env.NODE_ENV !== "development") notFound();

  const files = readImageFolder();
  const projects = await getProjects();
  const slots: [string, ImageSlot][] = [
    ...(Object.entries(images) as [string, ImageSlot][]),
    ...projects.flatMap((project) =>
      projectGallerySlots(project.id, project.title).map((slot, i): [string, ImageSlot] => [`${project.id} gallery ${i + 2}`, slot]),
    ),
  ];
  const filled = slots.filter(([, slot]) => files[slot.src]).length;
  const pages = new Map<string, [string, ImageSlot][]>();
  for (const entry of slots) pages.set(entry[1].page, [...(pages.get(entry[1].page) ?? []), entry]);

  return (
    <main className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:px-12">
      <h1 data-large-title className="type-large-title">Image slots</h1>
      <p className="mt-2 text-base text-muted">
        {filled} of {slots.length} filled. Save a picture under its filename in public/images, then refresh.
      </p>
      {[...pages].map(([page, items]) => (
        <section key={page} className="mt-12">
          <h2 className="type-headline">
            {page}{" "}
            <span className="text-muted">
              {items.filter(([, slot]) => files[slot.src]).length}/{items.length}
            </span>
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 lg:gap-x-5 xl:grid-cols-5">
            {items.map(([key, slot]) => (
              <li key={key}>
                <SmartImage slot={slot} ratio="4/3" reveal={false} sizes="20vw" />
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <Badge tone={files[slot.src] ? "brand" : "neutral"}>{files[slot.src] ? "Filled" : "Missing"}</Badge>
                  {slot.mobile && (
                    <Badge tone={files[slot.mobile] ? "brand" : "neutral"}>{files[slot.mobile] ? "Mobile filled" : "Mobile missing"}</Badge>
                  )}
                  <Badge>Priority {slot.priority}</Badge>
                </div>
                <p className="mt-2 break-all text-xs font-semibold">{slot.src.replace("/images/", "")}.jpg</p>
                <p className="text-xs text-muted">
                  {slot.size}, {slot.ratio}
                </p>
                {slot.mobile && (
                  <p className="break-all text-xs text-muted">
                    {slot.mobile.replace("/images/", "")}.jpg, {slot.mobileSize}
                  </p>
                )}
                <p className="mt-1 text-xs text-muted">{slot.shows}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
