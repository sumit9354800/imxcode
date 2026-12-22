"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { websiteMaintenanceCapabilities } from "@/data/services/website-maintenance";
import { tx } from "@/lib/content/store";

export default function WebsiteMaintenanceCapabilities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCapability = websiteMaintenanceCapabilities[activeIndex];

  return (
    <section className="bg-surface px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/website-maintenance/WebsiteMaintenanceCapabilities#maintenance-capabilities", "Maintenance capabilities")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/website-maintenance/WebsiteMaintenanceCapabilities#keep-every-part", "Keep every part")}
              <span className="block text-muted">
                {tx("services/website-maintenance/WebsiteMaintenanceCapabilities#working-together", "working together.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/website-maintenance/WebsiteMaintenanceCapabilities#reliable-maintenance-goes-beyond-fixing", "Reliable maintenance goes beyond fixing problems. We look after the technical health, security, performance and ongoing evolution of your website.")}
          </p>
        </div>

        {/* Capability selector */}
        <div data-tabs className="mt-16 grid gap-px overflow-hidden rounded-card border border-line bg-bg lg:grid-cols-4">
          {websiteMaintenanceCapabilities.map((capability, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={capability.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`relative min-h-[185px] p-6 text-left transition-colors sm:p-7 ${
                  isActive
                    ? "bg-surface text-ink"
                    : "bg-surface text-muted hover:bg-surface hover:text-bg"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`text-xs ${
                      isActive ? "text-ink" : "text-muted"
                    }`}
                  >
                    {capability.number}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className={
                      isActive ? "text-ink" : "text-muted"
                    }
                  />
                </div>

                <h3 className="type-headline mt-12">
                  {capability.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Active capability */}
        <div className="mt-px overflow-hidden rounded-b-card border-x border-b border-line">
          <div className="grid gap-10 bg-bg p-7 sm:p-10 lg:grid-cols-[1fr_1fr] lg:p-14">
            <div>
              <div className="flex items-center gap-3 text-xs text-muted">
                <span className="h-px w-7 bg-line" />
                {tx("services/website-maintenance/WebsiteMaintenanceCapabilities#capability", "Capability ")}{activeCapability.number}
              </div>

              <h3 className="type-headline mt-5">
                {activeCapability.title}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                {activeCapability.description}
              </p>
            </div>

            <div className="lg:border-l lg:border-line lg:pl-12">
              <p className="text-xs font-medium text-muted">
                {tx("services/website-maintenance/WebsiteMaintenanceCapabilities#included", "Included")}
              </p>

              <div className="mt-5">
                {activeCapability.items.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center justify-between border-b border-line py-4 first:border-t"
                  >
                    <span className="text-sm text-ink">
                      {item}
                    </span>

                    <span className="text-xs text-muted">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-muted">
            {tx("services/website-maintenance/WebsiteMaintenanceCapabilities#the-best-maintenance-is-proactive-solvin", "The best maintenance is proactive — solving issues early and continuously improving the website instead of waiting for problems to become critical.")}
          </p>

          <span className="text-xs text-muted">
            {tx("services/website-maintenance/WebsiteMaintenanceCapabilities#protect-maintain-improve", "Protect × Maintain × Improve")}
          </span>
        </div>
      </div>
    </section>
  );
}