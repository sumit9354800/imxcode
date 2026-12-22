"use client";

import SmartImage from "@/components/images/SmartImage";
import { useStickyTabs } from "@/components/work/useStickyTabs";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import {
  type WorkProject,
  type ProjectType,
} from "@/data/work";
import { inTab, workTabs, type WorkTab } from "@/data/work-services";
import { tx } from "@/lib/content/store";

const PROJECTS_PER_SLIDE = 8;

function ProjectCarousel({
  projects,
  carouselKey,
}: {
  projects: WorkProject[];
  carouselKey: string;
}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = useMemo(() => {
    const result: WorkProject[][] = [];
    for (let i = 0; i < projects.length; i += PROJECTS_PER_SLIDE) {
      result.push(projects.slice(i, i + PROJECTS_PER_SLIDE));
    }
    return result;
  }, [projects]);

  const totalSlides = slides.length;

  if (projects.length === 0) return null;

  const goPrev = () => setCurrentSlide((prev) => Math.max(0, prev - 1));
  const goNext = () =>
    setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));

  return (
    <div className="relative mt-5" data-carousel={carouselKey}>
      {totalSlides > 1 && (
        <div className="mb-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentSlide === 0}
            aria-label="Previous projects"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:border-muted hover:bg-brand hover:text-bg disabled:cursor-not-allowed disabled:opacity-20"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={currentSlide === totalSlides - 1}
            aria-label="Next projects"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:border-muted hover:bg-brand hover:text-bg disabled:cursor-not-allowed disabled:opacity-20"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      )}

      <div className="overflow-hidden max-sm:-mx-5">
        <div
          className="flex will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, slideIndex) => (
            <div
              key={`${carouselKey}-${slideIndex}`}
              className={`no-scrollbar grid w-full shrink-0 snap-x snap-mandatory auto-cols-[84%] grid-flow-col max-sm:scroll-px-5 max-sm:px-5 gap-x-3 gap-y-5 overflow-x-auto sm:grid-flow-row sm:grid-cols-2 sm:gap-x-4 sm:gap-y-8 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9`}
            >
              {slide.map((project, index) => {
                const globalIndex = slideIndex * PROJECTS_PER_SLIDE + index;

                return (
                  <article key={project.id} className="group min-w-0 snap-start">
                    <div className="relative overflow-hidden rounded-card border border-line bg-surface p-1 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-muted group-hover:shadow-soft">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-bg">
                        <SmartImage src={project.image} alt={project.title} fill zoom reveal={false} rounded={false} sizes="(max-width: 639px) 84vw, (max-width: 1024px) 46vw, 24vw" />

                        <div className="absolute inset-0 bg-scrim/5 transition-all duration-500 group-hover:bg-scrim/20" />
                        

                        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                          <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-caption text-ink backdrop-blur-md">
                            {String(globalIndex + 1).padStart(2, "0")}
                          </span>
                          <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-caption text-muted backdrop-blur-md">
                            {project.year}
                          </span>
                        </div>

                        {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title}`}
                          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-on-brand opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100 hover:scale-105"
                        >
                          <ArrowUpRight size={16} />
                        </a>
                        )}

                        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-line to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>
                    </div>

                    <div className="px-1 pt-3 sm:pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-caption font-medium text-muted">
                          {project.category}
                        </p>
                        <span className="shrink-0 text-caption text-muted">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="type-headline mt-1.5 truncate text-ink transition-colors duration-300">
                        {project.title}
                      </h3>

                      <div className="mt-3 flex items-center gap-2">
                        {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-caption font-medium text-ink transition-all duration-300 hover:bg-brand hover:text-on-brand"
                        >
                          {tx("home/ProjectsCarousel#live", "Live ")}<ArrowUpRight size={10} />
                        </a>
                        )}
                        {project.githubUrl && project.githubUrl !== "#" && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-caption font-medium text-muted transition-all duration-300 hover:border-muted hover:text-ink"
                          >
                            <Github size={10} aria-hidden="true" />
                            <span>{tx("home/ProjectsCarousel#github", "GitHub")}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <p className="text-caption text-muted">
          {totalSlides > 1
            ? "Use arrows to explore projects"
            : "Selected projects"}
        </p>
        <span className="text-caption text-muted">
          {String(currentSlide + 1).padStart(2, "0")} /{" "}
          {String(totalSlides).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

function ProjectGroup({
  title,
  eyebrow,
  description,
  projects,
  projectType,
}: {
  title: string;
  eyebrow: string;
  description: string;
  projects: WorkProject[];
  projectType: ProjectType;
}) {
  return (
    <section className="mt-12 first:mt-0" aria-label={title}>
      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-caption font-medium text-muted">
            {eyebrow}
          </p>
          <h3 className="type-headline mt-2 text-ink">
            {title}
          </h3>
          <p className="mt-2 max-w-xl text-xs leading-6 text-muted sm:text-sm">
            {description}
          </p>
        </div>
        <span className="w-fit shrink-0 rounded-full border border-line px-3 py-2 text-caption text-muted">
          {String(projects.length).padStart(2, "0")}{tx("home/ProjectsCarousel#project", " PROJECT")}
          {projects.length === 1 ? "" : "S"}
        </span>
      </div>

      {projects.length > 0 ? (
        <ProjectCarousel projects={projects} carouselKey={projectType} />
      ) : (
        <div className="mt-5 flex min-h-[190px] flex-col items-center justify-center rounded-card border border-dashed border-line bg-surface px-6 text-center">
          <span className="mb-4 h-2 w-2 rounded-full bg-muted" />
          <p className="text-caption text-muted">
            {title}
          </p>
          <h4 className="type-headline mt-2 text-ink">
            {tx("home/ProjectsCarousel#projects-coming-soon", "Projects coming soon.")}
          </h4>
          <p className="mt-2 max-w-sm text-xs leading-6 text-muted">
            {tx("home/ProjectsCarousel#we-re-preparing-selected-work-for-this-c", "We're preparing selected work for this collection.")}
          </p>
        </div>
      )}
    </section>
  );
}

export default function ProjectsCarousel({
  projects: allProjects,
}: {
  projects: WorkProject[];
}) {
  const [activeService, setActiveService] =
    useState<WorkTab>("All");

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
    <section className="relative overflow-clip bg-surface text-ink">
      {/* Ambient background */}
      
      
      

      <div className="relative mx-auto max-w-[1600px] px-5 py-10 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.45fr_1.55fr] lg:gap-14">
          <div className="flex items-start gap-3">
            <span className="mt-[6px] h-px w-8 bg-line" />
            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute h-2 w-2 animate-ping rounded-full bg-muted" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-muted" />
                </span>
                <p className="text-caption font-medium text-muted">
                  {tx("home/ProjectsCarousel#selected-work", "Selected work")}
                </p>
              </div>
              <p className="mt-3 max-w-[210px] text-caption leading-5 text-muted">
                {tx("home/ProjectsCarousel#explore-our-work-across-technology-desig", "Explore our work across technology, design, branding and visual experiences.")}
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between gap-6">
              <h2 className="type-title max-w-5xl">
                {tx("home/ProjectsCarousel#work-that", "Work that")}
                <span className="block text-muted">{tx("home/ProjectsCarousel#speaks-for-itself", "speaks for itself.")}</span>
              </h2>
              <span className="hidden shrink-0 pb-1 text-caption text-muted lg:block">
                {tx("home/ProjectsCarousel#imx-work-001", "IMX / WORK / 001")}
              </span>
            </div>
            <div className="mt-6">
              <p className="max-w-xl text-sm leading-6 text-muted sm:text-sm">
                {tx("home/ProjectsCarousel#explore-client-work-and-independent-proj", "Explore client work and independent projects across different creative and digital disciplines.")}
              </p>
            </div>
          </div>
        </div>

        {/* Service tabs */}
        <div ref={start} className="mt-8 sm:mt-10" />
        <div className="sticky top-[var(--topbar-h)] z-30 -mx-5 border-y border-line bg-surface/95 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:top-[72px] lg:-mx-12 lg:px-12 xl:-mx-16 xl:px-16">
          <div className="relative flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {serviceTabs.map((tab) => {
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
                  className={`group relative shrink-0 px-5 py-4 text-left transition-all duration-300 sm:px-7 lg:px-9 ${
                    isActive
                      ? "text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-brand transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-50"
                    }`}
                  />
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-caption font-medium ${
                        isActive ? "text-brand" : "text-muted"
                      }`}
                    >
                      {tab.shortLabel}
                    </span>
                    <span className="text-caption text-muted">
                      {String(tab.count).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1 text-caption text-muted">{tab.id === "All" ? "All work" : tab.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active service summary */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-line" />
            <p className="text-caption text-muted">
              {activeService}
            </p>
          </div>
          <span className="text-caption text-muted">
            {String(projects.length).padStart(2, "0")}{tx("home/ProjectsCarousel#total-projects", " TOTAL PROJECTS")}
          </span>
        </div>

        {/* Separate project collections */}
        {projects.length > 0 ? (
          <div className="mt-8">
            <ProjectGroup
              key={`${activeService}-client`}
              title="Client Projects"
              eyebrow="01 / CLIENT WORK"
              description="Digital experiences and websites delivered for clients and businesses."
              projects={clientProjects}
              projectType="Client Project"
            />
            <ProjectGroup
              key={`${activeService}-independent`}
              title="Independent Projects"
              eyebrow="02 / SELF-INITIATED"
              description="Experiments, concepts and self-initiated products built to explore ideas and technology."
              projects={independentProjects}
              projectType="Independent Project"
            />
          </div>
        ) : (
          <div className="mt-5 flex min-h-[300px] flex-col items-center justify-center rounded-card border border-dashed border-line bg-bg text-center">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface">
              <span className="h-2 w-2 rounded-full bg-muted" />
            </div>
            <p className="text-caption text-muted">
              {activeService}
            </p>
            <h3 className="type-headline mt-3">
              {tx("home/ProjectsCarousel#projects-coming-soon-2", "Projects coming soon.")}
            </h3>
            <p className="mt-2 max-w-sm px-5 text-sm leading-6 text-muted">
              {tx("home/ProjectsCarousel#we-re-preparing-selected", "We're preparing selected ")}{activeService === "All" ? "" : `${activeService.toLowerCase()} `}{tx("home/ProjectsCarousel#work-for-this-collection", "work for this collection.")}
            </p>
            <span className="mt-5 text-caption text-muted">
              {tx("home/ProjectsCarousel#imx-work-soon", "IMX / WORK / SOON")}
            </span>
          </div>
        )}

        {/* Footer */}
        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />
            <p className="text-caption text-muted">
              {tx("home/ProjectsCarousel#client-work-and-independent-projects", "Client work & independent projects")}
            </p>
          </div>
          <span className="text-caption text-muted">
            {String(projects.length).padStart(2, "0")}{tx("home/ProjectsCarousel#projects", " PROJECTS")}
          </span>
        </div>
      </div>
    </section>
  );
}
