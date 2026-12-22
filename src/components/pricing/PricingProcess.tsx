import { ArrowUpRight } from "lucide-react";
import { teamCultureItems } from "@/data/team-culture";
import { tx } from "@/lib/content/store";

export default function TeamCultureSection() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* Olive atmosphere */}
      

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* Compact Header */}
        <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <p className="text-caption font-semibold text-muted">
                {tx("pricing/PricingProcess#team-culture-philosophy", "Team Culture / Philosophy")}
              </p>
            </div>

            <div className="mt-4 flex items-end gap-3">
              <span className="text-caption font-semibold text-muted">
                {String(teamCultureItems.length).padStart(2, "0")}{tx("pricing/PricingProcess#principles", " Principles")}
              </span>

              <span className="h-px w-8 bg-line" />
            </div>
          </div>

          <div>
            <h2 className="type-title max-w-4xl">
              {tx("pricing/PricingProcess#how-we-think", "How we think.")}
              <span className="text-muted">{tx("pricing/PricingProcess#how-we-build", " How we build.")}</span>
            </h2>

            <p className="mt-5 max-w-2xl text-xs leading-6 text-muted sm:text-sm">
              {tx("pricing/PricingProcess#our-culture-shapes-how-we-communicate-co", "Our culture shapes how we communicate, collaborate and turn different perspectives into better digital work.")}
            </p>
          </div>
        </div>

        {/* Compact Culture System */}
        <div data-grid2 className="mt-8 grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
          {teamCultureItems.map((item, index) => (
            <article
              key={item.number}
              className={`group relative min-w-0 p-5 transition-colors duration-300 hover:bg-surface sm:p-6 lg:p-7 ${
                index < teamCultureItems.length - 1
                  ? "border-b border-line lg:border-b-0 lg:border-r"
                  : ""
              } ${
                index === 1
                  ? "sm:border-r sm:border-line lg:border-r"
                  : ""
              }`}
            >
              {/* Olive hover line */}
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-line transition-all duration-500 group-hover:w-full" />

              {/* Top */}
              <div className="flex items-center justify-between">
                <span className="text-caption font-semibold text-muted">
                  {item.number}
                </span>

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.5}
                  className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </div>

              {/* Title */}
              <h3 className="type-headline mt-7">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-caption leading-5 text-muted sm:text-xs">
                {item.description}
              </p>

              {/* Statement */}
              <div className="mt-5 flex items-center gap-2 border-t border-line pt-4">
                <span className="h-1 w-1 shrink-0 rounded-full bg-muted" />

                <p className="truncate text-caption font-semibold text-muted transition-colors duration-300 group-hover:text-ink">
                  {item.statement}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption leading-5 text-muted sm:text-xs">
            {tx("pricing/PricingProcess#different-perspectives-make-better-work", "Different perspectives make better work. We give people room to think, experiment and contribute.")}
          </p>

          <div className="flex shrink-0 items-center gap-3 text-caption font-semibold text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />
            {tx("pricing/PricingProcess#imx-digital-studio", "IMX Digital Studio")}
          </div>
        </div>
      </div>
    </section>
  );
}