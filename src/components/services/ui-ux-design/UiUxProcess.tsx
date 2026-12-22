import { uiUxProcess } from "@/data/services/ui-ux-design";
import { ArrowRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function UiUxProcess() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/ui-ux-design/UiUxProcess#design-process", "Design Process")}
              </span>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-6 text-muted">
              {tx("services/ui-ux-design/UiUxProcess#we-move-from-understanding-the-problem-t", "We move from understanding the problem to validating the experience before it reaches development.")}
            </p>
          </div>

          <h2 className="type-title max-w-5xl">
            {tx("services/ui-ux-design/UiUxProcess#think-first", "Think first.")}
            <br />
            <span className="text-muted">{tx("services/ui-ux-design/UiUxProcess#design-with-purpose", "Design with purpose.")}</span>
          </h2>
        </div>

        {/* Process */}
        <div data-swipe="cards" className="mt-16 border-t border-line">
          {uiUxProcess.map((step, index) => (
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

              {/* Arrow */}
              <div className="mt-6 flex lg:mt-0 lg:justify-end">
                <div className="flex h-11 w-11 items-center justify-center border border-line transition-all duration-300 group-hover:border-muted group-hover:bg-ink rounded-field">
                  <ArrowRight
                    size={17}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>

              {/* Mobile flow indicator */}
              {index < uiUxProcess.length - 1 && (
                <div className="mt-8 h-px w-12 bg-line lg:hidden" />
              )}
            </div>
          ))}
        </div>

        {/* Design loop */}
        <div className="mt-14 overflow-hidden bg-surface text-ink">
          <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
            <div className="border-b border-line px-7 py-8 lg:border-b-0 lg:border-r lg:px-10 lg:py-10">
              <span className="text-caption text-muted">
                {tx("services/ui-ux-design/UiUxProcess#design-loop", "Design Loop")}
              </span>

              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                {tx("services/ui-ux-design/UiUxProcess#strong-design-is-rarely-the-first-idea-w", "Strong design is rarely the first idea. We use feedback and iteration to make the experience clearer with every pass.")}
              </p>
            </div>

            <div className="px-6 py-8 sm:px-10 sm:py-10">
              <div className="grid grid-cols-2 gap-px border border-line bg-bg sm:grid-cols-4 rounded-card overflow-hidden">
                {["Understand", "Explore", "Prototype", "Refine"].map(
                  (label, index) => (
                    <div
                      key={label}
                      className={`min-h-[100px] bg-surface p-5 ${
                        index === 0 ? "bg-surface" : ""
                      }`}
                    >
                      <span
                        className={`text-caption ${
                          index === 0
                            ? "text-muted"
                            : "text-muted"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <p className="mt-6 text-sm font-medium text-ink">
                        {label}
                      </p>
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
            {tx("services/ui-ux-design/UiUxProcess#every-design-decision-should-make-the-pr", "Every design decision should make the product easier to understand, easier to use and easier to build.")}
          </p>

          <span className="text-caption font-medium text-muted">
            {tx("services/ui-ux-design/UiUxProcess#discover-structure-design-validate", "Discover · Structure · Design · Validate")}
          </span>
        </div>
      </div>
    </section>
  );
}