import { ArrowUpRight } from "lucide-react";
import { teamCollaborationItems } from "@/data/team-collaboration";
import { tx } from "@/lib/content/store";

export default function HowWeWorkTogether() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* Ambient olive atmosphere */}
      

      

      {/* Technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          {/* Section marker */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <p className="text-caption font-semibold text-muted">
                {tx("team/HowWeWorkTogether#how-we-work-together", "How We Work Together")}
              </p>
            </div>

            <div className="mt-7 flex items-end gap-3">
              <span className="text-4xl font-semibold text-line">
                {String(teamCollaborationItems.length).padStart(2, "0")}
              </span>

              <span className="mb-1 text-caption font-semibold text-muted">
                {tx("team/HowWeWorkTogether#collaboration-principles", "Collaboration principles")}
              </span>
            </div>
          </div>

          {/* Main heading */}
          <div>
            <h2 className="type-title max-w-5xl">
              {tx("team/HowWeWorkTogether#different-minds", "Different minds.")}
              <span className="block text-muted">
                {tx("team/HowWeWorkTogether#one-direction", "One direction.")}
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
              {tx("team/HowWeWorkTogether#great-digital-work-happens-when-technolo", "Great digital work happens when technology, design and creative thinking move together — not separately.")}
            </p>
          </div>
        </div>

        {/* Collaboration Flow */}
        <div className="relative mt-12">
          {/* Desktop connection line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[34px] hidden h-px bg-line lg:block"
          />

          <div data-swipe className="grid gap-0 lg:grid-cols-4">
            {teamCollaborationItems.map((item, index) => (
              <div
                key={item.number}
                className="group relative border-b border-line py-7 lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                {/* Connector */}
                <div className="relative z-10 flex items-center justify-between lg:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border border-line bg-surface transition-all duration-500 group-hover:border-muted group-hover:shadow-soft">
                      <span className="text-caption font-semibold text-muted">
                        {item.number}
                      </span>
                    </div>

                    <div className="h-px w-8 bg-line lg:hidden" />
                  </div>

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink lg:absolute lg:right-7 lg:top-7 lg:opacity-0 lg:group-hover:opacity-100"
                  />
                </div>

                {/* Content */}
                <div className="mt-6 lg:mt-8">
                  <p className="text-caption font-semibold text-muted">
                    {item.focus}
                  </p>

                  <h3 className="type-headline mt-3 max-w-[240px]">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-[270px] text-xs leading-6 text-muted sm:text-sm">
                    {item.description}
                  </p>
                </div>

                {/* Progress indicator */}
                <div className="mt-7 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-muted" />

                  <span className="h-px w-8 bg-line transition-all duration-500 group-hover:w-14 group-hover:bg-ink" />

                  <span className="text-caption font-semibold text-muted">
                    {tx("team/HowWeWorkTogether#imx-method", "IMX Method")}
                  </span>
                </div>

                {/* Mobile connector */}
                {index < teamCollaborationItems.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-[33px] h-7 w-px bg-line lg:hidden"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-10 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-muted" />

            <p className="max-w-2xl text-xs leading-6 text-muted sm:text-sm">
              {tx("team/HowWeWorkTogether#the-strongest-ideas-emerge-when-the-righ", "The strongest ideas emerge when the right people challenge, shape and build them together.")}
            </p>
          </div>

          <div className="flex items-center gap-3 text-caption font-semibold text-muted">
            <span className="h-px w-6 bg-line" />
            {tx("team/HowWeWorkTogether#imx-digital-studio", "IMX Digital Studio")}
          </div>
        </div>
      </div>
    </section>
  );
}