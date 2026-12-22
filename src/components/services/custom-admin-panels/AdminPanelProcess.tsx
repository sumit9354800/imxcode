import { adminPanelProcess } from "@/data/services/custom-admin-panels";
import { ArrowRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function AdminPanelProcess() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/custom-admin-panels/AdminPanelProcess#how-we-build", "How We Build")}
              </span>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-6 text-muted">
              {tx("services/custom-admin-panels/AdminPanelProcess#we-start-with-the-way-your-team-works-to", "We start with the way your team works today, then turn those workflows into a simpler and more useful digital system.")}
            </p>
          </div>

          <h2 className="type-title max-w-5xl">
            {tx("services/custom-admin-panels/AdminPanelProcess#from-messy-workflows", "From messy workflows")}
            <br />
            {tx("services/custom-admin-panels/AdminPanelProcess#to", "to ")}<span className="text-muted">{tx("services/custom-admin-panels/AdminPanelProcess#clear-systems", "clear systems.")}</span>
          </h2>
        </div>

        {/* Process flow */}
        <div data-swipe="cards" className="mt-16 border-t border-line">
          {adminPanelProcess.map((step, index) => (
            <div
              key={step.number}
              className="group grid border-b border-line py-8 sm:py-10 lg:grid-cols-[90px_0.75fr_1.25fr_70px] lg:items-center lg:gap-10"
            >
              {/* Number */}
              <div>
                <span className="text-caption font-semibold text-muted">
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <div className="mt-4 lg:mt-0">
                <h3 className="type-headline">
                  {step.title}
                </h3>
              </div>

              {/* Description */}
              <div className="mt-4 max-w-xl lg:mt-0">
                <p className="text-sm leading-6 text-muted sm:text-base sm:leading-7">
                  {step.description}
                </p>
              </div>

              {/* Connector */}
              <div className="mt-6 flex lg:mt-0 lg:justify-end">
                <div className="flex h-11 w-11 items-center justify-center border border-line transition-all duration-300 group-hover:border-muted group-hover:bg-ink rounded-field">
                  <ArrowRight
                    size={17}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>

              {/* Mobile connector */}
              {index < adminPanelProcess.length - 1 && (
                <div className="mt-8 h-px w-12 bg-line lg:hidden" />
              )}
            </div>
          ))}
        </div>

        {/* Workflow visual */}
        <div className="mt-14 overflow-hidden bg-surface text-ink">
          <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
            <div className="border-b border-line px-7 py-8 lg:border-b-0 lg:border-r lg:px-10 lg:py-10">
              <span className="text-caption text-muted">
                {tx("services/custom-admin-panels/AdminPanelProcess#workflow-logic", "Workflow Logic")}
              </span>

              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                {tx("services/custom-admin-panels/AdminPanelProcess#every-admin-system-connects-people-infor", "Every admin system connects people, information and actions into one predictable flow.")}
              </p>
            </div>

            <div className="px-6 py-8 sm:px-10 sm:py-10">
              <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-0">
                {["People", "Data", "Actions", "Results"].map(
                  (label, index) => (
                    <div
                      key={label}
                      className="flex min-w-0 items-center"
                    >
                      <div
                        className={`flex h-11 items-center border px-4 sm:px-5 rounded-card ${
                          index === 0
                            ? "border-line bg-bg"
                            : "border-line"
                        }`}
                      >
                        <span
                          className={`text-caption ${
                            index === 0
                              ? "text-muted"
                              : "text-muted"
                          }`}
                        >
                          {label}
                        </span>
                      </div>

                      {index < 3 && (
                        <div className="mx-2 hidden h-px w-7 bg-line sm:block" />
                      )}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Closing */}
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-6 text-muted sm:text-base">
            {tx("services/custom-admin-panels/AdminPanelProcess#we-build-around-real-operational-behavio", "We build around real operational behaviour, so the final system feels like an improvement to the way your team already works.")}
          </p>

          <span className="text-caption font-medium text-muted">
            {tx("services/custom-admin-panels/AdminPanelProcess#understand-structure-build-refine", "Understand · Structure · Build · Refine")}
          </span>
        </div>
      </div>
    </section>
  );
}