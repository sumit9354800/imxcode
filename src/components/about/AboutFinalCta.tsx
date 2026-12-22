import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { aboutCta } from "@/data/about-cta";
import { tx } from "@/lib/content/store";

export default function AboutFinalCta() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* =====================================================
          DECORATIVE BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Large rings */}

        <div className="absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full border border-line" />

        <div className="absolute -right-16 -top-16 h-[320px] w-[320px] rounded-full border border-line" />

        <div className="absolute -right-4 -top-4 h-[220px] w-[220px] rounded-full border border-line" />

        {/* Technical lines */}

        <div className="absolute bottom-0 left-0 h-px w-full bg-line" />

        <div className="absolute left-[12%] top-0 h-full w-px bg-line" />

        <div className="absolute left-[24%] top-0 h-full w-px bg-line" />

        <div className="absolute right-[12%] top-0 hidden h-full w-px bg-line lg:block" />

        {/* Ambient glow */}

        
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="relative mx-auto flex min-h-[480px] max-w-[1500px] flex-col justify-between px-6 py-12 sm:min-h-[500px] sm:px-8 sm:py-14 lg:min-h-[530px] lg:px-12 lg:py-16 xl:px-16">
        {/* =====================================================
            TOP BAR
        ====================================================== */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <span className="text-caption font-semibold">
              {aboutCta.eyebrow}
            </span>
          </div>

          <span className="text-caption text-muted">
            {tx("about/AboutFinalCta#imx-01", "IMX / 01")}
          </span>
        </div>

        {/* =====================================================
            MAIN CTA
        ====================================================== */}

        <div className="mt-14 lg:mt-16">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
            {/* Heading */}

            <div>
              <div className="mb-5 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption text-muted">
                  {tx("about/AboutFinalCta#start-something-meaningful", "Start something meaningful")}
                </span>
              </div>

              <h2 className="type-title max-w-5xl">
                {aboutCta.title}
              </h2>
            </div>

            {/* Description + Actions */}

            <div className="lg:pb-1">
              <p className="max-w-xl text-sm leading-6 text-muted sm:text-sm sm:leading-7">
                {aboutCta.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                {/* Primary */}

                <Link
                  href={aboutCta.primaryAction.href}
                  className="group inline-flex items-center justify-center gap-3 bg-ink px-5 py-3.5 text-xs font-medium text-bg transition-all duration-300 hover:-translate-y-1 rounded-full"
                >
                  {aboutCta.primaryAction.label}

                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>

                {/* Secondary */}

                <Link
                  href={aboutCta.secondaryAction.href}
                  className="group inline-flex items-center justify-center gap-3 border border-line px-5 py-3.5 text-xs font-medium transition-all duration-300 hover:-translate-y-1 hover:border-muted hover:bg-bg rounded-full"
                >
                  {aboutCta.secondaryAction.label}

                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            BOTTOM META
        ====================================================== */}

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-5 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="text-caption font-semibold text-muted">
              {tx("about/AboutFinalCta#technology-design-creative", "Technology · Design · Creative")}
            </span>
          </div>

          <span className="text-caption font-semibold text-muted">
            {tx("about/AboutFinalCta#built-by-imx", "Built by IMX")}
          </span>
        </div>
      </div>
    </section>
  );
}