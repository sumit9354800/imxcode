import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { industriesCta } from "@/data/industries-cta";
import { tx } from "@/lib/content/store";

export default function IndustriesFinalCta() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Large background word */}
        <div className="absolute -bottom-8 -left-4 select-none whitespace-nowrap text-4xl font-black text-line sm:-bottom-12">
          {tx("industries/IndustriesFinalCta#industry", "INDUSTRY")}
        </div>

        {/* Ambient glow */}
        

        {/* Technical grid */}
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border) 1px, transparent 1px),
              linear-gradient(90deg, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Technical lines */}
        <div className="absolute left-[18%] top-0 h-full w-px bg-line" />
        <div className="absolute right-[18%] top-0 h-full w-px bg-line" />
        <div className="absolute left-0 top-[30%] h-px w-full bg-line" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
        {/* Top system bar */}
        <div className="flex items-center justify-between border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <span className="text-caption font-semibold sm:text-xs">
              {industriesCta.eyebrow}
            </span>
          </div>

          <span className="hidden text-caption font-medium text-muted sm:block">
            {tx("industries/IndustriesFinalCta#imx-industries-10", "IMX / Industries / 10")}
          </span>
        </div>

        {/* Main CTA */}
        <div className="grid gap-12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20 lg:py-20">
          {/* Left */}
          <div>
            <h2 className="type-title max-w-5xl">
              {industriesCta.title}
            </h2>
          </div>

          {/* Right */}
          <div className="max-w-md lg:pb-2">
            <div className="mb-7 h-px w-12 bg-line" />

            <p className="text-sm leading-6 text-ink sm:text-sm sm:leading-7">
              {industriesCta.description}
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href={industriesCta.primaryAction.href}
                className="group inline-flex items-center justify-center gap-3 bg-ink px-6 py-4 text-xs font-semibold text-bg transition-all duration-300 hover:-translate-y-1 hover:bg-ink rounded-full"
              >
                {industriesCta.primaryAction.label}

                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>

              <Link
                href={industriesCta.secondaryAction.href}
                className="group inline-flex items-center justify-center gap-3 border border-line px-6 py-4 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-muted hover:bg-bg rounded-full"
              >
                {industriesCta.secondaryAction.label}

                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom industry strip */}
        <div className="border-t border-line pt-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-caption font-semibold text-muted">
              <span>{tx("industries/IndustriesFinalCta#education", "Education")}</span>
              <span className="text-muted">/</span>
              <span>{tx("industries/IndustriesFinalCta#commerce", "Commerce")}</span>
              <span className="text-muted">/</span>
              <span>{tx("industries/IndustriesFinalCta#business", "Business")}</span>
              <span className="text-muted">/</span>
              <span>{tx("industries/IndustriesFinalCta#healthcare", "Healthcare")}</span>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-caption font-semibold text-muted">
              <span>{tx("industries/IndustriesFinalCta#technology", "Technology")}</span>
              <span className="text-muted">/</span>
              <span>{tx("industries/IndustriesFinalCta#design", "Design")}</span>
              <span className="text-muted">/</span>
              <span>{tx("industries/IndustriesFinalCta#creative", "Creative")}</span>
            </div>
          </div>
        </div>

        {/* Bottom technical marker */}
        <div className="mt-7 flex items-center justify-between text-caption text-muted">
          <span>{tx("industries/IndustriesFinalCta#imx-digital-studio", "IMX Digital Studio")}</span>

          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />
            {tx("industries/IndustriesFinalCta#digital-experiences", "Digital experiences")}
          </span>
        </div>
      </div>
    </section>
  );
}