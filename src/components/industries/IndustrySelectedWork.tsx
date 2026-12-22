import SmartImage from "@/components/images/SmartImage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getProjects } from "@/lib/db/queries";
import { industrySelectedWork } from "@/data/industry-selected-work";
import { tx } from "@/lib/content/store";

export default async function IndustrySelectedWork() {
  const projects = await getProjects();
  const selectedProjects = industrySelectedWork
    .map((selected) => {
      const project = projects.find(
        (item) => item.title === selected.title,
      );

      if (!project) return null;

      return {
        ...project,
        industry: selected.industry,
      };
    })
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        

        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border) 1px, transparent 1px),
              linear-gradient(90deg, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {/* Header */}
        <div className="flex flex-col gap-7 border-b border-line pb-9 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted sm:text-xs">
                {tx("industries/IndustrySelectedWork#selected-work", "Selected Work")}
              </span>
            </div>

            <h2 className="type-title mt-5 max-w-4xl">
              {tx("industries/IndustrySelectedWork#real-projects", "Real projects.")}
              <span className="block text-muted">
                {tx("industries/IndustrySelectedWork#real-digital-experiences", "Real digital experiences.")}
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-6 text-muted sm:text-sm">
              {tx("industries/IndustrySelectedWork#a-focused-selection-of-digital-experienc", "A focused selection of digital experiences built across different industries, audiences and business needs.")}
            </p>
          </div>

          {/* View all */}
          <Link
            href="/work"
            className="group inline-flex w-fit shrink-0 items-center gap-3 border-b border-line pb-2 text-xs font-medium transition-colors hover:border-muted hover:text-brand"
          >
            {tx("industries/IndustrySelectedWork#view-all-work", "View all work")}

            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </div>

        {/* Projects */}
        <div data-swipe className="mt-10 grid grid-cols-1 gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-10">
          {selectedProjects.map((project, index) => {
            if (!project) return null;

            return (
              <Link
                key={project.title}
                href={`/work/${project.id}`}
                className="group block min-w-0"
              >
                {/* Image Card */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface ring-1 ring-line">
                  <SmartImage src={project.image} alt={project.title} fill zoom reveal={false} rounded={false} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />

                  {/* Dark hover overlay */}
                  <div className="absolute inset-0 bg-scrim/0 transition-all duration-500 group-hover:bg-scrim/20" />

                  {/* Top Industry */}
                  <div className="absolute left-3 top-3">
                    <span className="rounded-field border border-line bg-surface px-2.5 py-1.5 text-caption font-semibold text-ink opacity-100 backdrop-blur-md transition-opacity duration-300 group-hover:bg-brand group-hover:text-on-brand">
                      {project.industry}
                    </span>
                  </div>

                  {/* Number */}
                  <span className="absolute right-3 top-3 text-caption font-semibold text-ink opacity-0 drop-shadow transition-opacity duration-300 group-hover:opacity-100">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Bottom Hover Details */}
                  <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-surface via-surface to-transparent px-4 pb-4 pt-20 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-caption font-semibold text-brand">
                          {project.category}
                        </span>

                        <h3 className="type-headline mt-1 truncate text-ink">
                          {project.title}
                        </h3>

                        <p className="mt-1 text-caption text-muted">
                          {tx("industries/IndustrySelectedWork#explore-project", "Explore project")}
                        </p>
                      </div>

                      {/* Arrow */}
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight
                          className="h-4 w-4"
                          strokeWidth={1.5}
                        />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="flex items-start justify-between gap-3 px-1 pt-3">
                  <div className="min-w-0">
                    <h3 className="type-headline truncate transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-caption text-muted">
                      {project.category}
                    </p>
                  </div>

                  <span className="shrink-0 pt-0.5 text-caption font-medium text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-caption font-semibold text-muted">
              {tx("industries/IndustrySelectedWork#our-approach", "Our approach")}
            </span>

            <p className="mt-3 max-w-3xl text-xl font-medium sm:text-2xl">
              {tx("industries/IndustrySelectedWork#different-industries", "Different industries.")}
              <span className="text-muted">
                {" "}
                {tx("industries/IndustrySelectedWork#different-digital-needs", "Different digital needs.")}
              </span>
            </p>
          </div>

          <div className="text-caption text-muted">
            {String(selectedProjects.length).padStart(2, "0")}{tx("industries/IndustrySelectedWork#projects", " Projects")}
          </div>
        </div>
      </div>
    </section>
  );
}