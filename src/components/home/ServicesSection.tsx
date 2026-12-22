"use client";

import Link from "next/link";
import { homeServiceGroups } from "@/data/home-services";
import { tx } from "@/lib/content/store";

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* =========================================================
          AMBIENT BACKGROUND
      ========================================================== */}

      

      

      {/* Technical grid */}
      

      {/* =========================================================
          CONTENT
      ========================================================== */}

      <div
        className="relative mx-auto max-w-[1500px] px-5 py-10 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16"
      >
        {/* =======================================================
            HEADER
        ======================================================== */}

        <div className="grid gap-7 lg:grid-cols-[0.45fr_1.55fr] lg:gap-12">
          {/* Left meta */}
          <div className="flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-[6px] h-px w-8 bg-line" />

              <div>
                <p className="text-caption font-medium text-muted">
                  {tx("home/ServicesSection#what-we-do", "What we do")}
                </p>

                <p className="mt-3 max-w-[210px] text-caption leading-5 text-muted">
                  {tx("home/ServicesSection#strategy-technology-and-creative-experti", "Strategy, technology and creative expertise working as one digital system.")}
                </p>
              </div>
            </div>

            {/* System indicator */}
            <div className="mt-7 hidden lg:block">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute h-2 w-2 animate-ping rounded-full bg-muted" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-muted" />
                </span>

                <span className="text-caption text-muted">
                  {tx("home/ServicesSection#system-active", "SYSTEM / ACTIVE")}
                </span>
              </div>

              <div className="mt-3 h-px w-28 bg-line">
                <div className="h-full w-[72%] bg-ink" />
              </div>
            </div>
          </div>

          {/* Main heading */}
          <div>
            <div className="flex items-end justify-between gap-6">
              <h2
                className="type-title max-w-4xl"
              >
                {tx("home/ServicesSection#digital-capabilities", "Digital capabilities")}
                <span className="block text-muted">
                  {tx("home/ServicesSection#built-to-move-brands", "built to move brands.")}
                </span>
              </h2>

              <span className="hidden shrink-0 pb-1 text-caption text-muted lg:block">
                04 / 04
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-sm leading-6 text-muted sm:text-sm sm:leading-6">
                {tx("home/ServicesSection#technology-design-and-creative-expertise", "Technology, design and creative expertise working together to turn ideas into useful, polished digital experiences.")}
              </p>

              <span className="text-caption text-muted lg:hidden">
                {tx("home/ServicesSection#imx-services-001", "IMX / SERVICES / 001")}
              </span>
            </div>
          </div>
        </div>

        {/* =======================================================
            COMPACT SERVICE GRID
        ======================================================== */}

        <div className="mt-7 sm:mt-14 lg:mt-16">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            {homeServiceGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <Link
                  key={group.number}
                  href={group.href}
                  className="group block"
                >
                  <article
                    className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-card border border-line bg-surface p-4 shadow-soft backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-muted hover:shadow-soft sm:min-h-[270px] sm:p-6 lg:p-7"
                  >
                    {/* =================================================
                        HOVER LIGHT
                    ================================================== */}

                    

                    {/* Top technical line */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent transition-colors duration-500 group-hover:via-line"
                    />

                    {/* =================================================
                        TOP ROW
                    ================================================== */}

                    <div className="relative flex items-center justify-between">
                      {/* Number */}
                      <div className="flex items-center gap-3">
                        <span
                          className="text-caption text-brand"
                        >
                          {group.number}
                        </span>

                        <span className="h-px w-7 bg-line transition-all duration-500 group-hover:w-12 group-hover:bg-muted" />
                      </div>

                      {/* Icon */}
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-soft transition-all duration-500 group-hover:-rotate-6 group-hover:border-muted group-hover:bg-ink group-hover:text-bg group-hover:shadow-soft"
                      >
                        <Icon
                          size={17}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {/* =================================================
                        CONTENT
                    ================================================== */}

                    <div className="relative mt-4 sm:mt-8">
                      <div className="flex items-start justify-between gap-5">
                        <h3
                          className="type-headline sm:max-w-[80%] text-ink transition-transform duration-500 group-hover:translate-x-1"
                        >
                          {group.title}
                        </h3>

                        {/* Arrow */}
                        <span
                          aria-hidden="true"
                          className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-xs text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-muted group-hover:bg-ink group-hover:text-bg sm:flex"
                        >
                          ↗
                        </span>
                      </div>

                      {/* Services */}
                      <div className="mt-2 flex flex-col gap-y-1 sm:mt-4 sm:flex-row sm:flex-wrap sm:gap-x-2 sm:max-w-[90%] sm:gap-y-1.5">
                        {group.services.map((service, serviceIndex) => (
                          <span
                            key={service}
                            className="text-caption text-muted transition-colors duration-300 group-hover:text-ink"
                          >
                            {service}

                            {serviceIndex < group.services.length - 1 && (
                              <span className="ml-2 hidden text-brand sm:inline">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* =================================================
                        BOTTOM
                    ================================================== */}

                    <div className="relative mt-auto pt-4 sm:pt-6">
                      <div className="hidden items-end justify-between gap-5 sm:flex">
                        <p className="max-w-[82%] text-caption leading-5 text-muted transition-colors duration-300 group-hover:text-ink sm:text-xs">
                          {group.description}
                        </p>

                        <span className="hidden shrink-0 text-caption text-muted sm:block">
                          0{index + 1}
                        </span>
                      </div>

                      {/* Progress */}
                      <div className="h-px w-full sm:mt-4 overflow-hidden bg-line">
                        <div
                          className="h-full w-[12%] bg-muted transition-all duration-700 group-hover:w-full group-hover:bg-ink"
                        />
                      </div>
                    </div>

                    {/* Corner detail */}
                    <div
                      aria-hidden="true"
                      className="absolute right-0 top-0 h-9 w-9 overflow-hidden"
                    >
                      <div
                        className="absolute -right-5 -top-5 h-10 w-10 rounded-full border border-line transition-all duration-500 group-hover:border-muted"
                      />
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>

        {/* =======================================================
            BOTTOM CTA
        ======================================================== */}

        <div
          className="mt-7 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <p className="text-caption text-muted">
              {tx("home/ServicesSection#one-studio-multiple-capabilities", "One studio. Multiple capabilities.")}
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-line px-5 py-2.5 text-caption font-medium text-ink transition-all duration-300 hover:border-muted hover:bg-brand hover:text-on-brand hover:shadow-soft"
          >
            <span>{tx("home/ServicesSection#explore-all-services", "Explore all services")}</span>

            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}