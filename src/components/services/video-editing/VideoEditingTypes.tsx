"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { videoEditingTypes } from "@/data/services/video-editing";
import { tx } from "@/lib/content/store";

export default function VideoEditingTypes() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeType = videoEditingTypes[activeIndex];

  return (
    <section
      id="video-editing-types"
      className="bg-bg px-6 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <span className="text-xs font-medium text-muted">
              {tx("services/video-editing/VideoEditingTypes#what-we-edit", "What we edit")}
            </span>

            <h2 className="type-title mt-4 max-w-2xl">
              {tx("services/video-editing/VideoEditingTypes#every-format-has-a", "Every format has a")}
              <span className="block text-muted">
                {tx("services/video-editing/VideoEditingTypes#different-story-to-tell", "different story to tell.")}
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            {tx("services/video-editing/VideoEditingTypes#from-short-form-social-content-to-long-f", "From short-form social content to long-form brand films, we shape the edit around the audience, message and platform.")}
          </p>
        </div>

        {/* Selector */}
        <div className="mt-16 grid overflow-hidden rounded-card border border-line lg:grid-cols-[0.85fr_1.15fr]">
          {/* Types */}
          <div data-tabs className="border-b border-line lg:border-b-0 lg:border-r">
            {videoEditingTypes.map((type, index) => {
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
                {tx("services/video-editing/VideoEditingTypes#format", "Format ")}{activeType.number}
              </span>

              <h3 className="type-headline mt-5 max-w-xl">
                {activeType.title}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                {activeType.description}
              </p>
            </div>

            {/* Visual timeline */}
            <div className="mt-12">
              <div className="mb-3 flex items-center justify-between text-caption text-muted">
                <span>{tx("services/video-editing/VideoEditingTypes#opening", "Opening")}</span>
                <span>{tx("services/video-editing/VideoEditingTypes#story", "Story")}</span>
                <span>{tx("services/video-editing/VideoEditingTypes#final-frame", "Final frame")}</span>
              </div>

              <div className="relative h-12 overflow-hidden rounded-field border border-line bg-bg">
                <div className="absolute left-0 top-0 h-full w-[31%] bg-ink" />
                <div className="absolute left-[31%] top-0 h-full w-[27%] bg-ink" />
                <div className="absolute left-[58%] top-0 h-full w-[42%] bg-muted" />

                <div className="absolute left-[31%] top-0 h-full w-px bg-line" />
                <div className="absolute left-[58%] top-0 h-full w-px bg-line" />

                <div className="absolute left-[58%] top-1/2 h-6 w-px -translate-y-1/2 bg-line" />
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between">
              <span className="text-xs text-muted">
                {tx("services/video-editing/VideoEditingTypes#story-first", "Story first")}
              </span>

              <span className="text-xs font-medium text-muted">
                {tx("services/video-editing/VideoEditingTypes#imx-editing", "IMX Editing")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}