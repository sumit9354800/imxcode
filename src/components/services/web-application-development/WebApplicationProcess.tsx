import { ArrowRight } from "lucide-react";
import { webApplicationProcess } from "@/data/services/web-application-development";
import { tx } from "@/lib/content/store";

export default function WebApplicationProcess() {
  return (
    <section className="bg-bg text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">

        {/* Header */}
        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/web-application-development/WebApplicationProcess#how-we-build", "How We Build")}
              </span>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
              {tx("services/web-application-development/WebApplicationProcess#complex-software-becomes-easier-to-build", "Complex software becomes easier to build when the right decisions are made before the code gets complicated.")}
            </p>
          </div>

          <h2 className="type-title max-w-4xl">
            {tx("services/web-application-development/WebApplicationProcess#from-business-problem-to-working-product", "From business problem to working product.")}
          </h2>
        </div>

        {/* Process */}
        <div data-swipe="cards" className="mt-14">
          {webApplicationProcess.map((step, index) => {
            const isLast =
              index === webApplicationProcess.length - 1;

            return (
              <div
                key={step.number}
                className={`group grid gap-6 py-8 sm:grid-cols-[90px_1fr_auto] sm:items-start sm:gap-10 ${
                  !isLast
                    ? "border-b border-line"
                    : ""
                }`}
              >
                {/* Number */}
                <div className="flex items-center gap-4 sm:block">
                  <span className="text-caption font-semibold text-muted">
                    {step.number}
                  </span>

                  <div className="hidden h-px w-10 bg-line sm:mt-5 sm:block" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="type-headline transition-colors duration-300">
                    {step.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                    {step.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="hidden pt-1 sm:block">
                  <ArrowRight
                    size={20}
                    strokeWidth={1.4}
                    className="text-muted transition-all duration-300 group-hover:translate-x-2 group-hover:text-ink"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom statement */}
        <div className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <p className="max-w-2xl text-sm leading-6 text-muted">
            {tx("services/web-application-development/WebApplicationProcess#we-keep-the-process-collaborative-from-t", "We keep the process collaborative from the first conversation to the final release, so technical decisions stay connected to the business problem they are solving.")}
          </p>

          <span className="text-caption font-medium text-muted">
            {tx("services/web-application-development/WebApplicationProcess#understand-architect-develop-launch", "Understand · Architect · Develop · Launch")}
          </span>
        </div>

      </div>
    </section>
  );
}