import PhotoSection from "@/components/images/PhotoSection";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { workCta } from "@/data/work-cta";
import { tx } from "@/lib/content/store";

export default function WorkFinalCta() {
  return (
    <PhotoSection slot="ctaWork" className="relative min-h-[620px] overflow-hidden bg-surface text-ink sm:min-h-[680px] lg:min-h-[760px]">
      {/* =====================================================
          ATMOSPHERE
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Olive atmospheric glow */}

        

        

        {/* Technical grid */}

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--border) 1px, transparent 1px),
              linear-gradient(to bottom, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "90px 90px",
          }}
        />

        {/* Large editorial number */}

        <div className="absolute -bottom-20 right-[-2%] select-none text-4xl font-semibold text-line">
          10
        </div>

        {/* Vertical technical line */}

        <div className="absolute bottom-0 left-[8%] top-0 hidden w-px bg-line lg:block" />

        <div className="absolute bottom-0 right-[12%] top-0 hidden w-px bg-line lg:block" />
      </div>

      <div className="relative mx-auto flex min-h-[620px] max-w-[1600px] flex-col px-5 py-10 sm:min-h-[680px] sm:px-8 sm:py-12 lg:min-h-[760px] lg:px-12 lg:py-16 xl:px-16">
        {/* =====================================================
            TOP SYSTEM BAR
        ====================================================== */}

        <div className="flex items-center justify-between border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="text-caption font-medium text-muted">
              {workCta.eyebrow}
            </span>
          </div>

          <span className="text-caption text-muted">
            {tx("work/WorkFinalCta#imx-010", "IMX / 010")}
          </span>
        </div>

        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}

        <div className="flex flex-1 items-center py-20 sm:py-24 lg:py-28">
          <div className="grid w-full gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-20">
            {/* LEFT — MASSIVE STATEMENT */}

            <div>
              <div className="mb-8 flex items-center gap-4">
                <span className="h-px w-12 bg-line" />

                <span className="text-caption text-muted">
                  {tx("work/WorkFinalCta#start-something-meaningful", "Start something meaningful")}
                </span>
              </div>

              <h2 className="type-title max-w-6xl">
                {workCta.title}
              </h2>

              {/* Decorative underline */}

              <div className="mt-10 flex items-center gap-3">
                <span className="h-px w-16 bg-line" />

                <span className="h-px w-3 bg-line" />

                <span className="h-px w-3 bg-line" />
              </div>
            </div>

            {/* RIGHT — CTA PANEL */}

            <div className="relative lg:pl-8">
              {/* Small orbital accent */}

              <div
                aria-hidden="true"
                className="absolute -right-4 -top-10 hidden h-32 w-32 rounded-full border border-line lg:block"
              />

              <div
                aria-hidden="true"
                className="absolute -right-4 -top-10 hidden h-32 w-32 rotate-45 rounded-full border border-line lg:block"
              />

              <p className="relative max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                {workCta.description}
              </p>

              {/* Actions */}

              <div className="relative mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  href={workCta.primaryAction.href}
                  className="group inline-flex items-center justify-between gap-6 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-on-brand transition-all duration-300 hover:bg-brand hover:shadow-soft"
                >
                  <span>{workCta.primaryAction.label}</span>

                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-on-brand/15">
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>

                <Link
                  href={workCta.secondaryAction.href}
                  className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-muted hover:bg-bg hover:text-bg"
                >
                  {workCta.secondaryAction.label}
                </Link>
              </div>

              {/* Small information block */}

              <div className="mt-12 border-l border-line pl-5">
                <p className="text-caption text-muted">
                  {tx("work/WorkFinalCta#what-comes-next", "What comes next")}
                </p>

                <p className="mt-2 text-xs leading-6 text-muted">
                  {tx("work/WorkFinalCta#strategy-design-technology-launch", "Strategy → Design → Technology → Launch")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            BOTTOM SYSTEM
        ====================================================== */}

        <div className="border-t border-line pt-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {[
                "Strategy",
                "Design",
                "Technology",
                "Creative",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-caption text-muted"
                >
                  {index > 0 && (
                    <span className="mr-2 h-1 w-1 rounded-full bg-muted" />
                  )}

                  {item}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption text-muted">
                {tx("work/WorkFinalCta#imx-digital-studio", "IMX Digital Studio")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          SIDE SIGNAL
      ====================================================== */}

      <div
        aria-hidden="true"
        className="absolute bottom-24 right-5 hidden flex-col items-center gap-3 lg:flex xl:right-8"
      >
        <span className="text-caption text-muted [writing-mode:vertical-rl]">
          {tx("work/WorkFinalCta#digital-experiences", "Digital experiences")}
        </span>

        <span className="h-16 w-px bg-gradient-to-b from-line to-transparent" />
      </div>
    </PhotoSection>
  );
}