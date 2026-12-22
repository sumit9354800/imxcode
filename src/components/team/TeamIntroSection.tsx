import { ArrowUpRight } from "lucide-react";
import { teamIntro } from "@/data/team-intro";
import { tx } from "@/lib/content/store";

export default function TeamIntroSection() {
  return (
    <section
      id="our-team"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Olive atmosphere */}
        

        {/* Technical grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border) 1px, transparent 1px),
              linear-gradient(90deg, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-[180px_1fr] lg:gap-10">
          {/* Eyebrow */}
          <div className="flex items-start gap-3">
            <span className="mt-1.5 h-px w-7 bg-line" />

            <p className="text-caption font-semibold text-muted">
              {teamIntro.eyebrow}
            </p>
          </div>

          {/* Main heading */}
          <div>
            <div className="flex items-end justify-between gap-8">
              <h2 className="type-title max-w-5xl">
                {teamIntro.title}
              </h2>

              {/* Section number */}
              <span className="hidden shrink-0 pb-1 text-caption font-medium text-muted lg:block">
                {tx("team/TeamIntroSection#04-team", "04 / Team")}
              </span>
            </div>

            <div className="mt-5 flex max-w-2xl items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />

              <p className="text-xs leading-5 text-muted sm:text-sm sm:leading-6">
                {teamIntro.description}
              </p>
            </div>
          </div>
        </div>

        {/* Disciplines */}
        <div className="mt-10 border-t border-line">
          <div data-grid2 className="grid sm:grid-cols-2 lg:grid-cols-4">
            {teamIntro.disciplines.map((discipline, index) => (
              <div
                key={discipline.number}
                className={` group relative min-w-0 border-b border-line px-1 py-6 transition-all duration-300 hover:bg-surface sm:px-5 sm:py-7 lg:px-6 lg:py-8 ${
                    index % 2 !== 0
                      ? "sm:border-l sm:border-line"
                      : ""
                  }
                  ${
                    index % 3 !== 0
                      ? "lg:border-l lg:border-line"
                      : ""
                  }
                `}
              >
                {/* Hover accent */}
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-line transition-all duration-500 group-hover:w-full" />

                {/* Top line */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-caption font-semibold text-muted">
                      {discipline.number}
                    </span>

                    <span className="h-px w-5 bg-line transition-all duration-300 group-hover:w-8 group-hover:bg-ink" />
                  </div>

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.5}
                    className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
                  />
                </div>

                {/* Title */}
                <h3 className="type-headline mt-7">
                  {discipline.title}
                </h3>

                {/* Description */}
                <p className="mt-3 max-w-sm text-caption leading-5 text-muted sm:text-xs sm:leading-5">
                  {discipline.description}
                </p>

                {/* Bottom marker */}
                <div className="mt-6 flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-muted opacity-40 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="text-caption text-muted transition-colors duration-300 group-hover:text-ink">
                    {tx("team/TeamIntroSection#discipline", "Discipline")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compact footer */}
        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-muted">
            {tx("team/TeamIntroSection#different-skills-one-shared-direction", "Different skills. One shared direction.")}
          </p>

          <div className="flex items-center gap-4">
            <span className="text-caption text-muted">
              {String(teamIntro.disciplines.length).padStart(2, "0")}{" "}
              {tx("team/TeamIntroSection#disciplines", "disciplines")}
            </span>

            <span className="hidden h-px w-6 bg-line sm:block" />

            <span className="hidden text-caption text-muted sm:block">
              {tx("team/TeamIntroSection#imx-digital-studio", "IMX Digital Studio")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}