"use client";

import { Camera } from "lucide-react";
import SmartImage from "@/components/images/SmartImage";
import { useImageManifest } from "@/components/images/ImageManifestProvider";
import { images, type ImageKey, type ImageSlot } from "@/lib/images";
import { cn } from "@/lib/utils";
import { tx } from "@/lib/content/store";

/**
 * A section whose background is an image slot. Once the picture exists, a dark
 * gradient sits behind the text, the text turns white and anything marked
 * `photo-hide` disappears. Until then the section keeps its normal design.
 */
export default function PhotoSection({
  slot,
  className,
  children,
  priority = false,
}: {
  slot: ImageKey;
  className?: string;
  children: React.ReactNode;
  priority?: boolean;
}) {
  const manifest = useImageManifest();
  const config = images[slot] as ImageSlot;
  const filled = Boolean(manifest[config.src] || (config.mobile && manifest[config.mobile]));

  return (
    <section className={cn("relative", className, "overflow-clip", filled && "on-photo bg-scrim")}>
      {filled ? (
        <>
          <div className="parallax absolute inset-0">
            <SmartImage slot={slot} fill priority={priority} alt="" reveal={false} rounded={false} sizes="100vw" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-scrim/80 via-scrim/60 to-scrim/45 lg:bg-gradient-to-r lg:to-transparent"
          />
        </>
      ) : (
        process.env.NODE_ENV === "development" && (
          <p className="absolute right-4 top-4 z-30 flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1 text-caption text-muted">
            <Camera size={13} aria-hidden="true" />
            {tx("images/PhotoSection#background", "Background: ")}{config.src.replace("/images/", "")} {config.size}
          </p>
        )
      )}
      {children}
    </section>
  );
}
