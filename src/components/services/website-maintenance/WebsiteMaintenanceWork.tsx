import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { websiteMaintenanceWorkProjects } from "@/data/services/website-maintenance";
import { tx } from "@/lib/content/store";

export default function WebsiteMaintenanceWork() {
  const projects = websiteMaintenanceWorkProjects.slice(0, 3);

  return (
    <section className="bg-surface px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/website-maintenance/WebsiteMaintenanceWork#selected-work", "Selected work")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/website-maintenance/WebsiteMaintenanceWork#digital-experiences", "Digital experiences")}
              <span className="block text-muted">
                {tx("services/website-maintenance/WebsiteMaintenanceWork#built-to-last", "built to last.")}
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-brand"
          >
            {tx("services/website-maintenance/WebsiteMaintenanceWork#view-all-work", "View all work")}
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

                {/* Project details */}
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
          <div className="mt-12 rounded-card border border-line bg-bg px-6 py-16 sm:px-10 sm:py-20">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-medium text-muted">
                  {tx("services/website-maintenance/WebsiteMaintenanceWork#coming-soon", "Coming soon")}
                </span>

                <h3 className="type-headline mt-4">
                  {tx("services/website-maintenance/WebsiteMaintenanceWork#our-website-maintenance-work-is-on-the-w", "Our website maintenance work is on the way.")}
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
                  {tx("services/website-maintenance/WebsiteMaintenanceWork#we-re-preparing-selected-maintenance-and", "We're preparing selected maintenance and ongoing support projects to showcase how we keep digital experiences healthy, reliable and evolving.")}
                </p>
              </div>

              <span className="shrink-0 text-xs font-medium text-muted">
                {tx("services/website-maintenance/WebsiteMaintenanceWork#work-in-progress", "Work in progress")}
              </span>
            </div>
          </div>
        )}

        {/* Bottom */}
        <div className="mt-12 border-t border-line pt-6">
          <p className="max-w-2xl text-sm leading-6 text-muted">
            {tx("services/website-maintenance/WebsiteMaintenanceWork#we-build-and-support-digital-experiences", "We build and support digital experiences with the long-term health of the website in mind.")}
          </p>
        </div>
      </div>
    </section>
  );
}