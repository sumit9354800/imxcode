import { ArrowUpRight } from "lucide-react";
import { workImpactItems } from "@/data/work-impact";
import { tx } from "@/lib/content/store";

export default function WorkImpactSection() {
  return (
    <section
      id="work-impact"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {/* =====================================================
          EDITORIAL BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Huge background word */}

        <div className="absolute -bottom-8 left-[-2%] select-none text-4xl font-semibold text-line">
          {tx("work/WorkImpactSection#impact", "IMPACT")}
        </div>

        {/* Olive glow */}

        

        {/* Technical vertical line */}

        <div className="absolute right-[12%] top-0 hidden h-full w-px bg-line lg:block" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28 xl:px-16">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          {/* Label */}

          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center gap-2">
              <span className="h-8 w-px bg-line" />

              <span className="h-1.5 w-1.5 rounded-full bg-muted" />
            </div>

            <div>
              <p className="text-caption font-semibold text-muted">
                {tx("work/WorkImpactSection#work-in-numbers", "Work in numbers")}
              </p>

              <p className="mt-5 max-w-xs text-sm leading-6 text-muted">
                {tx("work/WorkImpactSection#the-work-is-visual", "The work is visual.")}
                <br />
                {tx("work/WorkImpactSection#the-impact-goes-deeper", "The impact goes deeper.")}
              </p>
            </div>
          </div>

          {/* Heading */}

          <div>
            <h2 className="type-title max-w-5xl">
              {tx("work/WorkImpactSection#built-to-perform", "Built to perform.")}
              <span className="block text-muted">
                {tx("work/WorkImpactSection#designed-to-matter", "Designed to matter.")}
              </span>
            </h2>
          </div>
        </div>

        {/* =====================================================
            IMPACT METRICS
        ====================================================== */}

        <div className="mt-16 border-y border-line lg:mt-24">
          <div data-grid2 className="grid sm:grid-cols-2 lg:grid-cols-4">
            {workImpactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.label}
                  className={` group relative min-w-0 px-0 py-8 sm:px-7 sm:py-10 lg:px-8 lg:py-12 xl:px-10 ${
                      index !== 0
                        ? "border-t border-line sm:border-t-0 sm:border-l"
                        : ""
                    }
                    ${
                      index === 2
                        ? "lg:border-l"
                        : ""
                    }
                  `}
                >
                  {/* Index */}

                  <div className="flex items-center justify-between">
                    <span className="text-caption text-muted">
                      0{index + 1}
                    </span>

                    <Icon
                      size={15}
                      strokeWidth={1.4}
                      className="text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-ink"
                    />
                  </div>

                  {/* Label */}

                  <p className="mt-10 text-caption font-semibold text-muted">
                    {item.label}
                  </p>

                  {/* Big Number */}

                  <p className="mt-3 whitespace-nowrap text-4xl font-semibold transition-all duration-500 group-hover:translate-x-1 group-hover:text-ink">
                    {item.value}
                  </p>

                  {/* Description */}

                  <p className="mt-5 max-w-xs text-xs leading-6 text-muted sm:text-sm">
                    {item.description}
                  </p>

                  {/* Bottom indicator */}

                  <div className="mt-8 flex items-center gap-2">
                    <span className="h-px w-5 bg-line transition-all duration-500 group-hover:w-10 group-hover:bg-ink" />

                    <span className="h-1 w-1 rounded-full bg-muted group-hover:bg-ink" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            BOTTOM EDITORIAL STATEMENT
        ====================================================== */}

        <div className="mt-12 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-caption font-semibold text-muted">
              {tx("work/WorkImpactSection#beyond-the-interface", "Beyond the interface")}
            </p>

            <p className="mt-4 max-w-3xl text-2xl font-medium sm:text-3xl lg:text-4xl">
              {tx("work/WorkImpactSection#every-pixel-has-a-purpose", "Every pixel has a purpose.")}
              <span className="text-muted">
                {" "}
                {tx("work/WorkImpactSection#every-system-has-a-reason", "Every system has a reason.")}
              </span>
            </p>
          </div>

          {/* CTA */}

          <a
            href="/contact"
            className="group flex w-fit items-center gap-4 border-b border-line pb-2 text-xs font-medium transition-colors duration-300 hover:border-muted hover:text-brand"
          >
            {tx("work/WorkImpactSection#work-with-imx", "Work with IMX")}

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-bg transition-all duration-300 group-hover:bg-ink">
              <ArrowUpRight
                size={13}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </div>

        {/* =====================================================
            TECHNICAL FOOTER
        ====================================================== */}

        <div className="mt-10 flex items-center justify-between border-t border-line pt-4">
          <span className="text-caption text-muted">
            {tx("work/WorkImpactSection#imx-performance-system", "IMX / Performance System")}
          </span>

          <span className="text-caption text-muted">
            {tx("work/WorkImpactSection#data-design-impact", "Data · Design · Impact")}
          </span>
        </div>
      </div>
    </section>
  );
}