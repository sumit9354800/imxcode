"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { webApplicationTypes } from "@/data/services/web-application-development";
import { tx } from "@/lib/content/store";

export default function WebApplicationTypes() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeApplication = webApplicationTypes[activeIndex];

  return (
    <section
      id="application-types"
      className="bg-bg text-ink"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">

        {/* Header */}
        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/web-application-development/WebApplicationTypes#what-we-build", "What We Build")}
              </span>
            </div>
          </div>

          <h2 className="type-title max-w-4xl">
            {tx("services/web-application-development/WebApplicationTypes#digital-systems-designed-around-how-your", "Digital systems designed around how your business works.")}
          </h2>
        </div>

        {/* Interactive content */}
        <div className="mt-10 grid lg:grid-cols-[0.7fr_1.3fr]">

          {/* Application list */}
          <div data-tabs className="border-t border-line">
            {webApplicationTypes.map((application, index) => {
              const active = index === activeIndex;

              return (
                <button
                  key={application.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-center gap-5 border-b border-line px-2 py-5 text-left transition-all duration-300 sm:px-4 rounded-full ${
                    active
                      ? "bg-ink text-bg"
                      : "bg-surface text-ink hover:bg-surface"
                  }`}
                >
                  <span
                    className={`text-caption font-medium ${
                      active
                        ? "text-bg/70"
                        : "text-muted"
                    }`}
                  >
                    {application.number}
                  </span>

                  <span
                    className={`flex-1 text-sm font-medium sm:text-base ${
                      active
                        ? "text-bg"
                        : "text-ink group-hover:text-ink"
                    }`}
                  >
                    {application.title}
                  </span>

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.6}
                    className={`transition-all duration-300 ${
                      active
                        ? "translate-x-0 text-bg/70"
                        : "-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active application */}
          <div className="relative min-h-[390px] overflow-hidden bg-surface text-ink lg:min-h-[500px]">

            {/* Background structure */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
            >
              <div
                className="opacity-40 absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
                  backgroundSize: "56px 56px",
                }}
              />
            </div>

            {/* Olive accent */}
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-line"
            />

            <div
              aria-hidden="true"
              className="absolute bottom-10 right-10 h-2 w-2 rounded-full bg-muted"
            />

            <div className="relative flex h-full min-h-[390px] flex-col justify-between p-7 sm:p-10 lg:min-h-[500px] lg:p-14">

              {/* Number */}
              <div className="flex items-center justify-between">
                <span className="text-caption font-semibold text-muted">
                  {tx("services/web-application-development/WebApplicationTypes#application", "Application / ")}{activeApplication.number}
                </span>

                <span className="h-px w-16 bg-line" />
              </div>

              {/* Main content */}
              <div className="max-w-2xl">
                <h3 className="type-headline">
                  {activeApplication.title}
                </h3>

                <p className="mt-6 max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                  {activeApplication.description}
                </p>
              </div>

              {/* Bottom marker */}
              <div className="flex items-center justify-between border-t border-line pt-5">
                <span className="text-caption text-muted">
                  {tx("services/web-application-development/WebApplicationTypes#custom-built", "Custom-built")}
                </span>

                <span className="text-caption text-muted">
                  {tx("services/web-application-development/WebApplicationTypes#built-for-real-workflows", "Built for real workflows")}
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-5 text-muted sm:text-sm">
            {tx("services/web-application-development/WebApplicationTypes#from-internal-systems-to-customer-facing", "From internal systems to customer-facing platforms, we build applications around the way people actually work.")}
          </p>

          <span className="text-caption font-medium text-muted">
            {tx("services/web-application-development/WebApplicationTypes#imx-web-applications", "IMX / Web Applications")}
          </span>
        </div>

      </div>
    </section>
  );
}