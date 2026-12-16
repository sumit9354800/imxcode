"use client";

import SmartImage from "@/components/images/SmartImage";
import { useImageManifest } from "@/components/images/ImageManifestProvider";
import { images, type ImageKey, type ImageSlot } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Picture with text over its lower edge. With a picture in place the text is
 * white on a soft dark gradient; without one it is dark on a neutral tile, so
 * it is readable either way.
 */
export default function BannerFrame({
  slot,
  children,
  className,
  compact = false,
  priority = false,
  ratio,
  sizes = "100vw",
}: {
  slot: ImageKey;
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
  priority?: boolean;
  ratio?: string;
  sizes?: string;
}) {
  const manifest = useImageManifest();
  const config = images[slot] as ImageSlot;
  const filled = Boolean(manifest[config.src] || (config.mobile && manifest[config.mobile]));

  return (
    <div className={cn("relative overflow-clip rounded-card", className)}>
      <div className={filled && priority ? "parallax" : undefined}>
        <SmartImage
          slot={slot}
          ratio={ratio}
          zoom={compact}
          priority={priority}
          sizes={sizes}
          alt={filled ? undefined : ""}
          className={cn("rounded-card", className)}
        />
      </div>
      {filled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-scrim/70 to-transparent"
        />
      )}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0",
          compact ? "p-4" : "p-5 sm:p-8 lg:p-10",
          filled ? "text-white" : "text-ink",
        )}
      >
        {children}
      </div>
    </div>
  );
}
