import {
  ArrowUpRight,
  Check,
} from "lucide-react";

import { industrySolutions } from "@/data/industry-solutions";
import { tx } from "@/lib/content/store";

export default function IndustrySolutions() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        
        

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border) 1px, transparent 1px),
              linear-gradient(90deg, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {/* Header */}
        <div className="grid gap-7 border-b border-line pb-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end lg:pb-12">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-line" />

            <span className="text-caption font-semibold text-muted sm:text-xs">
              {tx("industries/IndustrySolutions#solutions-across-industries", "Solutions Across Industries")}
            </span>
          </div>

          {/* Heading */}
          <div>
            <h2 className="type-title max-w-4xl">
              {tx("industries/IndustrySolutions#one-digital-capability", "One digital capability.")}
              <span className="block text-muted">
                {tx("industries/IndustrySolutions#many-ways-to-apply-it", "Many ways to apply it.")}
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-6 text-muted sm:text-sm">
              {tx("industries/IndustrySolutions#technology-design-and-creative-expertise", "Technology, design and creative expertise shaped around different industries, business models and digital needs.")}
            </p>
          </div>
        </div>

        {/* Compact Solution Matrix */}
        <div data-swipe="cards" className="mt-10 grid gap-px overflow-hidden border border-line bg-bg md:grid-cols-2 rounded-card">
          {industrySolutions.map((solution) => (
            <article
              key={solution.number}
              className="group relative min-w-0 bg-surface p-6 transition-colors duration-300 hover:bg-surface sm:p-7"
            >
              {/* Hover accent */}
              <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-line transition-transform duration-500 group-hover:scale-x-100" />

              {/* Top line */}
              <div className="flex items-center justify-between">
                <span className="text-caption font-semibold text-muted">
                  {solution.number}
                </span>

                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
                  strokeWidth={1.4}
                />
              </div>

              {/* Main content */}
              <div className="mt-5">
                <h3 className="type-headline transition-colors duration-300">
                  {solution.title}
                </h3>

                <p className="mt-2 max-w-xl text-xs leading-5 text-muted sm:text-sm">
                  {solution.description}
                </p>
              </div>

              {/* Services */}
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-px w-4 bg-line" />

                  <span className="text-caption font-semibold text-muted">
                    {tx("industries/IndustrySolutions#what-we-provide", "What we provide")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {solution.services.map((service) => (
                    <div
                      key={service}
                      className="flex items-center gap-1.5 text-xs text-muted"
                    >
                      <Check
                        className="h-3 w-3 shrink-0 text-ink"
                        strokeWidth={2}
                      />

                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Industries */}
              <div className="mt-5 border-t border-line pt-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-caption font-semibold text-muted">
                    {tx("industries/IndustrySolutions#across", "Across")}
                  </span>

                  {solution.industries.map((industry) => (
                    <span
                      key={industry}
                      className="border border-line px-2 py-1 text-caption text-muted transition-colors duration-300 group-hover:border-muted group-hover:text-ink rounded-full"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-10 flex flex-col gap-5 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="mt-1 h-7 w-px bg-line" />

            <p className="max-w-2xl text-lg font-medium sm:text-xl">
              {tx("industries/IndustrySolutions#different-industries-different-challenge", "Different industries. Different challenges.")}
              <span className="text-muted">
                {" "}
                {tx("industries/IndustrySolutions#one-connected-digital-capability", "One connected digital capability.")}
              </span>
            </p>
          </div>

          <a
            href="/services"
            className="group inline-flex w-fit shrink-0 items-center gap-3 border-b border-line pb-2 text-xs font-medium text-ink transition-colors hover:text-brand"
          >
            {tx("industries/IndustrySolutions#explore-services", "Explore services")}

            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </a>
        </div>

        {/* Technical footer */}
        <div className="mt-8 flex items-center justify-between text-caption text-muted">
          <span>{tx("industries/IndustrySolutions#imx-industry-system", "IMX / INDUSTRY SYSTEM")}</span>

          <span>
            {String(industrySolutions.length).padStart(2, "0")}{tx("industries/IndustrySolutions#solutions", " SOLUTIONS")}
          </span>
        </div>
      </div>
    </section>
  );
}