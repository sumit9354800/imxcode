"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import SmartImage from "@/components/images/SmartImage";
import { useImageManifest } from "@/components/images/ImageManifestProvider";
import { images, type ImageKey, type ImageSlot } from "@/lib/images";
import { cn } from "@/lib/utils";

export type GalleryItem = { slot?: ImageKey | ImageSlot; src?: string; alt?: string; ratio?: string };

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
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
          {items.map((item, i) =>
            tile(
              item,
              i,
              cn("w-[86vw] shrink-0 snap-center lg:w-auto", i === 0 && "lg:col-span-4"),
              i === 0 ? "16/10" : "4/3",
            ),
          )}
        </div>
      )}
      <AnimatePresence>
        {index !== null && filled.length > 0 && (
          <Lightbox items={filled} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const item = items[index];

  const go = useCallback(
    (step: number) => {
      setZoomed(false);
      onIndex((index + step + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      before?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "Tab") {
        const buttons = [...(boxRef.current?.querySelectorAll<HTMLElement>("button") ?? [])];
        const at = buttons.indexOf(document.activeElement as HTMLElement);
        event.preventDefault();
        buttons[(at + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const control =
    "flex h-11 w-11 items-center justify-center rounded-full bg-bar text-on-bar transition active:scale-95";

  return (
    <motion.div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label="Picture viewer"
      className="fixed inset-0 z-[300] touch-none bg-scrim/90"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        key={index}
        className={cn("absolute inset-0 m-4 sm:m-14", zoomed ? "cursor-zoom-out" : "cursor-zoom-in")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, scale: zoomed ? 2 : 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        drag={zoomed ? true : "x"}
        dragConstraints={zoomed ? { left: -300, right: 300, top: -300, bottom: 300 } : { left: 0, right: 0 }}
        dragElastic={0.6}
        onDragEnd={(_, info) => {
          if (zoomed || items.length < 2) return;
          if (info.offset.x < -70) go(1);
          if (info.offset.x > 70) go(-1);
        }}
        onTap={() => setZoomed((value) => !value)}
      >
        <div className="pointer-events-none absolute inset-0 select-none">
          {item.src ? (
            <SmartImage src={item.src} alt={item.alt} fill fit="contain" priority sizes="100vw" rounded={false} className="bg-transparent" />
          ) : (
            <SmartImage slot={item.slot!} alt={item.alt} fill fit="contain" priority sizes="100vw" rounded={false} className="bg-transparent" />
          )}
        </div>
      </motion.div>

      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className={cn(control, "absolute right-4 top-[calc(1rem+env(safe-area-inset-top))]")}>
        <X size={20} aria-hidden="true" />
      </button>
      {items.length > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous picture" className={cn(control, "absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-4")}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next picture" className={cn(control, "absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-4")}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </>
      )}
    </motion.div>
  );
}
