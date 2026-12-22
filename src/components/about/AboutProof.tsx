import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { aboutProof } from "@/data/about-proof";
import { tx } from "@/lib/content/store";

export default function AboutProof() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* =====================================================
          AMBIENT BACKGROUND
      ====================================================== */}

      

      

      {/* =====================================================
          TECHNICAL GRID
      ====================================================== */}

      

      {/* =====================================================
          BACKGROUND NUMBER
      ====================================================== */}

      

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="relative mx-auto max-w-[1500px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.45fr_1.55fr] lg:items-end lg:gap-12">
          {/* Eyebrow */}

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {aboutProof.eyebrow}
              </span>
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <span className="text-caption text-muted">
                {tx("about/AboutProof#proof-09", "Proof / 09")}
              </span>

              <span className="h-px w-8 bg-line" />
            </div>
          </div>

          {/* Main heading */}

          <div>
            <h2 className="type-title max-w-5xl">
              {aboutProof.title}
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-6 text-muted sm:text-sm sm:leading-7">
              {aboutProof.description}
            </p>
          </div>
        </div>

        {/* =====================================================
            STATISTICS
        ====================================================== */}

        <div className="relative mt-10 border-y border-line sm:mt-12">
          {/* Desktop connection line */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-1/2 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
          />

          <div data-grid2 className="grid sm:grid-cols-2 lg:grid-cols-4">
            {aboutProof.stats.map((stat, index) => (
              <article
                key={stat.label}
                className="group relative min-h-[220px] overflow-hidden border-line px-5 py-7 transition-all duration-300 hover:bg-bg sm:px-6 sm:py-8 lg:min-h-[235px] lg:px-7"
              >
                {/* Vertical separators */}

                {index !== 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-8 hidden h-[calc(100%-4rem)] w-px bg-line sm:block"
                  />
                )}

                {/* Olive top line */}

                <span
                  aria-hidden="true"
                  className="absolute left-5 right-5 top-0 h-px origin-left scale-x-0 bg-line transition-transform duration-500 group-hover:scale-x-100 sm:left-6 sm:right-6"
                />

                {/* Top row */}

                <div className="relative flex items-center justify-between">
                  <span className="text-caption font-semibold text-muted">
                    0{index + 1}
                  </span>

                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
                    strokeWidth={1.4}
                  />
                </div>

                {/* Value */}

                <div className="relative mt-10">
                  <div className="text-4xl font-semibold text-muted sm:text-4xl">
                    {stat.value}
                  </div>

                  <div className="mt-4 h-px w-10 bg-line transition-all duration-300 group-hover:w-16" />
                </div>

                {/* Label */}

                <h3 className="type-headline relative mt-4 text-ink">
                  {stat.label}
                </h3>

                {/* Description */}

                <p className="relative mt-2 max-w-xs text-caption leading-5 text-muted">
                  {stat.description}
                </p>

                {/* Bottom marker */}

                <div className="relative mt-5 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-muted" />

                  <span className="text-caption text-muted">
                    {tx("about/AboutProof#verified-metric", "Verified metric")}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* =====================================================
            BOTTOM PROOF STATEMENT
        ====================================================== */}

        <div className="mt-10 border-t border-line pt-7 sm:mt-12 sm:pt-8">
          <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
            {/* Statement */}

            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption font-semibold text-muted">
                  {tx("about/AboutProof#our-track-record", "Our track record")}
                </span>
              </div>

              <p className="max-w-4xl text-4xl font-medium text-ink">
                {aboutProof.statement}
              </p>
            </div>

            {/* CTA */}

            <Link
              href="/work"
              className="group inline-flex w-fit items-center gap-3 border-b border-line pb-2 text-xs font-medium text-ink transition-colors duration-300 hover:text-brand"
            >
              {tx("about/AboutProof#see-our-work", "See our work")}

              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>

        {/* =====================================================
            BOTTOM META
        ====================================================== */}

        <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
          <span className="text-caption text-muted">
            {tx("about/AboutProof#imx-digital-studio", "IMX Digital Studio")}
          </span>

          <span className="text-caption text-muted">
            {tx("about/AboutProof#about-09", "About / 09")}
          </span>
        </div>
      </div>
    </section>
  );
}