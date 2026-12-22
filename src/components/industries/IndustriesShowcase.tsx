"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Sparkles,
  Rocket,
} from "lucide-react";

import { industriesShowcase } from "@/data/industries-showcase";
import { tx } from "@/lib/content/store";

const icons = {
  education: GraduationCap,
  ecommerce: ShoppingBag,
  startups: Rocket,
  business: BriefcaseBusiness,
  "real-estate": Building2,
  healthcare: HeartPulse,
  "professional-services": Sparkles,
};

export default function IndustriesShowcase() {
  const [activeId, setActiveId] = useState(industriesShowcase[0].id);

  const activeIndustry =
    industriesShowcase.find((industry) => industry.id === activeId) ??
    industriesShowcase[0];

  const ActiveIcon = icons[activeIndustry.id as keyof typeof icons];

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Olive atmosphere */}

        

        

        {/* Technical grid */}

        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--border) 1px, transparent 1px),
              linear-gradient(to bottom, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Giant background typography */}

        <div className="absolute -bottom-12 -left-4 select-none text-4xl font-semibold text-line">
          03
        </div>

        {/* Vertical technical line */}

        <div className="absolute bottom-0 left-[7%] top-0 hidden w-px bg-line lg:block" />

        <div className="absolute bottom-0 right-[8%] top-0 hidden w-px bg-line lg:block" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28 xl:px-16">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:items-end">
          {/* Eyebrow */}

          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center gap-2">
              <span className="h-9 w-px bg-line" />
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />
            </div>

            <div>
              <p className="text-caption font-semibold text-muted">
                {tx("industries/IndustriesShowcase#industries", "Industries")}
              </p>

              <p className="mt-4 max-w-[220px] text-xs leading-6 text-muted">
                {tx("industries/IndustriesShowcase#digital-systems-shaped-around-the-way-yo", "Digital systems shaped around the way your industry operates.")}
              </p>
            </div>
          </div>

          {/* Heading */}

          <div>
            <h2 className="type-title max-w-5xl">
              {tx("industries/IndustriesShowcase#different-industries", "Different industries.")}
              <span className="block text-muted">
                {tx("industries/IndustriesShowcase#different-digital-needs", "Different digital needs.")}
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {tx("industries/IndustriesShowcase#we-adapt-technology-design-and-creative", "We adapt technology, design and creative execution around the specific challenges of the business we are building for.")}
            </p>
          </div>
        </div>

        {/* =====================================================
            INDUSTRY SYSTEM
        ====================================================== */}

        <div className="mt-14 lg:mt-20">
          <div className="overflow-hidden border-y border-line">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
              {/* =================================================
                  INDUSTRY INDEX
              ================================================== */}

              <div className="border-b border-line lg:border-b-0 lg:border-r">
                {/* Index header */}

                <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
                  <span className="text-caption font-semibold text-muted">
                    {tx("industries/IndustriesShowcase#select-industry", "Select industry")}
                  </span>

                  <span className="text-caption text-muted">
                    {String(industriesShowcase.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Industry list */}

                <div data-scroll-row className="flex overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:block [&::-webkit-scrollbar]:hidden">
                  {industriesShowcase.map((industry, index) => {
                    const isActive = industry.id === activeId;

                    const IndustryIcon =
                      icons[industry.id as keyof typeof icons];

                    return (
                      <button
                        key={industry.id}
                        type="button"
                        onClick={() => setActiveId(industry.id)}
                        className={`group relative flex min-w-[190px] flex-1 items-center gap-4 border-r border-line px-5 py-5 text-left transition-all duration-300 last:border-r-0 sm:px-6 lg:min-w-0 lg:border-r-0 lg:border-b lg:last:border-b-0 rounded-full ${
                          isActive
                            ? "bg-ink text-bg"
                            : "hover:bg-surface"
                        }`}
                      >
                        {/* Active indicator */}

                        <span
                          className={`absolute bottom-0 left-0 top-0 w-[2px] transition-all duration-300 ${
                            isActive
                              ? "bg-brand"
                              : "bg-transparent group-hover:bg-muted"
                          }`}
                        />

                        {/* Number */}

                        <span
                          className={`text-caption ${
                            isActive ? "text-bg/70" : "text-muted"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Icon */}

                        <IndustryIcon
                          size={15}
                          strokeWidth={1.4}
                          className={
                            isActive
                              ? "text-bg/70"
                              : "text-muted transition-colors group-hover:text-ink"
                          }
                        />

                        {/* Title */}

                        <span
                          className={`whitespace-nowrap text-xs font-medium ${
                            isActive ? "text-bg" : "text-muted"
                          }`}
                        >
                          {industry.shortTitle}
                        </span>

                        {/* Arrow */}

                        <ArrowUpRight
                          size={13}
                          strokeWidth={1.4}
                          className={`ml-auto transition-all duration-300 ${
                            isActive
                              ? "text-bg/70"
                              : "text-muted group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* =================================================
                  ACTIVE INDUSTRY
              ================================================== */}

              <div className="relative min-h-[620px] overflow-hidden bg-surface text-ink sm:min-h-[650px] lg:min-h-[680px]">
                {/* Grid */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.045]"
                  style={{
                    backgroundImage: `
                      linear-gradient(var(--border) 1px, transparent 1px),
                      linear-gradient(90deg, var(--border) 1px, transparent 1px)
                    `,
                    backgroundSize: "70px 70px",
                  }}
                />

                {/* Olive glow */}

                

                {/* Giant number */}

                

                {/* Decorative cross */}

                <div
                  aria-hidden="true"
                  className="absolute right-8 top-8 hidden h-20 w-20 sm:block"
                >
                  <span className="absolute left-1/2 top-0 h-full w-px bg-line" />
                  <span className="absolute left-0 top-1/2 h-px w-full bg-line" />

                  <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted" />
                </div>

                <div className="relative flex h-full flex-col p-7 sm:p-10 lg:p-14">
                  {/* =================================================
                      ACTIVE HEADER
                  ================================================== */}

                  <div className="flex items-start justify-between gap-8">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="h-px w-8 bg-line" />

                        <span className="text-caption text-muted">
                          {activeIndustry.number}{tx("industries/IndustriesShowcase#industry", " / Industry")}
                        </span>
                      </div>

                      <h3
                        key={activeIndustry.id}
                        className="type-headline mt-6 max-w-3xl"
                      >
                        {activeIndustry.title}
                      </h3>
                    </div>

                    {/* Icon module */}

                    <div className="relative hidden shrink-0 sm:block">
                      <div className="flex h-20 w-20 items-center justify-center border border-line bg-bg rounded-card">
                        <ActiveIcon
                          key={activeIndustry.id}
                          className="h-8 w-8 text-ink"
                          strokeWidth={1.2}
                        />
                      </div>

                      <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-muted" />
                    </div>
                  </div>

                  {/* =================================================
                      DESCRIPTION
                  ================================================== */}

                  <div className="mt-12 max-w-2xl lg:mt-16">
                    <p className="text-sm leading-7 text-muted sm:text-base sm:leading-8">
                      {activeIndustry.description}
                    </p>
                  </div>

                  {/* =================================================
                      DATA ROWS
                  ================================================== */}

                  <div className="mt-auto pt-14">
                    <div className="grid border-t border-line sm:grid-cols-2">
                      {/* Challenges */}

                      <div className="border-b border-line py-7 sm:border-b-0 sm:border-r sm:pr-10">
                        <div className="flex items-center justify-between">
                          <span className="text-caption font-semibold text-muted">
                            {tx("industries/IndustriesShowcase#common-challenges", "Common challenges")}
                          </span>

                          <span className="text-caption text-muted">
                            01
                          </span>
                        </div>

                        <div className="mt-6 space-y-0">
                          {activeIndustry.challenges.map((challenge, index) => (
                            <div
                              key={challenge}
                              className="group flex items-center gap-4 border-b border-line py-3 last:border-b-0"
                            >
                              <span className="text-caption text-muted">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <span className="text-xs text-muted transition-colors duration-300 group-hover:text-ink sm:text-sm">
                                {challenge}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Solutions */}

                      <div className="py-7 sm:pl-10">
                        <div className="flex items-center justify-between">
                          <span className="text-caption font-semibold text-muted">
                            {tx("industries/IndustriesShowcase#what-we-build", "What we build")}
                          </span>

                          <span className="text-caption text-muted">
                            02
                          </span>
                        </div>

                        <div className="mt-6 space-y-0">
                          {activeIndustry.solutions.map((solution, index) => (
                            <div
                              key={solution}
                              className="group flex items-center gap-4 border-b border-line py-3 last:border-b-0"
                            >
                              <span className="text-caption text-muted">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <span className="text-xs text-muted transition-colors duration-300 group-hover:text-ink sm:text-sm">
                                {solution}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom signal */}

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-line via-line to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ====================================================== */}

        <div className="mt-10 grid gap-6 border-t border-line pt-7 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="flex items-start gap-4">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />

            <p className="max-w-3xl text-xl font-medium sm:text-2xl lg:text-3xl">
              {tx("industries/IndustriesShowcase#your-industry-shapes-the-problem", "Your industry shapes the problem.")}
              <span className="text-muted">
                {" "}
                {tx("industries/IndustriesShowcase#our-job-is-to-build-the-right-digital-so", "Our job is to build the right digital solution.")}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3 lg:pb-1">
            <span className="h-px w-8 bg-line" />

            <span className="text-caption font-semibold text-muted">
              {tx("industries/IndustriesShowcase#technology-design-creative", "Technology · Design · Creative")}
            </span>
          </div>
        </div>

        {/* =====================================================
            FOOTER META
        ====================================================== */}

        <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
          <span className="text-caption text-muted">
            {tx("industries/IndustriesShowcase#imx-industry-system", "IMX / Industry System")}
          </span>

          <span className="text-caption text-muted">
            {tx("industries/IndustriesShowcase#built-around-context", "Built around context")}
          </span>
        </div>
      </div>
    </section>
  );
}
