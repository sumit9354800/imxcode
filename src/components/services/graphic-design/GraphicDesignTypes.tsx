"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { graphicDesignTypes } from "@/data/services/graphic-design";
import { tx } from "@/lib/content/store";

export default function GraphicDesignTypes() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeType = graphicDesignTypes[activeIndex];

  return (
    <section
      id="graphic-design-types"
      className="bg-bg px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/graphic-design/GraphicDesignTypes#what-we-design", "What we design")}
            </span>

            <h2 className="type-title mt-4 max-w-xl">
              {tx("services/graphic-design/GraphicDesignTypes#the-right-visual", "The right visual")}
              <span className="block text-muted">
                {tx("services/graphic-design/GraphicDesignTypes#for-the-right-message", "for the right message.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/graphic-design/GraphicDesignTypes#from-campaign-graphics-to-presentations", "From campaign graphics to presentations and digital content, we create visual assets around the message, audience and platform they need to work within.")}
          </p>
        </div>

        {/* Interactive selector */}
        <div className="mt-14 grid overflow-hidden rounded-card border border-line lg:grid-cols-[0.85fr_1.15fr]">
          {/* Options */}
          <div data-tabs className="border-b border-line bg-surface p-3 lg:border-b-0 lg:border-r">
            {graphicDesignTypes.map((type, index) => {
              const isActive = activeIndex === index;

              return (
                <button
                  key={type.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-center gap-5 rounded-card px-5 py-5 text-left transition ${
                    isActive
                      ? "bg-brand text-on-brand"
                      : "text-muted hover:bg-bg hover:text-bg"
                  }`}
                >
                  <span
                    className={`text-xs font-medium ${
                      isActive ? "text-on-brand" : "text-muted"
                    }`}
                  >
                    {type.number}
                  </span>

                  <span className="flex-1 text-sm font-medium sm:text-base">
                    {type.title}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className={`transition-transform ${
                      isActive
                        ? "text-on-brand"
                        : "opacity-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active content */}
          <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden bg-surface p-7 sm:p-10 lg:min-h-[500px] lg:p-14">
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-bg blur-3xl"
            />

            <div className="relative">
              <span className="text-xs font-medium text-muted">
                {tx("services/graphic-design/GraphicDesignTypes#selected-category", "Selected category")}
              </span>

              <div className="mt-8 flex items-start justify-between gap-6">
                <span className="text-6xl font-semibold text-muted sm:text-8xl">
                  {activeType.number}
                </span>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-bg">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <h3 className="type-headline mt-8 max-w-lg">
                {activeType.title}
              </h3>

              <p className="mt-5 max-w-xl text-base leading-7 text-muted">
                {activeType.description}
              </p>
            </div>

            {/* Visual composition indicator */}
            <div className="relative mt-12 border-t border-line pt-6">
              <div className="flex items-center justify-between text-caption font-medium text-muted">
                <span>{tx("services/graphic-design/GraphicDesignTypes#message", "Message")}</span>
                <span>{tx("services/graphic-design/GraphicDesignTypes#composition", "Composition")}</span>
                <span>{tx("services/graphic-design/GraphicDesignTypes#impact", "Impact")}</span>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <div className="h-1.5 w-1/4 rounded-full bg-ink" />
                <div className="h-1.5 flex-1 rounded-full bg-ink" />
                <div className="h-1.5 w-1/5 rounded-full bg-line" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}