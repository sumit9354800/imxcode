import { ArrowRight, Check } from "lucide-react";
import { websiteProcess } from "@/data/services/website-development";
import { tx } from "@/lib/content/store";

export default function WebsiteDevelopmentProcess() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* Olive atmosphere */}
      

      

      {/* Technical vertical lines */}
      <div className="pointer-events-none absolute inset-y-0 left-[8%] hidden w-px bg-line lg:block" />
      <div className="pointer-events-none absolute inset-y-0 right-[8%] hidden w-px bg-line lg:block" />

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative mx-auto max-w-[1600px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* =================================================
            HEADER
        ================================================== */}

        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-[0.35fr_1fr] lg:items-end lg:gap-16">
          {/* Eyebrow / Meta */}

          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-surface" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-muted" />
              </span>

              <span className="text-caption font-semibold text-muted">
                {tx("services/website-development/WebsiteDevelopmentProcess#how-we-build", "How We Build")}
              </span>
            </div>

            <div className="mt-5 hidden items-center gap-3 lg:flex">
              <span className="text-caption text-muted">
                {tx("services/website-development/WebsiteDevelopmentProcess#website-process", "Website / Process")}
              </span>

              <span className="h-px w-8 bg-line" />

              <span className="text-caption text-muted">
                01 — {String(websiteProcess.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Heading */}

          <div>
            <h2 className="type-title max-w-[950px]">
              {tx("services/website-development/WebsiteDevelopmentProcess#from-first-idea-to-a-website", "From first idea to a website")}
              <span className="block text-muted">{tx("services/website-development/WebsiteDevelopmentProcess#ready-to-launch", "ready to launch.")}</span>
            </h2>

            <p className="mt-5 max-w-[680px] text-sm leading-6 text-muted sm:text-base sm:leading-7">
              {tx("services/website-development/WebsiteDevelopmentProcess#a-focused-process-keeps-decisions-clear", "A focused process keeps decisions clear, development efficient and the final experience aligned with your goals.")}
            </p>
          </div>
        </div>

        {/* =================================================
            PROCESS SYSTEM
        ================================================== */}

        {/* =================================================
    PROCESS SYSTEM
================================================== */}

        <div className="mt-10 lg:mt-12">
          {/* Top system label */}

          <div className="mb-4 flex items-center justify-between">
            <span className="text-caption font-semibold text-muted">
              {tx("services/website-development/WebsiteDevelopmentProcess#project-workflow", "Project Workflow")}
            </span>

            <span className="text-caption text-muted">
              {String(websiteProcess.length).padStart(2, "0")}{tx("services/website-development/WebsiteDevelopmentProcess#phases", " PHASES")}
            </span>
          </div>

          {/* Process rail */}

          <div className="relative">
            {/* Desktop connecting line */}

            <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[25px] hidden h-px bg-line lg:block" />

            <div data-swipe="cards" className="grid gap-px overflow-hidden border border-line bg-surface sm:grid-cols-2 lg:grid-cols-4 rounded-card">
              {websiteProcess.map((step, index) => (
                <div
                  key={step.number}
                  className="group relative min-w-0 bg-bg px-5 py-5 transition-colors duration-300 sm:px-6 sm:py-6 lg:px-6 lg:py-6"
                >
                  {/* Olive side indicator */}

                  <div
                    className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-line transition-transform duration-500 group-hover:scale-y-100"
                  />

                  {/* =================================================
              STEP HEADER
          ================================================== */}

                  <div className="relative z-10 flex items-center justify-between">
                    {/* Number node */}

                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface transition-colors duration-300 group-hover:border-muted">
                      <span className="text-caption font-semibold transition-colors duration-300 group-hover:text-ink">
                        {step.number}
                      </span>
                    </div>

                    {/* Arrow */}

                    <div className="flex h-7 w-7 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-muted group-hover:text-ink">
                      <ArrowRight
                        size={13}
                        strokeWidth={1.5}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>

                  {/* =================================================
              CONTENT
          ================================================== */}

                  <div className="mt-5">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-px w-6 bg-line transition-all duration-500 group-hover:w-10" />

                      <span className="text-caption font-semibold text-muted">
                        {tx("services/website-development/WebsiteDevelopmentProcess#phase", "Phase ")}{String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="type-headline">
                      {step.title}
                    </h3>

                    <p className="mt-2 max-w-[300px] text-xs leading-5.5 text-muted">
                      {step.description}
                    </p>
                  </div>

                  {/* =================================================
              BOTTOM SIGNAL
          ================================================== */}

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-3">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                      <span className="text-caption text-muted">
                        {tx("services/website-development/WebsiteDevelopmentProcess#process", "Process")}
                      </span>
                    </div>

                    <span className="text-caption text-muted">
                      {String(index + 1).padStart(2, "0")}/
                      {String(websiteProcess.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom hover accent */}

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-line transition-all duration-500 group-hover:w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================
            BOTTOM STATEMENT
        ================================================== */}

        <div className="mt-7 grid gap-5 border-t border-line pt-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <p className="text-caption font-medium text-muted">
              {tx("services/website-development/WebsiteDevelopmentProcess#clear-process-thoughtful-execution-confi", "Clear process · Thoughtful execution · Confident launch")}
            </p>
          </div>

          <div className="flex items-center gap-3 text-caption text-muted">
            <Check size={13} strokeWidth={1.5} className="text-ink" />
            {tx("services/website-development/WebsiteDevelopmentProcess#structured-for-clarity", "Structured for clarity")}
          </div>
        </div>
      </div>
    </section>
  );
}
