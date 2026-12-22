import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import SmartImage from "@/components/images/SmartImage";
import BannerFrame from "@/components/images/BannerFrame";
import { serviceImageBriefs, type ImageKey, type ServiceSlug } from "@/lib/images";
import { cn } from "@/lib/utils";
import { tx } from "@/lib/content/store";

const shell = "mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16";

/* Slim page banner. Its title is the iOS "large title" on phones. */
export function PageBanner({ slot, title }: { slot: ImageKey; title: string }) {
  return (
    <div data-page-banner className={cn(shell, "pb-3 pt-1 lg:pb-6 lg:pt-6")}>
      <BannerFrame slot={slot} priority className="min-h-[210px]">
        <p data-large-title className="type-large-title">
          {title}
        </p>
      </BannerFrame>
    </div>
  );
}

/* Big picture beside text, alternating sides */
export function SplitEditorial({
  slot,
  eyebrow,
  title,
  text,
  href,
  linkLabel,
  flip = false,
  tone = "bg",
}: {
  slot: ImageKey;
  eyebrow?: string;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
  flip?: boolean;
  tone?: "bg" | "surface";
}) {
  return (
    <section className={tone === "surface" ? "bg-surface" : "bg-bg"}>
      <div className={cn(shell, "grid items-center gap-7 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20")}>
        <div className={cn("group lg:col-span-7", flip && "lg:order-2")}>
          <SmartImage slot={slot} zoom sizes="(max-width: 1023px) 100vw, 58vw" className="rounded-card" />
        </div>
        <div className="lg:col-span-5">
          {eyebrow && <p className="text-xs font-medium text-muted">{eyebrow}</p>}
          <h2 className="type-title mt-2 text-ink">{title}</h2>
          <p className="mt-4 max-w-xl text-base text-muted">{text}</p>
          {href && linkLabel && (
            <Link
              href={href}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand"
            >
              {linkLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/* 3-5 tall pictures with captions: swipe on phones, columns on desktop */
export function ImageStrip({
  items,
  label,
  tone = "bg",
}: {
  items: { slot: ImageKey; title?: string; text?: string; href?: string }[];
  label: string;
  tone?: "bg" | "surface";
}) {
  return (
    <section aria-label={label} className={tone === "surface" ? "bg-surface" : "bg-bg"}>
      <div className="mx-auto max-w-[1600px] py-12 lg:px-12 lg:py-20 xl:px-16">
        <ul
          className={cn(
            "no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:scroll-px-8 sm:px-8 lg:gap-5 lg:px-0",
            items.length <= 5 && "lg:grid lg:overflow-visible",
          )}
          tabIndex={items.length > 5 ? 0 : undefined}
          style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
        >
          {items.map((item) => {
            const body = (
              <>
                <SmartImage slot={item.slot} zoom sizes="(max-width: 1023px) 70vw, 33vw" className="rounded-card" />
                {item.title && <p className="type-headline mt-4 text-ink">{item.title}</p>}
                {item.text && <p className="mt-1.5 text-sm text-muted">{item.text}</p>}
              </>
            );
            return (
              <li key={item.slot} className={cn("group w-[68vw] max-w-[300px] shrink-0 snap-start", items.length <= 5 && "lg:w-auto lg:max-w-none")}>
                {item.href ? (
                  <Link href={item.href} className="block">
                    {body}
                  </Link>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* Tall category cards with the label over the picture */
export function CategoryCards({
  items,
  label,
}: {
  items: { slot: ImageKey; title: string; href: string }[];
  label: string;
}) {
  return (
    <section aria-label={label} className="bg-bg">
      <div data-swipe="tiles" className={cn(shell, "grid grid-cols-2 gap-3 py-12 md:grid-cols-3 lg:gap-5 lg:py-16 xl:grid-cols-6")}>
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="group block active:scale-[0.98] transition-transform">
            <BannerFrame slot={item.slot} compact ratio="3/4" sizes="(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 17vw">
              <span className="type-headline block">{item.title}</span>
            </BannerFrame>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* Wide picture on its own */
export function WideImage({ slot, tone = "bg", ratio }: { slot: ImageKey; tone?: "bg" | "surface"; ratio?: string }) {
  return (
    <div className={tone === "surface" ? "bg-surface" : "bg-bg"}>
      <div className={cn(shell, "py-8 lg:py-12")}>
        <SmartImage slot={slot} ratio={ratio} sizes="100vw" className="rounded-card" />
      </div>
    </div>
  );
}

/* Mosaic */
const bento: { slot: ImageKey; className: string }[] = [
  { slot: "homeBento1", className: "col-span-2 row-span-2" },
  { slot: "homeBento2", className: "col-span-2" },
  { slot: "homeBento3", className: "" },
  { slot: "homeBento4", className: "" },
  { slot: "homeBento5", className: "" },
  { slot: "homeBento6", className: "" },
  { slot: "homeBento7", className: "col-span-2" },
];

export function BentoGallery() {
  return (
    <section aria-label="Studio gallery" className="bg-bg">
      <div data-swipe="bento" className={cn(shell, "grid auto-rows-[calc((100vw-52px)/2)] grid-cols-2 gap-3 py-12 sm:auto-rows-[calc((100vw-76px)/2)] lg:auto-rows-[minmax(0,19vw)] lg:grid-cols-4 lg:gap-5 lg:py-20 2xl:auto-rows-[340px]")}>
        {bento.map((tile) => (
          <div key={tile.slot} className={cn("group relative", tile.className)}>
            <SmartImage slot={tile.slot} fill zoom sizes="(max-width: 1023px) 100vw, 50vw" className="rounded-card" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* Large picture with a smaller one overlapping its corner */
export function OverlapImages({ large, small }: { large: ImageKey; small: ImageKey }) {
  return (
    <section aria-label="Inside the studio" className="bg-bg">
      <div className={cn(shell, "py-12 lg:py-20")}>
        <div className="relative pb-16 lg:pb-24">
          <SmartImage slot={large} sizes="(max-width: 1023px) 100vw, 84vw" className="rounded-card lg:w-10/12" />
          <div className="absolute bottom-0 right-0 w-1/2 rounded-[28px] bg-bg p-1.5 sm:w-2/5 lg:w-1/3">
            <SmartImage slot={small} sizes="(max-width: 1023px) 50vw, 33vw" className="rounded-card" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Four pictures for a service page, in one of two arrangements */
export function ServiceGallery({ service }: { service: ServiceSlug }) {
  const mirrored = Object.keys(serviceImageBriefs).indexOf(service) % 2 === 1;
  const details = [1, 2, 3].map((n) => `service-${service}-detail-${n}` as ImageKey);

  return (
    <section aria-label="Pictures of our work" className="bg-bg">
      <div className={cn(shell, "grid grid-cols-3 gap-3 py-10 lg:grid-cols-12 lg:gap-5 lg:py-16")}>
        <div className={cn("group col-span-3 lg:col-span-6", mirrored && "lg:order-2")}>
          <SmartImage slot={`service-${service}-cover`} zoom sizes="(max-width: 1023px) 100vw, 50vw" className="rounded-card" />
        </div>
        <div className="col-span-3 grid grid-cols-3 gap-3 lg:col-span-6 lg:gap-5">
          {details.map((slot, i) => (
            <div key={slot} className={cn("group", i === 1 && "lg:pt-10")}>
              <SmartImage slot={slot} zoom sizes="(max-width: 1023px) 33vw, 17vw" className="rounded-card" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InstagramGrid({ url }: { url: string }) {
  const handle = url.replace(/\/+$/, "").split("/").pop();
  return (
    <section aria-label="Instagram" className="bg-bg">
      <div className={cn(shell, "py-12 lg:py-20")}>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="type-headline text-ink">@{handle}</p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold text-ink transition hover:border-muted active:scale-95"
          >
            {tx("images/ImageSections#follow", "Follow")}
          </a>
        </div>
        <div className="grid grid-cols-4 gap-2 lg:gap-5">
          {([1, 2, 3, 4, 5, 6, 7, 8] as const).map((n) => (
            <a key={n} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open Instagram, picture ${n}`} className="group">
              <SmartImage slot={`instagram${n}`} zoom sizes="25vw" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
