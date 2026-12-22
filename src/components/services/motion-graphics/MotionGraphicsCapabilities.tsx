"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motionGraphicsCapabilities } from "@/data/services/motion-graphics";
import { tx } from "@/lib/content/store";

export default function MotionGraphicsCapabilities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCapability = motionGraphicsCapabilities[activeIndex];

  return (
    <section className="bg-surface px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/motion-graphics/MotionGraphicsCapabilities#motion-capabilities", "Motion capabilities")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/motion-graphics/MotionGraphicsCapabilities#every-movement-has", "Every movement has")}
              <span className="block text-muted">
                {tx("services/motion-graphics/MotionGraphicsCapabilities#a-reason", "a reason.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/motion-graphics/MotionGraphicsCapabilities#we-combine-creative-direction-animation", "We combine creative direction, animation and digital motion into systems that communicate clearly instead of adding movement just for the sake of movement.")}
          </p>
        </div>

        {/* Capability selector */}
        <div data-tabs className="mt-16 grid gap-px overflow-hidden rounded-card border border-line bg-bg lg:grid-cols-4">
          {motionGraphicsCapabilities.map((capability, index) => {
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
                {tx("services/motion-graphics/MotionGraphicsCapabilities#capability", "Capability ")}{activeCapability.number}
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
                {tx("services/motion-graphics/MotionGraphicsCapabilities#included", "Included")}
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
            {tx("services/motion-graphics/MotionGraphicsCapabilities#motion-should-strengthen-the-idea-behind", "Motion should strengthen the idea behind the design, making information easier to understand and experiences more memorable.")}
          </p>

          <span className="text-xs text-muted">
            {tx("services/motion-graphics/MotionGraphicsCapabilities#design-motion-meaning", "Design × Motion × Meaning")}
          </span>
        </div>
      </div>
    </section>
  );
}