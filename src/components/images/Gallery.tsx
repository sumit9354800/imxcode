"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import SmartImage from "@/components/images/SmartImage";
import { useImageManifest } from "@/components/images/ImageManifestProvider";
import { images, type ImageKey, type ImageSlot } from "@/lib/images";
import { cn } from "@/lib/utils";

export type GalleryItem = { slot?: ImageKey | ImageSlot; src?: string; alt?: string; ratio?: string };

// Only downloaded when someone opens a picture
const Lightbox = dynamic(() => import("@/components/images/Lightbox"), { ssr: false });

/**
 * Picture grid that opens a full-screen viewer: swipe on phones, arrow keys on
 * desktop, tap or double-click to zoom.
 */
export default function Gallery({
  items,
  layout = "masonry",
  label,
}: {
  items: GalleryItem[];
  layout?: "masonry" | "product";
  label: string;
}) {
  const manifest = useImageManifest();
  const [index, setIndex] = useState<number | null>(null);

  const isFilled = (item: GalleryItem) => {
    if (item.src) return true;
    const slot = typeof item.slot === "string" ? (images[item.slot] as ImageSlot) : item.slot;
    return Boolean(slot && manifest[slot.src]);
  };

  const filled = items.filter(isFilled);

  const tile = (item: GalleryItem, i: number, className?: string, ratio?: string) => {
    const picture = item.src ? (
      <SmartImage src={item.src} alt={item.alt} ratio={ratio ?? item.ratio} zoom priority={layout === "product" && i === 0} className="rounded-card" />
    ) : (
      <SmartImage slot={item.slot!} alt={item.alt} ratio={ratio} zoom className="rounded-card" />
    );

    return isFilled(item) ? (
      <button
        key={i}
        type="button"
        onClick={() => setIndex(filled.indexOf(item))}
        aria-label={`Open picture ${i + 1} of ${items.length}`}
        className={cn("group block w-full cursor-zoom-in", className)}
      >
        {picture}
      </button>
    ) : (
      <div key={i} className={cn("w-full", className)}>
        {picture}
      </div>
    );
  };

  return (
    <div role="group" aria-label={label}>
      {layout === "masonry" ? (
        <div className="columns-2 gap-3 lg:columns-4 lg:gap-5">
          {items.map((item, i) => tile(item, i, "mb-3 break-inside-avoid lg:mb-5"))}
        </div>
      ) : (
        <div
          className={cn(
            "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:gap-5 lg:overflow-visible lg:px-0",
            // The small pictures under the big one fill the row, however many there are
            ["lg:grid-cols-1", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3"][items.length - 1] ?? "lg:grid-cols-4",
            items.length > 1 && "lg:grid",
          )}
        >
          {items.map((item, i) =>
            tile(
              item,
              i,
              cn(items.length === 1 ? "w-full" : "w-[86vw] shrink-0 snap-center lg:w-auto", i === 0 && "lg:col-span-full"),
              i === 0 ? "16/10" : "4/3",
            ),
          )}
        </div>
      )}
      {index !== null && filled.length > 0 && (
          <Lightbox items={filled} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
        )}
    </div>
  );
}
