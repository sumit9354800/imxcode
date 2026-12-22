"use client";

import { ArrowDownRight, Code2, Palette, Sparkles } from "lucide-react";
import { aboutWhoWeAre } from "@/data/about-who-we-are";
import { tx } from "@/lib/content/store";

const capabilityIcons = [Code2, Palette, Sparkles];

export default function AboutWhoWeAre() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* =====================================================
          AMBIENT BACKGROUND
      ====================================================== */}

      

      

      {/* =====================================================
          TECHNICAL GRID
      ====================================================== */}

      

      {/* =====================================================
          GIANT SECTION NUMBER
      ====================================================== */}

      

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="relative mx-auto max-w-[1600px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        {/* =====================================================
            TOP BAR
        ====================================================== */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="relative h-px w-10 overflow-hidden bg-line">
              <span className="absolute inset-y-0 left-0 w-1/2 bg-surface" />
            </span>

            <p className="text-caption font-semibold text-muted">
              {aboutWhoWeAre.eyebrow}
            </p>
          </div>

          <span className="text-caption text-muted">
            {tx("about/AboutWhoWeAre#imx-02", "IMX / 02")}
          </span>
        </div>

        {/* =====================================================
            MAIN INTRO
        ====================================================== */}

        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[0.55fr_1.45fr] lg:items-end lg:gap-12">
          {/* LEFT INFORMATION */}

          <div className="relative">
            {/* Technical marker */}

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center border border-line bg-surface shadow-soft rounded-field">
                <span className="h-2 w-2 rounded-full bg-muted" />
              </div>

              <span className="text-caption text-muted">
                {tx("about/AboutWhoWeAre#who-we-are", "Who we are")}
              </span>
            </div>

            <div className="border-l border-line pl-5">
              <p className="max-w-xs text-caption font-medium leading-6 text-muted">
                {tx("about/AboutWhoWeAre#technology", "Technology")}
                <br />
                {tx("about/AboutWhoWeAre#design", "Design")}
                <br />
                {tx("about/AboutWhoWeAre#creative", "Creative")}
                <br />
                <span className="text-muted">
                  {tx("about/AboutWhoWeAre#one-connected-team", "One connected team.")}
                </span>
              </p>
            </div>

            {/* Small system detail */}

            <div className="mt-7 flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface">
                <ArrowDownRight
                  size={13}
                  strokeWidth={1.5}
                  className="text-ink"
                />
              </span>

              <span className="text-caption text-muted">
                {tx("about/AboutWhoWeAre#what-defines-us", "What defines us")}
              </span>
            </div>
          </div>

          {/* MAIN STATEMENT */}

          <div>
            <div className="mb-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="text-caption text-muted">
                {tx("about/AboutWhoWeAre#digital-capability-system", "Digital capability system")}
              </span>
            </div>

            <h2 className="type-title max-w-5xl">
              {tx("about/AboutWhoWeAre#we-bring-different", "We bring different")}
              <span className="block">
                {tx("about/AboutWhoWeAre#disciplines-into-one", "disciplines into one")}{" "}
                <span className="relative inline-block text-muted">
                  {tx("about/AboutWhoWeAre#digital-team", "digital team.")}
                  <span className="absolute -bottom-1 left-0 h-px w-1/2 bg-line" />
                </span>
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-6 text-muted sm:text-sm sm:leading-7">
              {aboutWhoWeAre.description}
            </p>
          </div>
        </div>

        {/* =====================================================
            CAPABILITY SYSTEM
        ====================================================== */}

        <div className="relative mt-10 sm:mt-12 lg:mt-14">
          {/* Connection line */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16.666%] right-[16.666%] top-1/2 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
          />

          {/* Signal points */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[25%] top-[calc(50%-2px)] hidden h-1 w-1 rounded-full bg-muted lg:block"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[25%] top-[calc(50%-2px)] hidden h-1 w-1 rounded-full bg-muted lg:block"
          />

          {/* =================================================
              CAPABILITY CARDS
          ================================================== */}

          <div data-swipe className="grid gap-3 lg:grid-cols-3">
            {aboutWhoWeAre.capabilities.map((item, index) => {
              const Icon = capabilityIcons[index % capabilityIcons.length];

              return (
                <article
                  key={item.number}
                  className="group relative min-h-[250px] overflow-hidden rounded-card border border-line bg-surface p-5 shadow-soft backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-muted hover:shadow-soft sm:min-h-[265px] sm:p-6"
                >
                  {/* Olive glow */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-bg blur-3xl transition-all duration-500 group-hover:bg-bg"
                  />

                  {/* Background number */}

                  

                  {/* Top row */}

                  <div className="relative flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-field border border-line bg-bg shadow-soft transition-all duration-300 group-hover:border-muted group-hover:bg-bg"
                    >
                      <Icon
                        size={18}
                        strokeWidth={1.5}
                        className="text-ink transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <span className="text-caption text-muted">
                      0{index + 1} / 03
                    </span>
                  </div>

                  {/* Content */}

                  <div className="relative mt-9">
                    <h3 className="type-headline">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-md text-xs leading-5 text-muted">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom system bar */}

                  <div className="absolute bottom-0 left-0 right-0 border-t border-line px-5 py-3.5 sm:px-6">
                    <div className="flex items-center justify-between">
                      <span className="text-caption font-semibold text-muted">
                        {tx("about/AboutWhoWeAre#imx-capability", "IMX Capability")}
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-muted" />

                        <ArrowDownRight
                          size={13}
                          strokeWidth={1.5}
                          className="text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:text-ink"
                        />
                      </div>
                    </div>

                    {/* Progress line */}

                    <div className="mt-2.5 h-px w-full overflow-hidden bg-line">
                      <div
                        className="h-full w-0 bg-bg transition-all duration-500 group-hover:w-full"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            CLOSING STATEMENT
        ====================================================== */}

        <div className="relative mt-12 border-t border-line pt-8 sm:mt-14 sm:pt-9 lg:mt-16">
          <div className="grid gap-6 lg:grid-cols-[0.3fr_1fr] lg:gap-12">
            {/* Label */}

            <div className="flex items-start gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="text-caption font-semibold text-muted">
                {tx("about/AboutWhoWeAre#our-perspective", "Our perspective")}
              </span>
            </div>

            {/* Statement */}

            <div>
              <p className="max-w-5xl text-4xl font-medium">
                {aboutWhoWeAre.statement}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-10 bg-line" />

                <span className="text-caption text-muted">
                  {tx("about/AboutWhoWeAre#technology-design-creative", "Technology × Design × Creative")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            BOTTOM TECHNICAL METADATA
        ====================================================== */}

        <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
          <span className="text-caption text-muted">
            {tx("about/AboutWhoWeAre#imx-digital-studio", "IMX Digital Studio")}
          </span>

          <span className="text-caption text-muted">
            {tx("about/AboutWhoWeAre#about-02", "About / 02")}
          </span>
        </div>
      </div>
    </section>
  );
}