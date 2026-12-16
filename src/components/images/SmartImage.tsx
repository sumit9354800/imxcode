"use client";

import Image, { getImageProps } from "next/image";
import { Camera } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

import { images, type ImageKey, type ImageSlot } from "@/lib/images";
import { useImageManifest } from "@/components/images/ImageManifestProvider";
import { cn } from "@/lib/utils";

type Common = {
  className?: string;
  /** Fill the (positioned) parent instead of reserving its own aspect ratio */
  fill?: boolean;
  /** Only for the first picture on screen */
  priority?: boolean;
  sizes?: string;
  /** Gentle zoom when a parent with the `group` class is hovered */
  zoom?: boolean;
  reveal?: boolean;
  alt?: string;
  ratio?: string;
  rounded?: boolean;
  fit?: "cover" | "contain";
};

type SmartImageProps = Common &
  (
    | { slot: ImageKey | ImageSlot; src?: never }
    /** A picture from the database: /uploads/... or a Cloudinary URL */
    | { src: string | null | undefined; slot?: ImageKey | ImageSlot }
  );

const isDev = process.env.NODE_ENV === "development";

export default function SmartImage(props: SmartImageProps) {
  const {
    className,
    fill = false,
    priority = false,
    sizes = "(max-width: 767px) 100vw, (max-width: 1279px) 60vw, 900px",
    zoom = false,
    reveal = true,
    rounded = true,
    fit = "cover",
  } = props;

  const manifest = useImageManifest();
  const [failed, setFailed] = useState(false);

  const slot = typeof props.slot === "string" ? (images[props.slot] as ImageSlot) : props.slot;
  const direct = props.src || undefined;

  useEffect(() => setFailed(false), [direct, slot?.src]);

  const added = slot && manifest[slot.src];
  const desktop = direct
    ? { src: direct, blur: undefined }
    : (added ?? (slot?.fallback ? { src: slot.fallback, blur: undefined } : undefined));
  const mobile = !direct && slot?.mobile ? manifest[slot.mobile] : undefined;
  const main = desktop ?? mobile;

  const ratio = props.ratio ?? slot?.ratio ?? "4/3";
  const mobileRatio = props.ratio ?? slot?.mobileRatio ?? ratio;
  const alt = props.alt ?? slot?.alt ?? "";

  const imageClass = cn(
    "absolute inset-0 h-full w-full",
    fit === "cover" ? "object-cover" : "object-contain",
    zoom &&
      "transition-transform duration-700 ease-out lg:group-hover:scale-[1.04] motion-reduce:transform-none",
  );

  let content: React.ReactNode;

  if (!main || failed) {
    content = <Placeholder slot={direct && !slot ? undefined : slot} alt={alt} />;
  } else if (desktop && mobile) {
    // Art direction: a different crop for phones
    const common = { alt, sizes, quality: 75, loading: priority ? "eager" : "lazy" } as const;
    const phone = getImageProps({ ...common, src: mobile.src, width: 1200, height: 1500 }).props;
    const wide = getImageProps({ ...common, src: desktop.src, width: 2400, height: 1350 }).props;
    content = (
      <picture>
        <source media="(max-width: 767px)" srcSet={phone.srcSet} sizes={sizes} />
        <source media="(min-width: 768px)" srcSet={wide.srcSet} sizes={sizes} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...wide}
          alt={alt}
          fetchPriority={priority ? "high" : undefined}
          className={imageClass}
          style={desktop.blur ? { background: `center / cover url(${desktop.blur})` } : undefined}
          onError={() => setFailed(true)}
        />
      </picture>
    );
  } else {
    content = (
      <Image
        src={main.src}
        alt={alt}
        fill
        sizes={sizes}
        preload={priority}
        loading={priority ? undefined : "lazy"}
        placeholder={main.blur ? "blur" : "empty"}
        blurDataURL={main.blur}
        className={imageClass}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden bg-surface",
        fill
          ? "absolute inset-0"
          : "relative w-full aspect-[var(--ratio-mobile)] md:aspect-[var(--ratio)]",
        rounded && "rounded-image",
        reveal && !priority && "reveal",
        className,
      )}
      style={{ "--ratio": ratio, "--ratio-mobile": mobileRatio } as CSSProperties}
    >
      {content}
    </div>
  );
}

function Placeholder({ slot, alt }: { slot?: ImageSlot; alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className="image-placeholder absolute inset-0 flex items-center justify-center rounded-[inherit] border border-line"
    >
      {isDev && (
        <div className="image-placeholder-label flex max-w-[88%] flex-col items-center gap-1 p-2 text-center text-muted">
          <Camera size={18} strokeWidth={1.5} aria-hidden="true" />
          {slot && (
            <>
              <span className="text-caption font-semibold break-all">
                {slot.src.replace("/images/", "")}
              </span>
              <span className="text-caption">
                {slot.size}
                {slot.mobileSize ? `, mobile ${slot.mobileSize}` : ""}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
