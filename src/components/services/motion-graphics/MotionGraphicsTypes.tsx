"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motionGraphicsTypes } from "@/data/services/motion-graphics";
import { tx } from "@/lib/content/store";

export default function MotionGraphicsTypes() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeType = motionGraphicsTypes[activeIndex];

  return (
    <section
      id="motion-graphics-types"
      className="bg-bg px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/motion-graphics/MotionGraphicsTypes#what-we-animate", "What we animate")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/motion-graphics/MotionGraphicsTypes#motion-with-a", "Motion with a")}
              <span className="block text-muted">
                {tx("services/motion-graphics/MotionGraphicsTypes#purpose", "purpose.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/motion-graphics/MotionGraphicsTypes#from-animated-identities-to-product-demo", "From animated identities to product demonstrations, we create motion around what the audience needs to understand, feel or do.")}
          </p>
        </div>

        {/* Selector */}
        <div className="mt-16 grid overflow-hidden rounded-card border border-line lg:grid-cols-[0.85fr_1.15fr]">
          {/* Types */}
          <div data-tabs className="border-b border-line lg:border-b-0 lg:border-r">
            {motionGraphicsTypes.map((type, index) => {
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
                {tx("services/motion-graphics/MotionGraphicsTypes#format", "Format ")}{activeType.number}
              </span>

              <h3 className="type-headline mt-5 max-w-xl">
                {activeType.title}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                {activeType.description}
              </p>
            </div>

            {/* Motion visual */}
            <div className="mt-12">
              <div className="mb-3 flex items-center justify-between text-caption text-muted">
                <span>{tx("services/motion-graphics/MotionGraphicsTypes#static", "Static")}</span>
                <span>{tx("services/motion-graphics/MotionGraphicsTypes#movement", "Movement")}</span>
                <span>{tx("services/motion-graphics/MotionGraphicsTypes#impact", "Impact")}</span>
              </div>

              <div className="relative h-16 overflow-hidden rounded-field border border-line bg-bg">
                <div className="absolute left-[7%] top-1/2 h-7 w-7 -translate-y-1/2 rotate-45 bg-ink rounded-field" />

                <div className="absolute left-[31%] top-1/2 h-2 w-[22%] -translate-y-1/2 bg-surface" />

                <div className="absolute right-[13%] top-1/2 h-10 w-10 -translate-y-1/2 rounded-full border-2 border-line" />

                <div className="absolute left-[7%] top-1/2 h-px w-[80%] -translate-y-1/2 bg-line" />
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between">
              <span className="text-xs text-muted">
                {tx("services/motion-graphics/MotionGraphicsTypes#purposeful-movement", "Purposeful movement")}
              </span>

              <span className="text-xs font-medium text-muted">
                {tx("services/motion-graphics/MotionGraphicsTypes#imx-motion", "IMX Motion")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}