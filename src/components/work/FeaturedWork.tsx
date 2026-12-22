"use client";

import SmartImage from "@/components/images/SmartImage";
import ProjectQuickView from "@/components/work/ProjectQuickView";
import { useStickyTabs } from "@/components/work/useStickyTabs";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Eye, Github } from "lucide-react";
import { useMemo, useState } from "react";
import type { WorkProject } from "@/data/work";
import { inTab, workTabs, type WorkTab } from "@/data/work-services";
import { tx } from "@/lib/content/store";

type ProjectGroupProps = {
  title: string;
  eyebrow: string;
  description: string;
  projects: WorkProject[];
  number: string;
  onQuickView: (project: WorkProject) => void;
};

function ProjectCard({
  project,
  onQuickView,
}: {
  project: WorkProject;
  onQuickView: (project: WorkProject) => void;
}) {
  return (
    <article className="group flex w-[84%] min-w-0 shrink-0 snap-start flex-col md:w-auto overflow-hidden rounded-card border border-line bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-muted hover:shadow-soft">
      <Link href={`/work/${project.id}`} aria-label={project.title} className="block min-w-0">
        <div className="shot relative aspect-[16/10] w-full overflow-hidden bg-bg">
          <SmartImage src={project.image} alt={`${project.title} project preview`} fill zoom reveal={false} rounded={false} sizes="(max-width: 767px) 84vw, (max-width: 1023px) 50vw, 33vw" />
          <div className="pointer-events-none absolute inset-0 bg-scrim/2 transition-colors duration-500 group-hover:bg-scrim/6" />
          <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand text-on-brand opacity-0 transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight size={16} strokeWidth={1.8} />
          </span>
        </div>
      </Link>

      <div className="flex min-w-0 flex-1 flex-col p-4 md:p-6">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <p className="min-w-0 truncate text-caption font-semibold text-muted">
            {project.category}
          </p>
          <span className="hidden shrink-0 text-caption font-medium text-muted md:block">
            {project.year}
          </span>
        </div>

        <Link href={`/work/${project.id}`} className="block min-w-0">
          <h3 className="type-headline mt-2 line-clamp-2 md:mt-4 transition-colors duration-300">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted md:mt-3 md:line-clamp-3 md:text-sm md:leading-6">
          {project.description}
        </p>

        <div className="mt-5 hidden flex-wrap gap-1.5 md:flex">
          {project.technologies.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="max-w-full truncate rounded-full border border-line bg-bg px-2.5 py-1.5 text-caption font-medium text-muted transition-colors duration-300 group-hover:border-muted"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-5 hidden border-t border-line pt-4 md:block" />
        <div className="mt-auto flex min-w-0 items-center gap-2 pt-4 md:flex-wrap md:pt-5">
          {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 md:py-2.5 text-caption font-medium text-on-brand transition-colors duration-300 hover:bg-brand"
          >
            <span>
              {tx("work/FeaturedWork#live", "Live")}<span className="hidden md:inline">{tx("work/FeaturedWork#website", " Website")}</span>
            </span>
            <ExternalLink
              size={12}
              className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
          )}

          {project.githubUrl && project.githubUrl !== "#" && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/github hidden shrink-0 items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 py-2.5 text-caption font-medium text-ink transition-colors duration-300 hover:border-muted hover:text-brand md:inline-flex"
            >
              {tx("work/FeaturedWork#github", "GitHub")}
              <Github
                size={12}
                className="transition-transform duration-300 group-hover/github:scale-110"
              />
            </a>
          )}

          <button
            type="button"
            onClick={() => onQuickView(project)}
            aria-label={`Quick view: ${project.title}`}
            className="relative ml-auto inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-xs font-medium text-ink transition after:absolute after:-inset-1 active:scale-95 md:ml-0 md:h-11 md:w-auto md:border-0 md:px-2 md:after:hidden"
          >
            <Eye size={15} aria-hidden="true" className="md:hidden" />
            <span className="hidden md:inline">{tx("work/FeaturedWork#quick-view", "Quick view")}</span>
          </button>

          <Link
            href={`/work/${project.id}`}
            className="group/detail ml-auto hidden md:inline-flex shrink-0 items-center gap-1 text-caption font-medium text-muted transition-colors duration-300 hover:text-brand"
          >
            {tx("work/FeaturedWork#view", "View")}
            <ArrowUpRight
              size={12}
              className="transition-transform duration-300 group-hover/detail:-translate-y-0.5 group-hover/detail:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

function ProjectGroup({
  title,
  eyebrow,
  description,
  projects,
  number,
  onQuickView,
}: ProjectGroupProps) {
  if (projects.length === 0) return null;

  return (
    <section className="mb-12 last:mb-0" aria-label={title}>
      <div className="mb-6 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-caption font-semibold text-muted">
            {number} / {eyebrow}
          </p>
          <h3 className="type-headline mt-2">
            {title}
          </h3>
          <p className="mt-2 max-w-2xl text-xs leading-6 text-muted sm:text-sm">
            {description}
          </p>
        </div>
        <span className="w-fit shrink-0 rounded-full border border-line px-3 py-2 text-caption font-medium text-muted">
          {String(projects.length).padStart(2, "0")}{" "}
          {projects.length === 1 ? "Project" : "Projects"}
        </span>
      </div>

      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 animate-[fadeIn_0.45s_ease-out] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 lg:gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onQuickView={onQuickView} />
        ))}
      </div>
    </section>
  );
}

function EmptyState({ service }: { service: WorkTab }) {
  return (
    <div className="relative flex min-h-[280px] flex-col py-10 items-center justify-center overflow-hidden rounded-card border border-line bg-surface px-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <SmartImage slot="stateNoWork" alt="" reveal={false} sizes="144px" className="mb-5 w-36 rounded-card" />
      <p className="relative text-caption font-semibold text-muted">
        {service}
      </p>
      <h3 className="type-headline relative mt-3">
        {tx("work/FeaturedWork#projects-coming-soon", "Projects coming soon.")}
      </h3>
      <p className="relative mt-2 max-w-md text-xs leading-6 text-muted">
        {tx("work/FeaturedWork#we-are-preparing-selected-work-for-this", "We are preparing selected work for this service. New projects will appear here soon.")}
      </p>
    </div>
  );
}

export default function FeaturedWork({
  projects: allProjects,
}: {
  projects: WorkProject[];
}) {
  const [activeService, setActiveService] =
    useState<WorkTab>("All");
  const [quickView, setQuickView] = useState<WorkProject | null>(null);

  const { start, reveal } = useStickyTabs();

  const serviceTabs = useMemo(() => workTabs(allProjects), [allProjects]);

  const projects = useMemo(
    () =>
      allProjects
        .filter(
          (project) => project.published && inTab(project.service, activeService),
        )
        .sort((a, b) => a.order - b.order),
    [allProjects, activeService],
  );

  const clientProjects = projects.filter(
    (project) => project.projectType === "Client Project",
  );
  const independentProjects = projects.filter(
    (project) => project.projectType === "Independent Project",
  );

  return (
    <section
      id="featured-work"
      className="relative overflow-clip bg-bg text-ink"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        
        
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 py-10 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-12">
          <div className="flex items-start gap-3">
            <span className="mt-2 h-px w-8 shrink-0 bg-line" />
            <p className="text-caption font-medium text-ink">
              {tx("work/FeaturedWork#featured-work", "Featured Work")}
            </p>
          </div>
          <div>
            <h2 className="type-title max-w-5xl">
              {tx("work/FeaturedWork#selected-projects", "Selected projects.")}
              <span className="block text-muted">{tx("work/FeaturedWork#built-with-intent", "Built with intent.")}</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              {tx("work/FeaturedWork#a-selection-of-client-collaborations-and", "A selection of client collaborations and independent digital experiences built across different industries and disciplines.")}
            </p>
          </div>
        </div>

        <div ref={start} className="mt-8 sm:mt-14" />
        <div className="sticky top-[var(--topbar-h)] z-30 -mx-5 border-y border-line bg-bg/95 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:top-[72px] lg:-mx-12 lg:px-12 xl:-mx-16 xl:px-16">
          <div className="relative flex w-full overflow-x-auto scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {serviceTabs.map((tab, index) => {
              const isActive = activeService === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={(event) => {
                    setActiveService(tab.id);
                    reveal(event.currentTarget);
                  }}
                  aria-pressed={isActive}
                  className={`group relative flex min-w-fit shrink-0 items-center gap-2.5 px-4 py-4 text-left sm:py-5 transition-colors duration-300 sm:px-6 ${isActive ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-brand transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                  {index > 0 && (
                    <span
                      className={`text-caption font-medium ${isActive ? "text-brand" : "text-muted"}`}
                    >
                      {String(index).padStart(2, "0")}
                    </span>
                  )}
                  <span className="hidden text-caption font-semibold sm:block">
                    {tab.label}
                  </span>
                  <span className="text-caption font-semibold sm:hidden">
                    {tab.shortLabel}
                  </span>
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-full border px-1.5 text-caption font-medium ${isActive ? "border-line bg-surface text-brand" : "border-line text-muted"}`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-8 sm:pt-14">
          {projects.length > 0 ? (
            <div key={activeService}>
              <ProjectGroup
                number="01"
                eyebrow="Client work"
                title="Client Projects"
                description="Websites and digital solutions created in collaboration with businesses, organizations and clients."
                projects={clientProjects}
                onQuickView={setQuickView}
              />
              <ProjectGroup
                number="02"
                eyebrow="Self-initiated"
                title="Independent Projects"
                description="Concepts, experiments and self-initiated builds created to explore ideas, solve problems and develop new skills."
                projects={independentProjects}
                onQuickView={setQuickView}
              />
            </div>
          ) : (
            <EmptyState service={activeService} />
          )}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption font-medium text-muted">
            {projects.length}{" "}
            {projects.length === 1 ? "Selected Project" : "Selected Projects"}
            <span className="mx-2 text-muted">/</span>
            {clientProjects.length}{tx("work/FeaturedWork#client", " Client")}
            <span className="mx-1 text-muted">·</span>
            {independentProjects.length}{tx("work/FeaturedWork#independent", " Independent")}
          </p>
          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-line px-4 py-2.5 text-caption font-medium text-ink transition-all duration-300 hover:border-muted hover:bg-brand hover:text-on-brand"
          >
            {tx("work/FeaturedWork#view-all-work", "View all work")}
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
      <ProjectQuickView project={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}
