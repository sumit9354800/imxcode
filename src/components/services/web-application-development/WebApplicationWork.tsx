import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { webApplicationWorkProjects } from "@/data/services/web-application-development";
import { tx } from "@/lib/content/store";

export default function WebApplicationWork() {
  const projects = webApplicationWorkProjects.slice(0, 3);

  return (
    <section className="bg-surface text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* Header */}
        <div className="flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/web-application-development/WebApplicationWork#selected-work", "Selected Work")}
              </span>
            </div>

            <h2 className="type-title mt-6 max-w-3xl">
              {tx("services/web-application-development/WebApplicationWork#digital-products-built-for-real-world-us", "Digital products built for real-world use.")}
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex shrink-0 items-center gap-3 self-start border-b border-line pb-2 text-xs font-medium text-muted transition-colors hover:border-muted hover:text-brand lg:self-end"
          >
            {tx("services/web-application-development/WebApplicationWork#view-all-work", "View all work")}

            <ArrowUpRight
              size={16}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Projects / Coming Soon */}
        {projects.length > 0 ? (
          <div className="mt-10 grid gap-px bg-bg lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="group relative overflow-hidden bg-surface"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-bg">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-surface" />
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-scrim/70 via-transparent to-transparent opacity-70"
                  />

                  <span className="absolute left-5 top-5 text-caption font-medium text-muted">
                    0{index + 1}
                  </span>

                  <span className="absolute right-5 top-5 border border-line bg-surface px-3 py-1.5 text-caption text-muted backdrop-blur-sm rounded-full">
                    {project.year}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="text-caption font-medium text-muted">
                      {project.category}
                    </span>

                    <span className="h-px w-5 bg-line" />

                    <span className="text-caption text-muted">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="type-headline mt-5">
                    {project.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  {project.technologies?.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((technology) => (
                        <span
                          key={technology}
                          className="border border-line px-2.5 py-1 text-caption text-muted rounded-full"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-7 border-t border-line pt-5">
                    <Link
                      href="/work"
                      className="group/link inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-brand"
                    >
                      {tx("services/web-application-development/WebApplicationWork#explore-project", "Explore project")}

                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.6}
                        className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 overflow-hidden border border-line bg-bg rounded-card">
            <div className="relative flex min-h-[360px] items-center justify-center px-6 py-16 text-center sm:min-h-[420px]">
              {/* Decorative elements */}
              <div className="pointer-events-none absolute left-[10%] top-[18%] h-24 w-24 rounded-full border border-line" />

              <div className="pointer-events-none absolute bottom-[14%] right-[10%] h-32 w-32 rounded-full border border-line" />

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />

              <div className="relative z-10 max-w-xl">
                <span className="inline-flex border border-line bg-surface px-4 py-2 text-caption font-semibold text-muted rounded-full">
                  {tx("services/web-application-development/WebApplicationWork#coming-soon", "Coming Soon")}
                </span>

                <h3 className="type-headline mt-6 text-ink">
                  {tx("services/web-application-development/WebApplicationWork#our-web-application-work", "Our web application work")}
                  <span className="block text-muted">
                    {tx("services/web-application-development/WebApplicationWork#is-on-the-way", "is on the way.")}
                  </span>
                </h3>

                <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                  {tx("services/web-application-development/WebApplicationWork#we-re-currently-preparing-a-selection-of", "We’re currently preparing a selection of web applications, platforms and digital products. Check back soon to explore the work.")}
                </p>

                <Link
                  href="/work"
                  className="group mt-8 inline-flex items-center gap-2 bg-brand px-5 py-3 text-sm font-medium text-on-brand transition hover:bg-brand rounded-full"
                >
                  {tx("services/web-application-development/WebApplicationWork#explore-our-work", "Explore our work")}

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
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-5 text-muted sm:text-sm">
            {tx("services/web-application-development/WebApplicationWork#every-project-starts-with-a-different-pr", "Every project starts with a different problem. The technology, design and workflow are shaped around it.")}
          </p>

          <span className="text-caption text-muted">
            {tx("services/web-application-development/WebApplicationWork#imx-selected-work", "IMX / Selected Work")}
          </span>
        </div>
      </div>
    </section>
  );
}