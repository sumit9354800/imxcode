import { ArrowUpRight } from "lucide-react";
import { teamCultureItems } from "@/data/team-culture";
import { tx } from "@/lib/content/store";

export default function TeamCultureSection() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* Ambient olive glow */}
      

      

      {/* Technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* Header */}
        <div className="border-b border-line pb-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-line" />

                <p className="text-caption font-semibold text-muted">
                  {tx("team/TeamCultureSection#team-culture-philosophy", "Team Culture / Philosophy")}
                </p>
              </div>

              <h2 className="type-title mt-6 max-w-5xl">
                {tx("team/TeamCultureSection#how-we-think", "How we think")}
                <span className="block text-muted">
                  {tx("team/TeamCultureSection#shapes-how-we-build", "shapes how we build.")}
                </span>
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="text-xs leading-6 text-muted sm:text-sm">
                {tx("team/TeamCultureSection#culture-is-not-something-separate-from-t", "Culture is not something separate from the work. It shows up in how we question, create, communicate and make decisions.")}
              </p>

              <div className="mt-5 flex items-center gap-3 text-caption font-semibold text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                {String(teamCultureItems.length).padStart(2, "0")}{tx("team/TeamCultureSection#principles", " Principles")}
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Culture List */}
        <div data-swipe="cards" className="mt-10">
          {teamCultureItems.map((item, index) => (
            <article
              key={item.number}
              className="group relative border-b border-line py-7 sm:py-8 lg:py-9"
            >
              {/* Hover accent */}
              <span className="absolute left-0 top-0 h-full w-0.5 bg-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="grid gap-6 lg:grid-cols-[90px_1fr_0.9fr_40px] lg:items-center lg:gap-10">
                {/* Number */}
                <div className="flex items-center gap-4 lg:block">
                  <span className="text-caption font-semibold text-muted">
                    {item.number}
                  </span>

                  <span className="h-px w-8 bg-line lg:mt-5 lg:block" />
                </div>

                {/* Title */}
                <div>
                  <p className="mb-2 text-caption font-semibold text-muted">
                    {tx("team/TeamCultureSection#principle", "Principle ")}{String(index + 1).padStart(2, "0")}
                  </p>

                  <h3 className="type-headline transition-colors duration-300">
                    {item.title}
                  </h3>
                </div>

                {/* Description + Statement */}
                <div>
                  <p className="max-w-xl text-xs leading-6 text-muted sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center gap-3">
                    <span className="h-px w-6 bg-line transition-all duration-300 group-hover:w-10 group-hover:bg-ink" />

                    <p className="text-caption font-semibold text-muted transition-colors duration-300 group-hover:text-ink">
                      {item.statement}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="hidden justify-end lg:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-muted group-hover:bg-ink group-hover:text-bg">
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.5}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </div>

              {/* Mobile arrow */}
              <div className="mt-5 flex lg:hidden">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-muted group-hover:text-ink">
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Closing statement */}
        <div className="mt-10 grid gap-6 border-t border-line pt-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex items-start gap-4">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />

            <p className="max-w-2xl text-sm leading-6 text-muted sm:text-base">
              {tx("team/TeamCultureSection#different-perspectives-make-better-work", "Different perspectives make better work. We give people room to think, experiment and contribute.")}
            </p>
          </div>

          <div className="flex items-center gap-3 text-caption font-semibold text-muted">
            <span className="h-px w-8 bg-line" />
            {tx("team/TeamCultureSection#imx-digital-studio", "IMX Digital Studio")}
          </div>
        </div>
      </div>
    </section>
  );
}