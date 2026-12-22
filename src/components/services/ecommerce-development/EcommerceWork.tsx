import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ecommerceWorkProjects } from "@/data/services/ecommerce-development";
import { tx } from "@/lib/content/store";

export default function EcommerceWork() {
  const projects = ecommerceWorkProjects.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/ecommerce-development/EcommerceWork#selected-work", "Selected Work")}
              </span>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-6 text-muted">
              {tx("services/ecommerce-development/EcommerceWork#a-selection-of-digital-experiences-showi", "A selection of digital experiences showing how we approach product, interface and technology.")}
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="type-title max-w-4xl">
              {tx("services/ecommerce-development/EcommerceWork#work-that-turns", "Work that turns")}
              <br />
              <span className="text-muted">
                {tx("services/ecommerce-development/EcommerceWork#attention-into-action", "attention into action.")}
              </span>
            </h2>

            <Link
              href="/work"
              className="group hidden shrink-0 items-center gap-2 text-caption font-semibold text-muted transition-colors hover:text-ink sm:flex"
            >
              {tx("services/ecommerce-development/EcommerceWork#view-all-work", "View all work")}
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Projects / Coming Soon */}
        {projects.length > 0 ? (
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                href="/work"
                className="group block"
              >
                <article>
                  {/* Image */}
                  <div className="relative aspect-[1.15] overflow-hidden border border-bg/20 bg-ink rounded-card">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-surface" />
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-scrim/0 transition-colors duration-500 group-hover:bg-scrim/15" />

                    {/* Number */}
                    <span className="absolute left-5 top-5 text-caption font-medium text-bg">
                      0{index + 1}
                    </span>

                    {/* Arrow */}
                    <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-bg/20 bg-bg/15 backdrop-blur-sm transition-all duration-300 group-hover:border-muted group-hover:bg-ink group-hover:text-bg rounded-field">
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>

                  {/* Meta */}
                  <div className="mt-5 flex items-start justify-between gap-5 border-t border-line pt-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-caption text-brand">
                          {project.category}
                        </span>

                        <span className="h-1 w-1 rounded-full bg-muted" />

                        <span className="text-caption text-muted">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="type-headline mt-3 transition-colors duration-300">
                        {project.title}
                      </h3>

                      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                        {project.description}
                      </p>
                    </div>

                    <span className="mt-1 text-caption text-muted">
                      {project.role}
                    </span>
                  </div>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((technology) => (
                      <span
                        key={technology}
                        className="border border-line px-2.5 py-1 text-caption text-muted rounded-full"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          /* Coming Soon */
          <div className="mt-14 overflow-hidden border border-line bg-bg rounded-card">
            <div className="relative flex min-h-[360px] items-center justify-center px-6 py-16 text-center sm:min-h-[420px]">
              {/* Decorative elements */}
              <div className="pointer-events-none absolute left-[10%] top-[18%] h-24 w-24 rounded-full border border-line" />

              <div className="pointer-events-none absolute bottom-[14%] right-[10%] h-32 w-32 rounded-full border border-line" />

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />

              <div className="relative z-10 max-w-xl">
                <span className="inline-flex border border-line bg-surface px-4 py-2 text-caption font-semibold text-muted rounded-full">
                  {tx("services/ecommerce-development/EcommerceWork#coming-soon", "Coming Soon")}
                </span>

                <h3 className="type-headline mt-6 text-ink">
                  {tx("services/ecommerce-development/EcommerceWork#our-e-commerce-work", "Our e-commerce work")}
                  <span className="block text-muted">
                    {tx("services/ecommerce-development/EcommerceWork#is-on-the-way", "is on the way.")}
                  </span>
                </h3>

                <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                  {tx("services/ecommerce-development/EcommerceWork#we-re-currently-preparing-a-selection-of", "We’re currently preparing a selection of e-commerce experiences and commerce projects. Check back soon to explore the work.")}
                </p>

                <Link
                  href="/work"
                  className="group mt-8 inline-flex items-center gap-2 bg-brand px-5 py-3 text-sm font-medium text-on-brand transition hover:bg-brand rounded-full"
                >
                  {tx("services/ecommerce-development/EcommerceWork#explore-our-work", "Explore our work")}

                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mobile all-work link */}
        <div className="mt-8 sm:hidden">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-caption font-semibold text-muted transition-colors hover:text-ink"
          >
            {tx("services/ecommerce-development/EcommerceWork#view-all-work-2", "View all work")}

            <ArrowUpRight
              size={15}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Bottom statement */}
        <div className="mt-14 border-t border-line pt-6">
          <p className="max-w-3xl text-xl font-medium leading-8 text-ink sm:text-2xl">
            {tx("services/ecommerce-development/EcommerceWork#good-commerce-design-makes-the-next-acti", "Good commerce design makes the next action feel natural — from discovering a product to completing the purchase.")}
          </p>
        </div>
      </div>
    </section>
  );
}