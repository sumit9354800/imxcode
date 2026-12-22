"use client";

import { useState } from "react";
import {
  uiUxTypes,
  type UiUxType,
} from "@/data/services/ui-ux-design";
import {
  Layout,
  Smartphone,
  PanelsTopLeft,
  Layers3,
  MousePointer2,
  Sparkles,
} from "lucide-react";
import { tx } from "@/lib/content/store";

const typeIcons = [
  Layout,
  Sparkles,
  Smartphone,
  PanelsTopLeft,
  Layers3,
  MousePointer2,
];

export default function UiUxTypes() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeType: UiUxType = uiUxTypes[activeIndex];
  const ActiveIcon = typeIcons[activeIndex];

  return (
    <section
      id="ui-ux-types"
      className="relative overflow-hidden bg-bg text-ink"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/ui-ux-design/UiUxTypes#what-we-design", "What We Design")}
              </span>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-6 text-muted">
              {tx("services/ui-ux-design/UiUxTypes#from-a-focused-interface-to-an-entire-pr", "From a focused interface to an entire product experience, we design around the people who will actually use it.")}
            </p>
          </div>

          <h2 className="type-title max-w-5xl">
            {tx("services/ui-ux-design/UiUxTypes#every-interface-has", "Every interface has")}
            <br />
            <span className="text-muted">{tx("services/ui-ux-design/UiUxTypes#a-job-to-do", "a job to do.")}</span>
          </h2>
        </div>

        {/* Main */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Selector */}
          <div data-tabs className="border-t border-line">
            {uiUxTypes.map((type, index) => {
              const active = index === activeIndex;

              return (
                <button
                  key={type.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group flex w-full items-center gap-5 border-b border-line py-6 text-left"
                >
                  <span
                    className={`text-caption font-medium transition-colors ${
                      active ? "text-brand" : "text-muted"
                    }`}
                  >
                    {type.number}
                  </span>

                  <span
                    className={`flex-1 text-lg font-medium transition-all duration-300 sm:text-xl ${
                      active
                        ? "translate-x-2 text-ink"
                        : "text-muted group-hover:translate-x-1 group-hover:text-ink"
                    }`}
                  >
                    {type.title}
                  </span>

                  <span
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${
                      active
                        ? "scale-100 bg-muted"
                        : "scale-50 bg-muted group-hover:scale-75"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Design preview */}
          <div className="relative min-h-[500px] overflow-hidden bg-surface text-ink">
            {/* Grid */}
            

            

            <div className="relative flex min-h-[500px] flex-col justify-between p-7 sm:p-10 lg:p-12">
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center border border-line bg-bg text-ink rounded-field">
                  <ActiveIcon size={21} strokeWidth={1.5} />
                </div>

                <span className="text-6xl font-semibold text-muted sm:text-8xl">
                  {activeType.number}
                </span>
              </div>

              {/* Content */}
              <div className="mt-12">
                <span className="text-caption font-medium text-muted">
                  {tx("services/ui-ux-design/UiUxTypes#design", "Design / ")}{activeType.number}
                </span>

                <h3 className="type-headline mt-5 max-w-xl">
                  {activeType.title}
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                  {activeType.description}
                </p>
              </div>

              {/* Interface anatomy */}
              <div className="mt-12 border-t border-line pt-6">
                <div className="grid grid-cols-[0.7fr_1.3fr] gap-2">
                  <div className="border border-line p-4">
                    <div className="h-2 w-10 bg-bg" />

                    <div className="mt-5 space-y-2">
                      <div className="h-1.5 w-full bg-line" />
                      <div className="h-1.5 w-4/5 bg-line" />
                      <div className="h-1.5 w-3/5 bg-line" />
                    </div>
                  </div>

                  <div className="border border-line p-4">
                    <div className="flex justify-between">
                      <div className="h-2 w-16 bg-bg" />
                      <MousePointer2
                        size={13}
                        strokeWidth={1.4}
                        className="text-ink"
                      />
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2">
                      <div className="h-12 border border-line" />
                      <div className="h-12 border border-line bg-bg rounded-card" />
                      <div className="h-12 border border-line" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom */}
              <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                <span className="text-caption text-muted">
                  {tx("services/ui-ux-design/UiUxTypes#user-interface-interaction", "User · Interface · Interaction")}
                </span>

                <span className="text-caption text-muted">
                  {tx("services/ui-ux-design/UiUxTypes#imx-design", "IMX Design")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Statement */}
        <div className="mt-14 flex justify-end">
          <p className="max-w-2xl border-l-2 border-line pl-5 text-lg font-medium leading-7 sm:text-xl sm:leading-8">
            {tx("services/ui-ux-design/UiUxTypes#good-design-is-not-decoration-around-fun", "Good design is not decoration around functionality. It is the structure that makes functionality understandable.")}
          </p>
        </div>
      </div>
    </section>
  );
}