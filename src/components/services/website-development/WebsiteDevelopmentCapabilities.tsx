import { ArrowUpRight } from "lucide-react";
import { websiteCapabilities } from "@/data/services/website-development";
import { tx } from "@/lib/content/store";

export default function WebsiteDevelopmentCapabilities() {
  return (
    <section
      id="website-capabilities"
      className="relative overflow-hidden bg-surface text-ink"
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      

      

      {/* Technical vertical lines */}
      <div className="pointer-events-none absolute inset-y-0 left-[8%] w-px bg-line" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-line" />
      <div className="pointer-events-none absolute inset-y-0 right-[8%] w-px bg-line" />

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* =================================================
            HEADER
        ================================================== */}

        <div className="grid gap-7 lg:grid-cols-[0.28fr_0.72fr] lg:items-end">
          {/* Eyebrow */}

          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-bg" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-muted" />
              </span>

              <span className="text-caption font-semibold text-muted">
                {tx("services/website-development/WebsiteDevelopmentCapabilities#what-goes-into-it", "What Goes Into It")}
              </span>
            </div>

            <div className="mt-5 hidden items-center gap-3 lg:flex">
              <span className="text-caption text-muted">
                {tx("services/website-development/WebsiteDevelopmentCapabilities#web-architecture", "Web / Architecture")}
              </span>

              <span className="h-px w-8 bg-line" />

              <span className="text-caption text-muted">
                01 — 05
              </span>
            </div>
          </div>

          {/* Heading */}

          <div>
            <h2 className="type-title max-w-[900px]">
              {tx("services/website-development/WebsiteDevelopmentCapabilities#more-than-a", "More than a")}
              <br />
              {tx("services/website-development/WebsiteDevelopmentCapabilities#good-looking", "good-looking")}
              <br />
              <span className="text-muted">{tx("services/website-development/WebsiteDevelopmentCapabilities#website", "website.")}</span>
            </h2>

            <p className="mt-5 max-w-[650px] text-sm leading-6 text-muted sm:text-sm sm:leading-7">
              {tx("services/website-development/WebsiteDevelopmentCapabilities#every-website-is-built-on-a-foundation-o", "Every website is built on a foundation of structure, engineering, performance and the right digital tools.")}
            </p>
          </div>
        </div>

        {/* =================================================
            CAPABILITY GRID
        ================================================== */}

        <div data-swipe="cards" className="mt-10 grid gap-px overflow-hidden border border-line bg-bg lg:mt-12 lg:grid-cols-2 rounded-card">
          {websiteCapabilities.map((capability, index) => (
            <div
              key={capability.number}
              className="group relative min-w-0 bg-surface px-5 py-6 transition-colors duration-500 hover:bg-surface sm:px-7 sm:py-7 lg:px-8 lg:py-8"
            >
              {/* Hover indicator */}

              <div
                className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-line transition-transform duration-500 group-hover:scale-y-100"
              />

              {/* =================================================
                  TOP META
              ================================================== */}

              <div className="flex items-center justify-between">
                <span className="text-caption font-semibold text-muted">
                  {capability.number}
                </span>

                <span className="text-caption text-muted">
                  {tx("services/website-development/WebsiteDevelopmentCapabilities#capability", "Capability ")}{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* =================================================
                  TITLE
              ================================================== */}

              <div className="mt-7 flex items-start justify-between gap-5">
                <div className="min-w-0">
                  <h3 className="type-headline text-ink transition-colors duration-300">
                    {capability.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="h-px w-7 bg-line transition-all duration-500 group-hover:w-12" />

                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.4}
                      className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    />
                  </div>
                </div>

                {/* Large index */}
                <span className="shrink-0 text-3xl text-muted sm:text-3xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* =================================================
                  DESCRIPTION
              ================================================== */}

              <p className="mt-6 max-w-[620px] text-xs leading-6 text-muted transition-colors duration-300 group-hover:text-ink sm:text-sm sm:leading-6">
                {capability.description}
              </p>

              {/* =================================================
                  ITEMS
              ================================================== */}

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5">
                {capability.items.map((item) => (
                  <span
                    key={item}
                    className="relative pl-3 text-caption font-medium text-muted transition-colors duration-300 group-hover:text-ink"
                  >
                    <span className="absolute left-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-muted" />
                    {item}
                  </span>
                ))}
              </div>

              {/* =================================================
                  BOTTOM SIGNAL
              ================================================== */}

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-px w-8 bg-line transition-all duration-500 group-hover:w-14 group-hover:bg-ink" />

                  <span className="text-caption text-muted">
                    {tx("services/website-development/WebsiteDevelopmentCapabilities#digital-layer", "Digital Layer")}
                  </span>
                </div>

                <span className="h-1.5 w-1.5 rounded-full bg-muted transition-all duration-300 group-hover:scale-125 group-hover:bg-ink" />
              </div>
            </div>
          ))}
        </div>

        {/* =================================================
            BOTTOM SYSTEM
        ================================================== */}

        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-caption font-semibold text-muted">
              {tx("services/website-development/WebsiteDevelopmentCapabilities#system", "System")}
            </span>

            <span className="h-px w-7 bg-line" />

            <span className="text-caption text-muted">
              {tx("services/website-development/WebsiteDevelopmentCapabilities#design-engineering-performance", "Design · Engineering · Performance")}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-caption text-muted">
              {tx("services/website-development/WebsiteDevelopmentCapabilities#built-for-real-world-use", "Built for real-world use")}
            </span>

            <span className="h-1.5 w-1.5 rounded-full bg-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}