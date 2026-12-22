"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { websiteMaintenanceTypes } from "@/data/services/website-maintenance";
import { tx } from "@/lib/content/store";

export default function WebsiteMaintenanceTypes() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeType = websiteMaintenanceTypes[activeIndex];

  return (
    <section
      id="website-maintenance-types"
      className="bg-bg px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/website-maintenance/WebsiteMaintenanceTypes#what-we-maintain", "What we maintain")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/website-maintenance/WebsiteMaintenanceTypes#support-that-keeps", "Support that keeps")}
              <span className="block text-muted">
                {tx("services/website-maintenance/WebsiteMaintenanceTypes#your-website-moving", "your website moving.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/website-maintenance/WebsiteMaintenanceTypes#websites-need-ongoing-attention-we-provi", "Websites need ongoing attention. We provide the technical support, improvements and care required to keep your digital presence reliable as your business grows.")}
          </p>
        </div>

        {/* Selector */}
        <div className="mt-16 grid overflow-hidden rounded-card border border-line lg:grid-cols-[0.85fr_1.15fr]">
          {/* Types */}
          <div data-tabs className="border-b border-line lg:border-b-0 lg:border-r">
            {websiteMaintenanceTypes.map((type, index) => {
              const isActive = activeIndex === index;

              return (
                <button
                  key={type.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-center justify-between border-b border-line px-6 py-5 text-left transition-colors last:border-b-0 sm:px-7 rounded-full ${
                    isActive
                      ? "bg-ink text-bg"
                      : "bg-surface text-ink hover:bg-surface"
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`text-xs ${
                        isActive ? "text-bg/70" : "text-muted"
                      }`}
                    >
                      {type.number}
                    </span>

                    <span className="text-sm font-medium sm:text-base">
                      {type.title}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className={`transition-transform ${
                      isActive
                        ? "text-bg/70"
                        : "text-muted group-hover:text-ink"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active content */}
          <div className="relative flex min-h-[360px] flex-col justify-between bg-surface p-7 sm:p-10 lg:min-h-[470px] lg:p-14">
            <div>
              <span className="text-xs font-medium text-muted">
                {tx("services/website-maintenance/WebsiteMaintenanceTypes#service", "Service ")}{activeType.number}
              </span>

              <h3 className="type-headline mt-5 max-w-xl">
                {activeType.title}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                {activeType.description}
              </p>
            </div>

            {/* System visual */}
            <div className="mt-12">
              <div className="mb-3 flex items-center justify-between text-caption text-muted">
                <span>{tx("services/website-maintenance/WebsiteMaintenanceTypes#monitor", "Monitor")}</span>
                <span>{tx("services/website-maintenance/WebsiteMaintenanceTypes#maintain", "Maintain")}</span>
                <span>{tx("services/website-maintenance/WebsiteMaintenanceTypes#improve", "Improve")}</span>
              </div>

              <div className="relative h-16 overflow-hidden rounded-field border border-line bg-bg">
                <div className="absolute left-0 top-0 h-full w-[34%] bg-ink" />

                <div className="absolute left-[34%] top-0 h-full w-[30%] bg-ink" />

                <div className="absolute left-[64%] top-0 h-full w-[36%] bg-muted" />

                <div className="absolute left-[34%] top-0 h-full w-px bg-line" />

                <div className="absolute left-[64%] top-0 h-full w-px bg-line" />

                <div className="absolute left-[78%] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-line" />
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between">
              <span className="text-xs text-muted">
                {tx("services/website-maintenance/WebsiteMaintenanceTypes#continuous-care", "Continuous care")}
              </span>

              <span className="text-xs font-medium text-muted">
                {tx("services/website-maintenance/WebsiteMaintenanceTypes#imx-support", "IMX Support")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}