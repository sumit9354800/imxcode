import { workProcessSteps } from "@/data/work-process";
import { tx } from "@/lib/content/store";

export default function WorkProcessSection() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Technical grid */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Ambient olive lights */}

        

        

        {/* Vertical technical line */}

        <div className="absolute left-[12%] top-0 hidden h-full w-px bg-line lg:block" />

        <div className="absolute right-[12%] top-0 hidden h-full w-px bg-line lg:block" />
      </div>

      {/* =====================================================
          CONTAINER
      ====================================================== */}

      <div className="relative mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-12">
          {/* Eyebrow */}

          <div className="flex items-start gap-3">
            <span className="mt-2 h-px w-8 shrink-0 bg-line" />

            <p className="text-caption font-medium text-muted">
              {tx("work/WorkProcessSection#how-we-build", "How we build")}
            </p>
          </div>

          {/* Heading */}

          <div>
            <h2 className="type-title max-w-5xl">
              {tx("work/WorkProcessSection#from-idea", "From idea")}
              <span className="block text-muted">{tx("work/WorkProcessSection#to-impact", "to impact.")}</span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              {tx("work/WorkProcessSection#every-project-follows-a-connected-proces", "Every project follows a connected process that brings strategy, design, technology and execution together.")}
            </p>
          </div>
        </div>

        {/* =====================================================
            PROCESS SYSTEM
        ====================================================== */}

        <div data-swipe="cards" className="relative mt-14 border-t border-line sm:mt-20">
          {workProcessSteps.map((step, index) => (
            <div
              key={step.number}
              className="group relative grid gap-5 border-b border-line py-7 transition-colors duration-500 hover:bg-bg sm:py-8 lg:grid-cols-[72px_minmax(220px,0.8fr)_minmax(300px,1.2fr)] lg:items-center lg:gap-10 lg:py-9"
            >
              {/* =================================================
                  NUMBER
              ================================================== */}

              <div className="relative">
                <span className="text-caption text-muted">
                  {step.number}
                </span>

                {/* Process connector */}

                {index !== workProcessSteps.length - 1 && (
                  <span className="absolute left-[3px] top-7 hidden h-[calc(100%+2.25rem)] w-px bg-gradient-to-b from-line to-transparent lg:block" />
                )}
              </div>

              {/* =================================================
                  TITLE
              ================================================== */}

              <div className="relative min-w-0">
                <h3 className="type-headline transition-colors duration-300">
                  {step.title}
                </h3>

                {/* Small active line */}

                <span className="mt-3 block h-px w-0 bg-line transition-all duration-500 group-hover:w-10" />
              </div>

              {/* =================================================
                  DESCRIPTION
              ================================================== */}

              <div className="flex min-w-0 items-start gap-4">
                <span className="mt-2 h-px w-7 shrink-0 bg-line transition-colors duration-300 group-hover:bg-ink" />

                <p className="max-w-xl text-xs leading-6 text-muted sm:text-sm sm:leading-7">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ====================================================== */}

        <div className="mt-10 flex flex-col gap-5 border-t border-line pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-6 text-muted sm:text-sm">
            {tx("work/WorkProcessSection#clear-thinking-thoughtful-design-solid-t", "Clear thinking. Thoughtful design. Solid technology. Every stage works together.")}
          </p>

          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="text-caption font-medium text-muted">
              {tx("work/WorkProcessSection#strategy-design-technology", "Strategy · Design · Technology")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}