import { ecommerceProcess } from "@/data/services/ecommerce-development";
import { ArrowDownRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function EcommerceProcess() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/ecommerce-development/EcommerceProcess#our-process", "Our Process")}
              </span>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-6 text-muted">
              {tx("services/ecommerce-development/EcommerceProcess#a-commerce-project-needs-more-than-devel", "A commerce project needs more than development. We connect strategy, experience and technology from the beginning.")}
            </p>
          </div>

          <h2 className="type-title max-w-5xl">
            {tx("services/ecommerce-development/EcommerceProcess#from-product-idea", "From product idea")}
            <br />
            {tx("services/ecommerce-development/EcommerceProcess#to", "to ")}<span className="text-muted">{tx("services/ecommerce-development/EcommerceProcess#purchase", "purchase.")}</span>
          </h2>
        </div>

        {/* Process */}
        <div data-swipe="cards" className="mt-16 border-t border-line">
          {ecommerceProcess.map((step, index) => (
            <div
              key={step.number}
              className="group grid border-b border-line py-8 sm:py-10 lg:grid-cols-[100px_0.7fr_1fr_80px] lg:items-center lg:gap-10"
            >
              {/* Number */}
              <div className="mb-5 lg:mb-0">
                <span className="text-caption font-semibold text-muted">
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <div>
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

              {/* Direction */}
              <div className="mt-6 flex lg:mt-0 lg:justify-end">
                <div className="flex h-11 w-11 items-center justify-center border border-line transition-all duration-300 group-hover:border-muted group-hover:bg-ink rounded-field">
                  <ArrowDownRight
                    size={18}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Journey visual */}
        <div className="mt-14 overflow-hidden bg-surface text-ink">
          <div className="grid min-h-[190px] items-center lg:grid-cols-[0.8fr_1.2fr]">
            <div className="border-b border-line px-7 py-7 lg:border-b-0 lg:border-r lg:px-10">
              <span className="text-caption text-muted">
                {tx("services/ecommerce-development/EcommerceProcess#the-commerce-journey", "The Commerce Journey")}
              </span>

              <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
                {tx("services/ecommerce-development/EcommerceProcess#every-stage-connects-to-the-next-reducin", "Every stage connects to the next — reducing friction between discovering a product and completing the purchase.")}
              </p>
            </div>

            <div className="px-7 py-8 sm:px-10">
              <div className="flex items-center">
                {["Discover", "Explore", "Decide", "Purchase"].map(
                  (label, index) => (
                    <div
                      key={label}
                      className="flex min-w-0 flex-1 items-center"
                    >
                      <div className="relative flex flex-col items-center">
                        <span
                          className={`h-2.5 w-2.5 rounded-full border ${
                            index === 0
                              ? "border-line bg-muted"
                              : "border-line"
                          }`}
                        />

                        <span className="mt-3 text-caption text-muted">
                          {label}
                        </span>
                      </div>

                      {index < 3 && (
                        <div className="mx-3 h-px flex-1 bg-line sm:mx-5" />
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
          <p className="max-w-xl text-sm leading-6 text-muted sm:text-base">
            {tx("services/ecommerce-development/EcommerceProcess#we-build-with-the-full-customer-journey", "We build with the full customer journey in mind — not just the final checkout screen.")}
          </p>

          <span className="text-caption font-medium text-muted">
            {tx("services/ecommerce-development/EcommerceProcess#strategy-experience-technology", "Strategy · Experience · Technology")}
          </span>
        </div>
      </div>
    </section>
  );
}