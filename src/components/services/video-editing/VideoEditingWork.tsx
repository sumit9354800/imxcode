import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "@/components/images/SmartImage";
import { getProjects } from "@/lib/db/queries";
import { tx } from "@/lib/content/store";

export default async function VideoEditingWork() {
  const projects = (await getProjects()).filter((project) => project.service === "Video & Motion").slice(0, 3);

  return (
    <section className="bg-surface px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/video-editing/VideoEditingWork#selected-work", "Selected work")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/video-editing/VideoEditingWork#visual-stories-made", "Visual stories made")}
              <span className="block text-muted">
                {tx("services/video-editing/VideoEditingWork#to-be-remembered", "to be remembered.")}
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-brand"
          >
            {tx("services/video-editing/VideoEditingWork#view-all-work", "View all work")}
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
                href={`/work/${project.id}`}
                className="group overflow-hidden rounded-card border border-line bg-bg transition-colors hover:border-muted"
              >
                {/* Visual */}
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  {project.image ? (
                    <SmartImage src={project.image} alt={project.title} fill zoom reveal={false} rounded={false} sizes="(max-width: 1023px) 100vw, 33vw" />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-5xl font-semibold text-line">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-scrim/10 transition-colors group-hover:bg-scrim/0" />
                </div>

                {/* Details */}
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
                  {tx("services/video-editing/VideoEditingWork#coming-soon", "Coming Soon")}
                </span>

                <h3 className="type-headline mt-6 text-ink">
                  {tx("services/video-editing/VideoEditingWork#our-video-editing-work", "Our video editing work")}
                  <span className="block text-muted">
                    {tx("services/video-editing/VideoEditingWork#is-on-the-way", "is on the way.")}
                  </span>
                </h3>

                <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                  {tx("services/video-editing/VideoEditingWork#we-re-currently-preparing-a-selection-of", "We’re currently preparing a selection of video editing and visual storytelling projects. Check back soon to explore the work.")}
                </p>

                <Link
                  href="/work"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-medium text-on-brand transition hover:bg-brand"
                >
                  {tx("services/video-editing/VideoEditingWork#explore-our-work", "Explore our work")}

                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Bottom */}
        <div className="mt-12 border-t border-line pt-6">
          <p className="max-w-2xl text-sm leading-6 text-muted">
            {tx("services/video-editing/VideoEditingWork#from-concept-to-final-export-every-frame", "From concept to final export, every frame should support the story and strengthen the message.")}
          </p>
        </div>
      </div>
    </section>
  );
}