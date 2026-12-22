import { workCapabilities } from "@/data/work-capabilities";
import { tx } from "@/lib/content/store";

export default function WorkCapabilitiesSection() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        

        

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-12">
          <div className="flex items-start gap-3">
            <span className="mt-2 h-px w-8 shrink-0 bg-line" />

            <p className="text-caption font-medium text-muted">
              {tx("work/WorkCapabilitiesSection#what-we-bring", "What we bring")}
            </p>
          </div>

          <div>
            <h2 className="type-title max-w-5xl">
              {tx("work/WorkCapabilitiesSection#built-across", "Built across")}
              <span className="block text-muted">
                {tx("work/WorkCapabilitiesSection#disciplines", "disciplines.")}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              {tx("work/WorkCapabilitiesSection#technology-design-creative-and-growth-wo", "Technology, design, creative and growth working together to turn ideas into digital experiences that move businesses forward.")}
            </p>
          </div>
        </div>

        {/* =====================================================
            CAPABILITIES
            2 COLUMNS
        ====================================================== */}

        <div className="mt-14 border-t border-line pt-5 sm:mt-20 lg:mt-24">
          <div data-swipe className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {workCapabilities.map((capability) => (
              <article
                key={capability.number}
                className="group relative min-w-0 overflow-hidden border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-muted hover:shadow-soft sm:p-7 lg:p-8 rounded-card"
              >
                {/* Top olive accent */}

                <div className="absolute right-0 top-0 h-px w-16 bg-line transition-all duration-500 group-hover:w-28" />

                {/* =================================================
                    TOP
                ================================================== */}

                <div className="flex items-center justify-between gap-5">
                  <span className="text-caption font-medium text-muted">
                    {capability.number}
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-sm text-muted transition-all duration-300 group-hover:border-muted group-hover:bg-ink group-hover:text-bg"
                  >
                    ↗
                  </span>
                </div>

                {/* =================================================
                    TITLE
                ================================================== */}

                <h3 className="type-headline mt-10 transition-colors duration-300">
                  {capability.title}
                </h3>

                {/* =================================================
                    DESCRIPTION
                ================================================== */}

                <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-sm">
                  {capability.description}
                </p>

                {/* =================================================
                    DIVIDER
                ================================================== */}

                <div className="mt-7 flex items-center gap-3">
                  <span className="h-px w-8 bg-line transition-all duration-300 group-hover:w-12" />

                  <span className="h-px flex-1 bg-line" />
                </div>

                {/* =================================================
                    ITEMS
                ================================================== */}

                <div className="mt-6">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {capability.items.map((item) => (
                      <li
                        key={item}
                        className="flex min-w-0 items-center gap-3 text-xs text-muted"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-muted" />

                        <span className="truncate">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* =================================================
                    BOTTOM META
                ================================================== */}

                <div className="mt-7 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-caption font-medium text-muted">
                    {tx("work/WorkCapabilitiesSection#capability", "Capability")}
                  </span>

                  <span className="text-caption font-medium text-muted">
                    {tx("work/WorkCapabilitiesSection#imx", "IMX / ")}{capability.number}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ====================================================== */}

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-muted sm:text-base">
            {tx("work/WorkCapabilitiesSection#different-capabilities-one-connected-tea", "Different capabilities. One connected team. One outcome-focused approach.")}
          </p>

          <span className="text-caption font-medium text-muted">
            {tx("work/WorkCapabilitiesSection#technology-design-creative-growth", "Technology · Design · Creative · Growth")}
          </span>
        </div>
      </div>
    </section>
  );
}