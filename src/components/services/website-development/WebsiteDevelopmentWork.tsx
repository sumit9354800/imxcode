import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import SmartImage from "@/components/images/SmartImage";
import { inTab } from "@/data/work-services";
import { getProjects } from "@/lib/db/queries";
import { tx } from "@/lib/content/store";

export default async function WebsiteDevelopmentWork() {
  const projects = (await getProjects())
    .filter(
      (project) =>
        project.published &&
        project.projectType === "Client Project" &&
        (inTab(project.service, "Web Development") || project.service === "E-commerce"),
    )
    .slice(0, 5);

  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* =====================================================

          BACKGROUND

      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `

            linear-gradient(var(--border) 1px, transparent 1px),

            linear-gradient(90deg, var(--border) 1px, transparent 1px)

          `,

          backgroundSize: "72px 72px",
        }}
      />

      

      

      {/* =====================================================

          CONTENT

      ====================================================== */}

      <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* =================================================

            HEADER

        ================================================== */}

        <div className="flex flex-col gap-7 border-b border-line pb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-bg" />

                <span className="relative h-1.5 w-1.5 rounded-full bg-muted" />
              </span>

              <span className="text-caption font-semibold text-muted">
                {tx("services/website-development/WebsiteDevelopmentWork#selected-work", "Selected Work")}
              </span>
            </div>

            <h2 className="type-title mt-5 max-w-[900px]">
              {tx("services/website-development/WebsiteDevelopmentWork#digital-experiences", "Digital experiences")}
              <span className="block text-muted">{tx("services/website-development/WebsiteDevelopmentWork#built-to-be-used", "built to be used.")}</span>
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line px-4 py-2.5 text-caption font-medium text-muted transition-all duration-300 hover:border-muted hover:text-ink sm:self-auto"
          >
            {tx("services/website-development/WebsiteDevelopmentWork#view-all-work", "View all work")}
            <ArrowUpRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* =================================================

            PROJECT GRID / COMING SOON

        ================================================== */}

        {projects.length > 0 ? (
          <div data-swipe className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                href={`/work/${project.id}`}
                className="group block min-w-0"
              >
                {/* Image Card */}

                <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-bg ring-1 ring-line">
                  {/* Image */}

                  {project.image ? (
                    <SmartImage src={project.image} alt={project.title} fill zoom reveal={false} rounded={false} sizes="(max-width: 640px) 100vw, 25vw" />
                  ) : (
                    <div className="absolute inset-0 bg-surface" />
                  )}

                  {/* Dark overlay */}

                  <div className="absolute inset-0 bg-scrim/10 transition-opacity duration-500 group-hover:bg-scrim/20" />

                  {/* Subtle olive glow */}

                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-line via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Top Meta */}

                  <div className="absolute left-3 top-3">
                    <span className="rounded-full border border-line bg-bg px-2.5 py-1 text-caption font-medium text-ink backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute right-3 top-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg text-caption text-muted backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Hover Details */}

                  <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-4">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-caption font-medium text-brand">
                          {project.year}
                        </span>

                        <h3 className="type-headline mt-1 truncate text-ink">
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand">
                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.5}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Corner focus line */}

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-brand transition-all duration-500 group-hover:w-full" />
                </div>

                {/* Project Info */}

                <div className="px-1 pt-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="type-headline min-w-0 truncate text-ink transition-colors duration-300 group-hover:text-ink">
                      {project.title}
                    </h3>

                    <span className="shrink-0 text-caption text-muted">
                      {project.year}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-px w-5 bg-line transition-all duration-300 group-hover:w-8" />

                    <span className="truncate text-caption text-muted">
                      {project.category}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* =================================================

              COMING SOON

          ================================================== */

          <div className="mt-9 overflow-hidden rounded-card border border-line bg-bg">
            <div className="relative flex min-h-[360px] items-center justify-center px-6 py-16 text-center sm:min-h-[420px]">
              {/* Decorative elements */}

              <div className="pointer-events-none absolute left-[10%] top-[18%] h-24 w-24 rounded-full border border-line" />

              <div className="pointer-events-none absolute bottom-[14%] right-[10%] h-32 w-32 rounded-full border border-line" />

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />

              <div className="relative z-10 max-w-xl">
                <span className="inline-flex rounded-full border border-line bg-surface px-4 py-2 text-caption font-semibold text-muted">
                  {tx("services/website-development/WebsiteDevelopmentWork#coming-soon", "Coming Soon")}
                </span>

                <h3 className="type-headline mt-6 text-ink">
                  {tx("services/website-development/WebsiteDevelopmentWork#our-website-development-work", "Our website development work")}
                  <span className="block text-muted">{tx("services/website-development/WebsiteDevelopmentWork#is-on-the-way", "is on the way.")}</span>
                </h3>

                <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                  {tx("services/website-development/WebsiteDevelopmentWork#we-re-currently-preparing-a-selection-of", "We’re currently preparing a selection of websites and digital experiences. Check back soon to explore the work.")}
                </p>

                <Link
                  href="/work"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-medium text-on-brand transition hover:bg-brand"
                >
                  {tx("services/website-development/WebsiteDevelopmentWork#explore-our-work", "Explore our work")}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* =================================================

            BOTTOM SYSTEM

        ================================================== */}

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="text-caption text-muted">
              {tx("services/website-development/WebsiteDevelopmentWork#web-development-selected-projects", "Web Development / Selected Projects")}
            </span>
          </div>

          <span className="text-caption text-muted">
            {projects.length > 0
              ? `${String(projects.length).padStart(2, "0")} PROJECTS`
              : "WORK IN PROGRESS"}
          </span>
        </div>
      </div>
    </section>
  );
}
