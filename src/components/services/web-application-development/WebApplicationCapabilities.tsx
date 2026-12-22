"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { webApplicationCapabilities } from "@/data/services/web-application-development";
import { tx } from "@/lib/content/store";

export default function WebApplicationCapabilities() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-surface text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">

        {/* Header */}
        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/web-application-development/WebApplicationCapabilities#application-capabilities", "Application Capabilities")}
              </span>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
              {tx("services/web-application-development/WebApplicationCapabilities#the-systems-behind-the-interface-matter", "The systems behind the interface matter just as much as the experience people see.")}
            </p>
          </div>

          <h2 className="type-title max-w-4xl">
            {tx("services/web-application-development/WebApplicationCapabilities#built-to-handle-the-complexity-behind-yo", "Built to handle the complexity behind your digital product.")}
          </h2>
        </div>

        {/* Capability layout */}
        <div className="mt-10 grid gap-px overflow-hidden border border-line bg-bg lg:grid-cols-[0.8fr_1.2fr] rounded-card">

          {/* Navigation */}
          <div data-tabs className="bg-surface">
            {webApplicationCapabilities.map((capability, index) => {
              const active = activeIndex === index;

              return (
                <button
                  key={capability.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-start gap-5 border-b border-line px-5 py-6 text-left transition-all duration-300 last:border-b-0 sm:px-7 rounded-full ${
                    active
                      ? "bg-bg"
                      : "hover:bg-bg"
                  }`}
                >
                  <span
                    className={`pt-1 text-caption font-medium ${
                      active
                        ? "text-brand"
                        : "text-muted"
                    }`}
                  >
                    {capability.number}
                  </span>

                  <span className="flex-1">
                    <span
                      className={`block text-sm font-medium sm:text-base ${
                        active
                          ? "text-ink"
                          : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {capability.title}
                    </span>

                    <span
                      className={`mt-2 block max-w-md text-xs leading-5 transition-all duration-300 ${
                        active
                          ? "text-muted"
                          : "text-muted"
                      }`}
                    >
                      {capability.description}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className={`mt-1 shrink-0 transition-all duration-300 ${
                      active
                        ? "text-brand"
                        : "text-muted group-hover:text-ink"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active capability */}
          <div className="relative min-h-[420px] bg-surface">

            {/* Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.055]"
            >
              <div
                className="opacity-40 absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
                  backgroundSize: "64px 64px",
                }}
              />
            </div>

            <div className="relative flex min-h-[420px] flex-col justify-between p-7 sm:p-10 lg:p-14">

              {/* Top */}
              <div className="flex items-center justify-between">
                <span className="text-caption text-muted">
                  {tx("services/web-application-development/WebApplicationCapabilities#technical-layer", "Technical layer")}
                </span>

                <span className="flex items-center gap-2 text-caption text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  {tx("services/web-application-development/WebApplicationCapabilities#active", "Active")}
                </span>
              </div>

              {/* Content */}
              <div>
                <div className="mb-8 flex items-center gap-4">
                  <span className="text-4xl font-semibold text-line">
                    {webApplicationCapabilities[activeIndex].number}
                  </span>

                  <div className="h-px flex-1 bg-line" />
                </div>

                <h3 className="type-headline max-w-2xl">
                  {webApplicationCapabilities[activeIndex].title}
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                  {webApplicationCapabilities[activeIndex].description}
                </p>
              </div>

              {/* Capability items */}
              <div className="mt-10 grid gap-2 sm:grid-cols-3">
                {webApplicationCapabilities[activeIndex].items.map(
                  (item) => (
                    <div
                      key={item}
                      className="border border-line bg-bg px-4 py-3 rounded-full"
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 shrink-0 bg-muted" />

                        <span className="text-xs text-muted">
                          {item}
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>

            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-5 text-muted sm:text-sm">
            {tx("services/web-application-development/WebApplicationCapabilities#from-architecture-and-data-to-interfaces", "From architecture and data to interfaces and performance, every layer works together as one application.")}
          </p>

          <span className="text-caption text-muted">
            {tx("services/web-application-development/WebApplicationCapabilities#technology-experience-reliability", "Technology · Experience · Reliability")}
          </span>
        </div>

      </div>
    </section>
  );
}