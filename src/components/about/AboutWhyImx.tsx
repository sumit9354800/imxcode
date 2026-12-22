"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { aboutWhyImx } from "@/data/about-why-imx";
import { tx } from "@/lib/content/store";

export default function AboutWhyImx() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = aboutWhyImx.items[activeIndex];

  const handleSelect = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* =====================================================
          BACKGROUND SYSTEM
      ====================================================== */}

      {/* Technical grid */}
      

      {/* Main olive atmosphere */}
      

      {/* Secondary atmosphere */}
      

      {/* Giant background number */}
      

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32 xl:px-16">
        {/* =================================================
            TOP META
        ================================================== */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg text-ink"
            >
              <Sparkles size={13} strokeWidth={1.7} />
            </span>

            <p className="text-caption font-semibold text-muted">
              {aboutWhyImx.eyebrow}
            </p>
          </div>

          <span className="text-caption text-muted">
            {tx("about/AboutWhyImx#imx-06", "IMX / 06")}
          </span>
        </div>

        {/* =================================================
            MAIN INTRO
        ================================================== */}

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[0.7fr_1.3fr] lg:items-end lg:gap-20">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-line" />

              <span className="text-caption text-muted">
                {tx("about/AboutWhyImx#the-imx-difference", "The IMX difference")}
              </span>
            </div>

            <h2 className="type-title mt-8">
              {tx("about/AboutWhyImx#why", "Why")}
              <span className="block text-muted">{tx("about/AboutWhyImx#imx", "IMX?")}</span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {aboutWhyImx.description}
            </p>
          </div>

          {/* Right intro statement */}
          <div className="lg:pb-2">
            <div className="max-w-3xl">
              <span className="text-caption text-muted">
                {tx("about/AboutWhyImx#built-differently", "Built differently")}
              </span>

              <p className="mt-5 text-4xl font-medium">
                {tx("about/AboutWhyImx#different-disciplines", "Different disciplines.")}
                <br />
                <span className="text-muted">
                  {tx("about/AboutWhyImx#one-connected-direction", "One connected direction.")}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* =================================================
            INTERACTIVE SYSTEM
        ================================================== */}

        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-[0.42fr_1.58fr] lg:gap-8">
          {/* =================================================
              LEFT NAVIGATION
          ================================================== */}

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div
              className="overflow-hidden rounded-card border border-line bg-bg backdrop-blur-xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div>
                  <p className="text-caption text-muted">
                    {tx("about/AboutWhyImx#imx-principles", "IMX Principles")}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    {tx("about/AboutWhyImx#select-a-principle", "Select a principle")}
                  </p>
                </div>

                <span className="text-caption text-muted">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(aboutWhyImx.items.length).padStart(2, "0")}
                </span>
              </div>

              {/* Navigation */}
              <div data-tabs className="p-2">
                {aboutWhyImx.items.map((item, index) => {
                  const isActive = activeIndex === index;

                  return (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => handleSelect(index)}
                      aria-pressed={isActive}
                      className={` group relative flex w-full items-center gap-4 rounded-field px-4 py-4 text-left transition-all duration-300 ${
                          isActive
                            ? "bg-surface"
                            : "hover:bg-surface"
                        }
                      `}
                    >
                      {/* Active line */}
                      <span
                        className={` absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-brand transition-all duration-300 ${
                            isActive
                              ? "opacity-100"
                              : "opacity-0"
                          }
                        `}
                      />

                      {/* Number */}
                      <span
                        className={` flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-caption font-semibold transition-all duration-300 ${
                            isActive
                              ? "border-on-brand/30 bg-brand text-on-brand shadow-soft"
                              : "border-line bg-surface text-muted group-hover:border-muted group-hover:text-ink"
                          }
                        `}
                      >
                        {item.number}
                      </span>

                      {/* Title */}
                      <span
                        className={` flex-1 text-sm font-medium transition-colors duration-300 ${
                            isActive
                              ? "text-ink"
                              : "text-muted group-hover:text-ink"
                          }
                        `}
                      >
                        {item.title}
                      </span>

                      {/* Arrow */}
                      <ArrowRight
                        size={15}
                        className={` shrink-0 transition-all duration-300 ${
                            isActive
                              ? "translate-x-0 text-brand"
                              : "-translate-x-1 text-muted group-hover:translate-x-0 group-hover:text-ink"
                          }
                        `}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Bottom progress */}
              <div className="border-t border-line px-5 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-caption text-muted">
                    {tx("about/AboutWhyImx#progress", "Progress")}
                  </span>

                  <span className="text-caption text-muted">
                    {Math.round(
                      ((activeIndex + 1) /
                        aboutWhyImx.items.length) *
                        100,
                    )}
                    %
                  </span>
                </div>

                <div className="mt-3 h-px w-full bg-line">
                  <div
                    className="h-px bg-line transition-all duration-500"
                    style={{
                      width: `${
                        ((activeIndex + 1) /
                          aboutWhyImx.items.length) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              ACTIVE CONTENT
          ================================================== */}

          <div
            className="relative min-h-[430px] overflow-hidden rounded-card border border-line bg-bg shadow-soft"
          >
            {/* Internal grid */}
            

            {/* Olive glow */}
            

            {/* Decorative rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-100px] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-line"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-35px] top-1/2 h-[250px] w-[250px] -translate-y-1/2 rounded-full border border-dashed border-line"
            />

            {/* Content */}
            <div className="relative flex min-h-[430px] flex-col justify-between p-7 sm:p-10 lg:p-12">
              {/* Top */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                  <span className="text-caption text-muted">
                    {tx("about/AboutWhyImx#active-principle", "Active principle")}
                  </span>
                </div>

                <span className="text-caption text-muted">
                  {activeItem.number}
                </span>
              </div>

              {/* Main */}
              <div className="relative max-w-3xl py-12">
                {/* Giant active number */}
                

                <div className="relative">
                  <div
                    className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-field border border-line bg-surface"
                  >
                    <Check
                      size={17}
                      strokeWidth={1.8}
                      className="text-ink"
                    />
                  </div>

                  <h3
                    key={`title-${activeIndex}`}
                    className="type-headline max-w-2xl animate-[fadeUp_400ms_ease-out]"
                  >
                    {activeItem.title}
                  </h3>

                  <p
                    key={`description-${activeIndex}`}
                    className="mt-7 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8 animate-[fadeUp_450ms_ease-out]"
                  >
                    {activeItem.description}
                  </p>
                </div>
              </div>

              {/* Bottom */}
              <div className="relative flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <Check size={12} className="text-ink" />

                  <span className="text-caption text-muted">
                    {tx("about/AboutWhyImx#imx-principle", "IMX principle")}
                  </span>
                </div>

                {/* Mini indicators */}
                <div className="flex items-center gap-5">
                  {aboutWhyImx.items.map((item, index) => (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => handleSelect(index)}
                      aria-label={`View ${item.title}`}
                      className={`relative h-1.5 rounded-full transition-all duration-300 after:absolute after:-inset-x-2 after:-inset-y-4 after:content-[''] ${
                          activeIndex === index
                            ? "w-8 bg-muted"
                            : "w-1.5 bg-muted hover:bg-surface"
                        }
                      `}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            BOTTOM STATEMENT
        ================================================== */}

        <div className="mt-16 border-t border-line pt-8 sm:mt-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-caption text-muted">
                {tx("about/AboutWhyImx#our-direction", "Our direction")}
              </span>

              <p className="mt-4 max-w-4xl text-4xl font-medium">
                {tx("about/AboutWhyImx#different-disciplines-2", "Different disciplines.")}
                <span className="text-muted">
                  {" "}
                  {tx("about/AboutWhyImx#one-direction", "One direction.")}
                </span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="text-caption font-semibold text-muted">
                {tx("about/AboutWhyImx#imx-06-2", "IMX / 06")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          LOCAL ANIMATION
      ====================================================== */}

    </section>
  );
}