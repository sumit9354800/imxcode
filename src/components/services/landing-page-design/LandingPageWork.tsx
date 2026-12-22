import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { landingPageWorkProjects } from "@/data/services/landing-page-design";
import { tx } from "@/lib/content/store";

export default function LandingPageWork() {
  const projects = landingPageWorkProjects.slice(0, 3);

  return (
    <section className="bg-bg px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/landing-page-design/LandingPageWork#selected-work", "Selected work")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/landing-page-design/LandingPageWork#experiences-built-to", "Experiences built to")}
              <span className="block text-muted">
                {tx("services/landing-page-design/LandingPageWork#make-an-impression", "make an impression.")}
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-2 border-b border-line pb-2 text-sm font-medium transition hover:border-muted hover:text-brand"
          >
            {tx("services/landing-page-design/LandingPageWork#view-all-work", "View all work")}
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Projects / Coming Soon */}
        {projects.length > 0 ? (
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-card border border-line bg-surface"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-bg">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-end p-6">
                      <span className="text-7xl font-semibold text-line">
                        0{index + 1}
                      </span>
                    </div>
                  )}

                  <div className="absolute left-5 top-5 rounded-full border border-line bg-surface px-3 py-1.5 text-caption text-ink backdrop-blur">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-xs text-muted">
                        {project.year}
                      </p>

                      <h3 className="type-headline mt-2">
                        {project.title}
                      </h3>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition group-hover:border-muted group-hover:bg-ink group-hover:text-bg">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-line px-3 py-1.5 text-caption text-muted"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-14 overflow-hidden rounded-card border border-line bg-surface">
            <div className="relative flex min-h-[360px] items-center justify-center px-6 py-16 text-center sm:min-h-[420px]">
              {/* Decorative elements */}
              <div className="pointer-events-none absolute left-[12%] top-[18%] h-24 w-24 rounded-full border border-line" />

              <div className="pointer-events-none absolute bottom-[15%] right-[12%] h-32 w-32 rounded-full border border-line" />

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />

              <div className="relative z-10 max-w-xl">
                <span className="inline-flex rounded-full border border-line bg-bg px-4 py-2 text-caption font-semibold text-muted">
                  {tx("services/landing-page-design/LandingPageWork#coming-soon", "Coming Soon")}
                </span>

                <h3 className="type-headline mt-6 text-ink">
                  {tx("services/landing-page-design/LandingPageWork#our-landing-page-work", "Our landing page work")}
                  <span className="block text-muted">
                    {tx("services/landing-page-design/LandingPageWork#is-on-the-way", "is on the way.")}
                  </span>
                </h3>

                <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                  {tx("services/landing-page-design/LandingPageWork#we-re-currently-preparing-a-selection-of", "We’re currently preparing a selection of landing page projects. Check back soon to explore the work.")}
                </p>

                <Link
                  href="/work"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-medium text-on-brand transition hover:bg-brand"
                >
                  {tx("services/landing-page-design/LandingPageWork#explore-our-work", "Explore our work")}

                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Bottom line */}
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-muted">
            {tx("services/landing-page-design/LandingPageWork#every-project-starts-with-a-different-ob", "Every project starts with a different objective. The common thread is making the experience easier to understand and act on.")}
          </p>

          <span className="text-xs text-muted">
            {projects.length > 0 ? "Selected projects" : "Work in progress"}
          </span>
        </div>
      </div>
    </section>
  );
}