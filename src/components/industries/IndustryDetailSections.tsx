"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";

import { industryDetails } from "@/data/industry-details";
import { tx } from "@/lib/content/store";

export default function IndustryDetailSections() {
  const [activeId, setActiveId] = useState(industryDetails[0].id);

  useEffect(() => {
    const handleIndustryChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ id?: string }>;

      if (
        customEvent.detail?.id &&
        industryDetails.some(
          (industry) => industry.id === customEvent.detail.id,
        )
      ) {
        setActiveId(customEvent.detail.id);
      }
    };

    window.addEventListener("imx-industry-change", handleIndustryChange);

    return () => {
      window.removeEventListener("imx-industry-change", handleIndustryChange);
    };
  }, []);

  const activeIndustry =
    industryDetails.find((industry) => industry.id === activeId) ??
    industryDetails[0];

  const activeIndex = industryDetails.findIndex(
    (industry) => industry.id === activeIndustry.id,
  );

  return (
    <section
      id="industry-details"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Olive atmosphere */}

        

        

        {/* Technical grid */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--border) 1px, transparent 1px),
              linear-gradient(to bottom, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Giant background word */}

        <div className="absolute -bottom-10 -left-3 select-none text-4xl font-semibold text-line">
          {tx("industries/IndustryDetailSections#detail", "DETAIL")}
        </div>

        <div className="absolute bottom-0 left-[7%] top-0 hidden w-px bg-line lg:block" />

        <div className="absolute bottom-0 right-[8%] top-0 hidden w-px bg-line lg:block" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28 xl:px-16">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:items-end">
          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center gap-2">
              <span className="h-9 w-px bg-line" />
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />
            </div>

            <div>
              <p className="text-caption font-semibold text-muted">
                {tx("industries/IndustryDetailSections#industry-detail", "Industry Detail")}
              </p>

              <p className="mt-4 max-w-[230px] text-xs leading-6 text-muted">
                {tx("industries/IndustryDetailSections#explore-the-specific-problems-solutions", "Explore the specific problems, solutions and opportunities within each industry.")}
              </p>
            </div>
          </div>

          <div>
            <h2 className="type-title max-w-5xl">
              {tx("industries/IndustryDetailSections#solutions-shaped-around", "Solutions shaped around")}
              <span className="block text-muted">{tx("industries/IndustryDetailSections#real-business-needs", "real business needs.")}</span>
            </h2>
          </div>
        </div>

        {/* =====================================================
            INDUSTRY TAB RAIL
        ====================================================== */}

        <div className="mt-14 border-y border-line">
          <div className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {industryDetails.map((industry, index) => {
              const active = industry.id === activeId;

              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setActiveId(industry.id)}
                  className={`group relative flex min-w-[150px] shrink-0 items-center gap-3 border-r border-line px-5 py-5 text-left transition-all duration-300 last:border-r-0 sm:min-w-[170px] sm:px-6 rounded-full ${
                    active
                      ? "bg-ink text-bg"
                      : "bg-transparent text-ink hover:bg-ink"
                  }`}
                >
                  {/* Active line */}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] transition-all duration-300 ${
                      active
                        ? "w-full bg-brand"
                        : "w-0 bg-line group-hover:w-full"
                    }`}
                  />

                  <span
                    className={`text-caption ${
                      active ? "text-bg/70" : "text-muted"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`text-caption font-semibold ${
                      active ? "text-bg" : "text-muted"
                    }`}
                  >
                    {industry.tabLabel}
                  </span>

                  <ChevronRight
                    size={13}
                    strokeWidth={1.5}
                    className={`ml-auto transition-all duration-300 ${
                      active
                        ? "translate-x-0 text-bg/70"
                        : "text-muted group-hover:translate-x-1 group-hover:text-ink"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            ACTIVE INDUSTRY INTRO
        ====================================================== */}

        <div
          key={activeIndustry.id}
          className="relative mt-8 overflow-hidden border border-line bg-surface rounded-card"
        >
          {/* Top technical strip */}

          <div className="flex items-center justify-between border-b border-line px-5 py-3 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="text-caption text-muted">
                {activeIndustry.eyebrow}
              </span>
            </div>

            <span className="text-caption text-muted">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(industryDetails.length).padStart(2, "0")}
            </span>
          </div>

          {/* Main intro */}

          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-14 xl:p-16">
            {/* Giant number */}

            

            {/* Headline */}

            <div className="relative">
              <div className="flex items-start gap-5">
                <span className="mt-2 text-caption text-muted">
                  0{activeIndex + 1}
                </span>

                <h3 className="type-headline max-w-4xl">
                  {activeIndustry.headline}
                </h3>
              </div>
            </div>

            {/* Description */}

            <div className="relative flex items-end lg:pb-1">
              <div>
                <span className="text-caption font-semibold text-muted">
                  {tx("industries/IndustryDetailSections#context", "Context")}
                </span>

                <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                  {activeIndustry.description}
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              CHALLENGES / SOLUTIONS
          ================================================== */}

          <div className="grid border-t border-line lg:grid-cols-2">
            {/* Challenges */}

            <div className="p-7 sm:p-10 lg:border-r lg:p-14">
              <div className="flex items-end justify-between border-b border-line pb-5">
                <div>
                  <span className="text-caption text-muted">
                    01
                  </span>

                  <h4 className="type-headline mt-2">
                    {activeIndustry.challengeTitle}
                  </h4>
                </div>

                <span className="hidden text-caption text-muted sm:block">
                  {tx("industries/IndustryDetailSections#friction", "Friction")}
                </span>
              </div>

              <div className="mt-7">
                {activeIndustry.challenges.map((challenge, index) => (
                  <div
                    key={challenge}
                    className="group flex gap-4 border-b border-line py-5 last:border-b-0"
                  >
                    <span className="text-caption text-muted transition-colors duration-300 group-hover:text-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="flex gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-muted transition-colors duration-300 group-hover:bg-ink" />

                      <p className="text-sm leading-6 text-muted transition-colors duration-300 group-hover:text-ink">
                        {challenge}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions */}

            <div className="border-t border-line p-7 sm:p-10 lg:border-t-0 lg:p-14">
              <div className="flex items-end justify-between border-b border-line pb-5">
                <div>
                  <span className="text-caption text-muted">
                    02
                  </span>

                  <h4 className="type-headline mt-2">
                    {activeIndustry.solutionTitle}
                  </h4>
                </div>

                <span className="hidden text-caption text-muted sm:block">
                  {tx("industries/IndustryDetailSections#response", "Response")}
                </span>
              </div>

              <div data-grid2 className="mt-7 grid gap-px border border-line bg-bg sm:grid-cols-2 rounded-card overflow-hidden">
                {activeIndustry.solutions.map((solution, index) => (
                  <div
                    key={solution}
                    className="group flex min-h-[86px] items-center justify-between bg-surface px-5 py-5 transition-colors duration-300 hover:bg-surface"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-caption text-muted group-hover:text-ink">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-sm font-medium text-ink transition-colors group-hover:text-ink">
                        {solution}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.4}
                      className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =================================================
              USE CASES
          ================================================== */}

          <div className="border-t border-line bg-bg text-ink">
            <div className="grid lg:grid-cols-[0.7fr_1.3fr]">
              {/* Intro */}

              <div className="border-b border-line p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
                <span className="text-caption font-semibold text-muted">
                  {tx("industries/IndustryDetailSections#typical-use-cases", "Typical use cases")}
                </span>

                <h4 className="type-headline mt-5 max-w-sm">
                  {tx("industries/IndustryDetailSections#built-for-businesses", "Built for businesses")}
                  <span className="block text-muted">{tx("industries/IndustryDetailSections#like-yours", "like yours.")}</span>
                </h4>

                <div className="mt-10 flex items-center gap-3">
                  <span className="h-px w-8 bg-line" />

                  <span className="text-caption text-muted">
                    {activeIndustry.tabLabel}
                  </span>
                </div>
              </div>

              {/* Use case rail */}

              <div data-grid2 className="grid sm:grid-cols-2">
                {activeIndustry.useCases.map((useCase, index) => (
                  <div
                    key={useCase}
                    className="group relative flex min-h-[120px] items-end border-b border-line p-6 transition-colors duration-300 hover:bg-surface sm:min-h-[145px] sm:border-r"
                  >
                    <span className="absolute right-5 top-5 text-caption text-muted transition-colors group-hover:text-ink">
                      0{index + 1}
                    </span>

                    <div>
                      <span className="mb-3 block h-px w-6 bg-line transition-all duration-300 group-hover:w-12 group-hover:bg-ink" />

                      <span className="text-sm font-medium text-muted transition-colors duration-300 group-hover:text-ink">
                        {useCase}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            STATEMENT
        ====================================================== */}

        <div className="mt-12 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <span className="text-caption font-semibold text-muted">
              {tx("industries/IndustryDetailSections#the-takeaway", "The takeaway")}
            </span>

            <p className="mt-5 text-2xl font-medium sm:text-3xl lg:text-4xl">
              {activeIndustry.statement}
            </p>
          </div>

          <a
            href="/contact"
            className="group flex w-fit items-center gap-4 border-b border-line pb-2 text-xs font-medium transition-colors duration-300 hover:border-muted hover:text-brand"
          >
            {tx("industries/IndustryDetailSections#discuss-your-project", "Discuss your project")}
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-bg transition-all duration-300 group-hover:bg-ink">
              <ArrowUpRight
                size={13}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </div>

        {/* Footer metadata */}

        <div className="mt-9 flex items-center justify-between border-t border-line pt-4">
          <span className="text-caption text-muted">
            {tx("industries/IndustryDetailSections#imx-industry-detail-system", "IMX / Industry Detail System")}
          </span>

          <span className="text-caption text-muted">
            {tx("industries/IndustryDetailSections#context-strategy-execution", "Context · Strategy · Execution")}
          </span>
        </div>
      </div>
    </section>
  );
}
