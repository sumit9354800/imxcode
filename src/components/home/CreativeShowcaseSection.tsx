import SmartImage from "@/components/images/SmartImage";
import type { ImageKey } from "@/lib/images";
import Link from "next/link";
import { creativeItems } from "@/data/creative";
import { tx } from "@/lib/content/store";

export default function CreativeShowcaseSection() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* Ambient olive glow */}
      

      <div className="relative mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
          <div>
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="h-px w-10 bg-line"
              />

              <p className="text-caption font-medium text-ink sm:text-xs">
                {tx("home/CreativeShowcaseSection#creative-work", "Creative work")}
              </p>
            </div>

            <h2 className="type-title mt-6 max-w-3xl text-ink">
              {tx("home/CreativeShowcaseSection#where-ideas-become", "Where ideas become")}
              <span className="block text-muted">{tx("home/CreativeShowcaseSection#visual", "visual.")}</span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-6 text-ink sm:text-base sm:leading-7">
            {tx("home/CreativeShowcaseSection#we-shape-interfaces-identities-and-visua", "We shape interfaces, identities and visual content into a consistent digital presence that people can recognize and remember.")}
          </p>
        </div>

        {/* Creative showcase */}
        <div className="no-scrollbar -mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:px-0 lg:mt-14 lg:grid-cols-4">
          {creativeItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-card sm:w-auto border border-line bg-bg transition-colors duration-300 hover:border-muted"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                <SmartImage slot={`creative${Number(item.number)}` as ImageKey} alt={item.title} fill zoom reveal={false} rounded={false} sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw" />

                <div className="absolute inset-0 bg-scrim/15 transition-colors duration-500 group-hover:bg-scrim/20" />

                {/* Number */}
                <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-bg/20 bg-bg/15 text-caption font-medium text-bg backdrop-blur-md">
                  {item.number}
                </span>

                {/* Arrow */}
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-on-brand/30 bg-brand text-sm text-on-brand opacity-0 translate-y-1 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  ↗
                </span>
              </div>

              {/* Content */}
              <div className="px-4 py-4 sm:px-5 sm:py-5">
                <p className="text-caption font-medium text-brand">
                  {item.category}
                </p>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <h3 className="type-headline text-ink">
                    {item.title}
                  </h3>

                  <span
                    aria-hidden="true"
                    className="text-muted transition-colors duration-300 group-hover:text-brand"
                  >
                    →
                  </span>
                </div>
              </div>

              {/* Bottom accent */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-0 bg-brand transition-all duration-500 group-hover:w-full"
              />
            </Link>
          ))}
        </div>

        {/* Compact CTA */}
        <div className="mt-8 flex justify-end">
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 text-xs font-medium text-ink transition-colors duration-300 hover:border-muted hover:bg-brand"
          >
            {tx("home/CreativeShowcaseSection#explore-creative-services", "Explore creative services")}

            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}