import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { serviceGroups } from "@/data/navigation";
import { tx } from "@/lib/content/store";

export default function ServicesDirectory() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {/* =====================================================
          AMBIENT BACKGROUND
      ====================================================== */}

      

      

      {/* Technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* ===================================================
            SECTION HEADER
        ==================================================== */}

        <div className="grid gap-8 border-b border-line pb-9 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-14">
          {/* Left metadata */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/ServicesDirectory#our-services", "Our Services")}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-caption font-semibold text-muted">
                {tx("services/ServicesDirectory#imx-capabilities", "IMX / Capabilities")}
              </span>

              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {String(serviceGroups.length).padStart(2, "0")}{tx("services/ServicesDirectory#categories", " Categories")}
              </span>
            </div>
          </div>

          {/* Main heading */}
          <div>
            <h2 className="type-title max-w-5xl">
              {tx("services/ServicesDirectory#everything-you-need-to", "Everything you need to")}
              <span className="block text-muted">
                {tx("services/ServicesDirectory#build-launch-and-grow", "build, launch and grow.")}
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-xs leading-6 text-muted sm:text-sm sm:leading-6">
              {tx("services/ServicesDirectory#explore-our-core-capabilities-across-tec", "Explore our core capabilities across technology, design, branding, creative production and digital growth — brought together under one studio.")}
            </p>
          </div>
        </div>

        {/* ===================================================
            SERVICE DIRECTORY
        ==================================================== */}

        <div className="mt-8">
          {serviceGroups.map((group, groupIndex) => (
            <div
              key={group.title}
              className="group/category relative border-b border-line py-7 sm:py-8 lg:py-9"
            >
              {/* Olive top signal */}
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-line transition-all duration-500 group-hover/category:w-full" />

              <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr] lg:gap-10">
                {/* =================================================
                    CATEGORY
                ================================================== */}

                <div className="flex items-start justify-between lg:block">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-caption font-semibold text-muted">
                        {String(groupIndex + 1).padStart(2, "0")}
                      </span>

                      <span className="h-px w-7 bg-line" />

                      <span className="text-caption font-medium text-muted">
                        {tx("services/ServicesDirectory#capability", "Capability")}
                      </span>
                    </div>

                    <h3 className="type-headline mt-3">
                      {group.title}
                    </h3>
                  </div>

                  {/* Service count */}
                  <div className="mt-1 text-right lg:mt-7 lg:text-left">
                    <span className="text-caption font-medium text-muted">
                      {String(group.items.length).padStart(2, "0")}{tx("services/ServicesDirectory#services", " Services")}
                    </span>
                  </div>
                </div>

                {/* =================================================
                    SERVICE LINKS
                ================================================== */}

                <div className="grid border-t border-line sm:grid-cols-2 sm:border-t-0">
                  {group.items.map((service, serviceIndex) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className={`group/service relative flex min-w-0 items-center justify-between gap-5 border-b border-line py-4 transition-all duration-300 sm:px-5 sm:py-5 ${
                        serviceIndex % 2 === 0
                          ? "sm:border-r sm:border-line"
                          : ""
                      } ${
                        serviceIndex >= group.items.length - 2
                          ? "sm:border-b-0"
                          : ""
                      }`}
                    >
                      {/* Hover background */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-0 bg-surface opacity-0 transition-opacity duration-300 group-hover/service:opacity-100"
                      />

                      {/* Left side */}
                      <div className="relative z-10 flex min-w-0 items-center gap-3.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-line text-caption font-semibold text-muted transition-all duration-300 group-hover/service:border-muted group-hover/service:bg-ink group-hover/service:text-bg rounded-field">
                          {String(serviceIndex + 1).padStart(2, "0")}
                        </span>

                        <span className="truncate text-sm font-medium text-ink transition-colors duration-300 group-hover/service:text-ink sm:text-sm">
                          {service.label}
                        </span>
                      </div>

                      {/* Arrow */}
                      <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border border-line text-muted transition-all duration-300 group-hover/service:border-muted group-hover/service:bg-ink group-hover/service:text-bg rounded-field">
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.5}
                          className="transition-transform duration-300 group-hover/service:-translate-y-0.5 group-hover/service:translate-x-0.5"
                        />
                      </span>

                      {/* Bottom progress line */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-px w-0 bg-brand transition-all duration-500 group-hover/service:w-full"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===================================================
            BOTTOM STATEMENT
        ==================================================== */}

        <div className="mt-7 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <p className="max-w-xl text-caption leading-5 text-muted sm:text-xs">
              {tx("services/ServicesDirectory#one-studio-multiple-disciplines-connecte", "One studio, multiple disciplines — connected around the same business goal.")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-caption font-semibold text-muted">
              {tx("services/ServicesDirectory#imx-digital-studio", "IMX Digital Studio")}
            </span>

            <span className="h-px w-7 bg-line" />

            <span className="text-caption font-semibold text-muted">
              {String(
                serviceGroups.reduce(
                  (total, group) => total + group.items.length,
                  0
                )
              ).padStart(2, "0")}{" "}
              {tx("services/ServicesDirectory#capabilities", "Capabilities")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}