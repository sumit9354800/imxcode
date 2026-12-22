"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { websiteTypes } from "@/data/services/website-development";
import { tx } from "@/lib/content/store";

export default function WebsiteDevelopmentTypes() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = websiteTypes[activeIndex];

  return (
    <section
      id="website-types"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* Olive atmosphere */}

      

      

      {/* Technical vertical guides */}

      <div className="pointer-events-none absolute inset-y-0 left-[8%] w-px bg-line" />

      <div className="pointer-events-none absolute inset-y-0 right-[8%] w-px bg-line" />

      {/* =====================================================
          MAIN
      ====================================================== */}

      <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* =================================================
            HEADER
        ================================================== */}

        <div className="grid gap-6 lg:grid-cols-[0.28fr_0.72fr] lg:items-end">
          {/* Eyebrow */}

          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-surface" />

                <span className="relative h-1.5 w-1.5 rounded-full bg-muted" />
              </span>

              <span className="text-caption font-semibold text-muted">
                {tx("services/website-development/WebsiteDevelopmentTypes#what-we-build", "What We Build")}
              </span>
            </div>

            <div className="mt-5 hidden items-center gap-3 lg:flex">
              <span className="text-caption text-muted">
                {tx("services/website-development/WebsiteDevelopmentTypes#website-systems", "Website Systems")}
              </span>

              <span className="h-px w-8 bg-line" />

              <span className="text-caption text-muted">
                {String(websiteTypes.length).padStart(2, "0")}{tx("services/website-development/WebsiteDevelopmentTypes#types", " Types")}
              </span>
            </div>
          </div>

          {/* Heading */}

          <div>
            <h2 className="type-title max-w-[920px]">
              {tx("services/website-development/WebsiteDevelopmentTypes#a-website-built", "A website built")}
              <br />
              {tx("services/website-development/WebsiteDevelopmentTypes#around-your", "around your")}
              <br />
              <span className="text-muted">{tx("services/website-development/WebsiteDevelopmentTypes#business", "business.")}</span>
            </h2>

           <p className="mt-5 max-w-[680px] text-sm leading-6 text-muted sm:text-base sm:leading-7">
  {tx("services/website-development/WebsiteDevelopmentTypes#from-business-websites-to-custom-digital", "From business websites to custom digital experiences, we build around your audience, goals and content.")}
</p>
          </div>
        </div>

        {/* =================================================
            WEBSITE TYPE SYSTEM
        ================================================== */}

        <div className="mt-10 border-t border-line lg:mt-12">
          {websiteTypes.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={item.number}
                className={`group relative border-b border-line transition-all duration-500 ${
                  isActive ? "bg-surface" : "bg-transparent"
                }`}
              >
                {/* Active olive line */}

                <span
                  className={`absolute left-0 top-0 h-full w-[2px] bg-line transition-transform duration-500 ${
                    isActive ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                {/* =================================================
                    MAIN ROW
                ================================================== */}

                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-expanded={isActive}
                  className="flex w-full items-center gap-4 px-4 py-5 text-left sm:px-6 sm:py-6 lg:grid lg:grid-cols-[70px_minmax(280px,0.65fr)_1fr_auto] lg:items-center lg:gap-8 lg:px-7"
                >
                  {/* Number */}

                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`text-caption font-semibold transition-colors duration-300 ${
                        isActive ? "text-brand" : "text-muted"
                      }`}
                    >
                      {item.number}
                    </span>

                    <span
                      className={`hidden h-px transition-all duration-500 sm:block lg:hidden ${
                        isActive
                          ? "w-7 bg-brand"
                          : "w-0 bg-transparent"
                      }`}
                    />
                  </div>

                  {/* Title */}

                  <div className="min-w-0">
                    <h3
                      className={`type-headline transition-colors duration-300 ${
                        isActive
                          ? "text-ink"
                          : "text-ink group-hover:text-ink"
                      }`}
                    >
                      {item.title}
                    </h3>

                    {/* Mobile description */}

                    <p
                      className={`mt-1.5 overflow-hidden text-caption leading-5 text-muted transition-all duration-500 lg:hidden ${
                        isActive
                          ? "max-h-12 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Desktop description */}

                  <p
                    className={`hidden max-w-[500px] text-caption leading-5 transition-colors duration-300 lg:block ${
                      isActive ? "text-muted" : "text-muted"
                    }`}
                  >
                    {item.description}
                  </p>

                  {/* Arrow */}

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 rounded-field ${
                      isActive
                        ? "border-on-brand/30 bg-brand text-on-brand"
                        : "border-line text-muted group-hover:border-muted group-hover:text-ink"
                    }`}
                  >
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                      className={`transition-transform duration-300 ${
                        isActive
                          ? "-translate-y-0.5 translate-x-0.5"
                          : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      }`}
                    />
                  </span>
                </button>

                {/* =================================================
                    ACTIVE DETAIL
                ================================================== */}

                <div
                  className={`grid overflow-hidden transition-all duration-500 lg:grid-cols-[70px_minmax(280px,0.65fr)_1fr_auto] lg:gap-8 ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 lg:col-span-4">
                    <div className="px-4 pb-6 sm:px-6 lg:px-7 lg:pb-7">
                      <div className="border-t border-line pt-5 lg:ml-[70px]">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                          {/* Service attributes */}

                          <div className="flex flex-wrap gap-x-5 gap-y-2">
                            {[
                              "Responsive",
                              "SEO-ready",
                              "Scalable",
                            ].map((feature) => (
                              <span
                                key={feature}
                                className="flex items-center gap-2 text-caption font-medium text-muted"
                              >
                                <span className="h-1 w-1 rounded-full bg-muted" />
                                {feature}
                              </span>
                            ))}
                          </div>

                          {/* CTA */}

                          <Link
                            href="/contact"
                            onClick={(event) => event.stopPropagation()}
                            className="group inline-flex w-fit items-center gap-2 border-b border-line pb-1 text-caption font-semibold text-ink transition-colors duration-300 hover:border-muted hover:text-brand"
                          >
                            {tx("services/website-development/WebsiteDevelopmentTypes#discuss-this-type", "Discuss this type")}

                            <ArrowUpRight
                              size={13}
                              strokeWidth={1.6}
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* =================================================
            ACTIVE TYPE FOOTER
        ================================================== */}

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Check
              size={14}
              strokeWidth={2}
              className="text-ink"
            />

            <span className="text-caption text-muted">
              {activeService.title}{tx("services/website-development/WebsiteDevelopmentTypes#selected", " selected")}
            </span>
          </div>

          {/* Progress */}

          <div className="flex items-center gap-2">
            {websiteTypes.map((item, index) => (
              <button
                key={item.number}
                type="button"
                aria-label={`Show ${item.title}`}
                onClick={() => setActiveIndex(index)}
                className="group flex h-11 min-w-6 cursor-pointer items-center"
              >
                <span
                  className={`h-[2px] transition-all duration-300 ${
                    index === activeIndex
                      ? "w-8 bg-brand"
                      : "w-3 bg-line group-hover:bg-muted"
                  }`}
                />
              </button>
            ))}

            <span className="ml-2 text-caption font-semibold text-muted">
              {String(activeIndex + 1).padStart(2, "0")} /
              {String(websiteTypes.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}