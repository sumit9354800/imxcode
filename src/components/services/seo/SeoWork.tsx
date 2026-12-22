import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { seoWorkProjects } from "@/data/services/seo";
import { tx } from "@/lib/content/store";

export default function SeoWork() {
  const projects = seoWorkProjects.slice(0, 3);

  return (
    <section className="bg-surface px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/seo/SeoWork#selected-work", "Selected work")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/seo/SeoWork#work-built-for", "Work built for")}
              <span className="block text-muted">
                {tx("services/seo/SeoWork#real-results", "real results.")}
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-brand"
          >
            {tx("services/seo/SeoWork#view-all-work", "View all work")}
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Projects / Coming Soon */}
        {projects.length > 0 ? (
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                href={`/work#${project.id}`}
                className="group overflow-hidden rounded-card border border-line bg-bg transition-colors hover:border-muted"
              >
                {/* Project visual */}
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-5xl font-semibold text-line">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-scrim/10 transition-colors group-hover:bg-scrim/0" />
                </div>

                {/* Project info */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-brand">
                      {project.category}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    />
                  </div>

                  <h3 className="type-headline mt-4">
                    {project.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
                    {project.description}
                  </p>

                  {project.technologies?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-line px-3 py-1 text-caption text-muted"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-12 overflow-hidden rounded-card border border-line bg-bg">
            <div className="relative flex min-h-[360px] items-center justify-center px-6 py-16 text-center sm:min-h-[420px]">
              {/* Decorative elements */}
              <div className="pointer-events-none absolute left-[10%] top-[18%] h-24 w-24 rounded-full border border-line" />

              <div className="pointer-events-none absolute bottom-[14%] right-[10%] h-32 w-32 rounded-full border border-line" />

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />

              <div className="relative z-10 max-w-xl">
                <span className="inline-flex border border-line bg-surface px-4 py-2 text-caption font-semibold text-muted rounded-full">
                  {tx("services/seo/SeoWork#coming-soon", "Coming Soon")}
                </span>

                <h3 className="type-headline mt-6 text-ink">
                  {tx("services/seo/SeoWork#our-seo-work", "Our SEO work")}
                  <span className="block text-muted">
                    {tx("services/seo/SeoWork#is-on-the-way", "is on the way.")}
                  </span>
                </h3>

                <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                  {tx("services/seo/SeoWork#we-re-currently-preparing-a-selection-of", "We’re currently preparing a selection of SEO and search growth projects. Check back soon to explore the work.")}
                </p>

                <Link
                  href="/work"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-medium text-on-brand transition hover:bg-brand"
                >
                  {tx("services/seo/SeoWork#explore-our-work", "Explore our work")}

                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Bottom statement */}
        <div className="mt-12 border-t border-line pt-6">
          <p className="max-w-2xl text-sm leading-6 text-muted">
            {tx("services/seo/SeoWork#every-digital-experience-we-build-is-des", "Every digital experience we build is designed with visibility, performance and the people using it in mind.")}
          </p>
        </div>
      </div>
    </section>
  );
}