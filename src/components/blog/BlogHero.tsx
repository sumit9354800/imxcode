"use client";

import { ArrowDown, ArrowUpRight, BookOpen, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { blogHero } from "@/data/blog-hero";
import { tx } from "@/lib/content/store";

export default function BlogHero() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      setRotation({
        x: y * -6,
        y: x * 8,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100svh-80px)] max-lg:min-h-0 overflow-hidden bg-surface text-ink">
      {/* =====================================================
          BACKGROUND GRID
      ===================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Large accent glow */}
      

      

      {/* Technical lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-0 hidden h-full w-px bg-line lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-0 hidden h-full w-px bg-line lg:block"
      />

      {/* =====================================================
          MAIN
      ===================================================== */}

      <div className="relative mx-auto flex min-h-[calc(100svh-80px)] max-w-7xl flex-col justify-between px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {/* TOP */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <p className="text-xs font-semibold text-muted">
              {blogHero.eyebrow}
            </p>
          </div>

          <span className="hidden text-caption text-muted sm:block">
            {tx("blog/BlogHero#imx-journal", "IMX / Journal")}
          </span>
        </div>

        {/* =====================================================
            CONTENT
        ===================================================== */}

        <div className="grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:py-8">
          {/* ===================================================
              LEFT COPY
          =================================================== */}

          <div className="relative z-10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center border border-line bg-bg rounded-field">
                <BookOpen
                  className="h-3.5 w-3.5 text-ink"
                  strokeWidth={1.5}
                />
              </div>

              <span className="text-caption text-muted">
                {tx("blog/BlogHero#ideas-research-perspective", "Ideas · Research · Perspective")}
              </span>
            </div>

            <h1 className="type-large-title max-w-4xl">
              {blogHero.title}
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-7 text-muted sm:text-base md:text-lg md:leading-8">
              {blogHero.description}
            </p>

            {/* Topics */}
            <div className="mt-8 flex max-w-2xl flex-wrap gap-2.5">
              {blogHero.highlights.map((item, index) => (
                <span
                  key={item}
                  className="group inline-flex items-center gap-2 border border-line bg-bg px-3.5 py-2 text-caption text-muted transition-all duration-300 hover:border-muted hover:text-ink rounded-full"
                >
                  <span className="h-1 w-1 rounded-full bg-muted transition-transform duration-300 group-hover:scale-150" />

                  {item}

                  <span className="ml-1 text-muted">
                    0{index + 1}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* ===================================================
              3D JOURNAL MODEL
          =================================================== */}

          <div className="max-lg:hidden relative mx-auto flex h-[390px] w-full max-w-[520px] items-center justify-center sm:h-[470px] lg:h-[520px]">
            {/* Orbit */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-[430px] sm:w-[430px]"
            />

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-[330px] sm:w-[330px]"
            />

            {/* Orbit dots */}
            <span className="absolute left-[8%] top-[30%] h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="absolute right-[12%] top-[21%] h-1 w-1 rounded-full bg-muted" />

            <span className="absolute bottom-[20%] right-[15%] h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="absolute bottom-[12%] left-[17%] h-1 w-1 rounded-full bg-muted" />

            {/* =================================================
                3D SCENE
            ================================================= */}

            <div
              className="relative h-[260px] w-[270px] sm:h-[315px] sm:w-[330px]"
              style={{
                perspective: "1100px",
              }}
            >
              <div
                className="relative h-full w-full transition-transform duration-300 ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `
                    rotateX(${rotation.x}deg)
                    rotateY(${rotation.y}deg)
                    rotateZ(-4deg)
                  `,
                }}
              >
                {/* =========================================
                    BACK PAGE
                ========================================= */}

                <div
                  className="absolute inset-[7%] border border-line bg-bg"
                  style={{
                    transform:
                      "translateZ(-90px) translateX(38px) translateY(22px) rotateZ(5deg)",
                  }}
                >
                  <div className="absolute right-5 top-5 h-10 w-10 border border-line rounded-field" />
                </div>

                {/* =========================================
                    MIDDLE PAGE
                ========================================= */}

                <div
                  className="absolute inset-[4%] border border-line bg-bg"
                  style={{
                    transform:
                      "translateZ(-45px) translateX(18px) translateY(11px) rotateZ(2deg)",
                  }}
                >
                  <div className="absolute bottom-7 left-7 h-px w-20 bg-line" />

                  <div className="absolute bottom-4 left-7 h-px w-12 bg-line" />
                </div>

                {/* =========================================
                    MAIN JOURNAL
                ========================================= */}

                <div
                  className="absolute inset-0 rounded-card border border-line bg-bg shadow-soft"
                  style={{
                    transform: "translateZ(30px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Olive top edge */}
                  <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />

                  {/* Inner frame */}
                  <div className="absolute inset-4 border border-line" />

                  {/* Header */}
                  <div className="relative z-10 flex items-center justify-between border-b border-line px-6 py-5 sm:px-8">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                      <span className="text-caption text-muted">
                        {tx("blog/BlogHero#featured-journal", "Featured Journal")}
                      </span>
                    </div>

                    <span className="text-caption text-muted">
                      001
                    </span>
                  </div>

                  {/* Editorial area */}
                  <div className="relative z-10 px-6 py-7 sm:px-8">
                    <span className="text-caption text-muted">
                      {tx("blog/BlogHero#perspective", "Perspective")}
                    </span>

                    <div className="mt-4 space-y-2">
                      <div className="h-2.5 w-[82%] bg-bg" />
                      <div className="h-2.5 w-[65%] bg-bg" />
                      <div className="h-2.5 w-[74%] bg-bg" />
                    </div>

                    {/* Text lines */}
                    <div className="mt-8 space-y-2">
                      <div className="h-px w-full bg-line" />
                      <div className="h-px w-[88%] bg-line" />
                      <div className="h-px w-[72%] bg-line" />
                      <div className="h-px w-[82%] bg-line" />
                    </div>

                    {/* Graphic */}
                    <div className="mt-7 grid grid-cols-3 gap-2">
                      <div className="h-14 border border-line bg-bg rounded-card">
                        <div className="m-2 h-1.5 w-1.5 rounded-full bg-muted" />
                      </div>

                      <div className="h-14 border border-line">
                        <div className="mt-7 h-px w-full bg-line" />
                      </div>

                      <div className="h-14 border border-line">
                        <div className="m-2 ml-auto h-5 w-5 border border-line rounded-field" />
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-line px-6 py-4 sm:px-8">
                    <span className="text-caption text-muted">
                      {tx("blog/BlogHero#imx-insights", "IMX / Insights")}
                    </span>

                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* =========================================
                    RIGHT 3D EDGE
                ========================================= */}

                <div
                  className="absolute right-[-32px] top-[25px] h-[calc(100%-50px)] w-[32px] origin-left border border-line bg-bg rounded-card"
                  style={{
                    transform: "rotateY(90deg)",
                  }}
                >
                  <div className="flex h-full items-center justify-center">
                    <span className="text-caption text-muted [writing-mode:vertical-rl]">
                      {tx("blog/BlogHero#journal", "JOURNAL")}
                    </span>
                  </div>
                </div>

                {/* =========================================
                    TOP 3D EDGE
                ========================================= */}

                <div
                  className="absolute left-[32px] right-[32px] top-[-22px] h-[22px] origin-bottom border border-line bg-bg rounded-card"
                  style={{
                    transform: "rotateX(90deg)",
                  }}
                >
                  <div className="flex h-full items-center justify-center">
                    <span className="text-caption text-muted">
                      {tx("blog/BlogHero#knowledge-system", "Knowledge System")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                FLOATING LABELS
            ================================================= */}

            <div className="absolute left-[0%] top-[18%] hidden border border-line bg-bg px-3 py-2 backdrop-blur-md sm:block rounded-full">
              <span className="text-caption text-muted">
                {tx("blog/BlogHero#latest", "Latest")}
              </span>

              <div className="mt-1 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption text-muted">
                  {tx("blog/BlogHero#research", "Research")}
                </span>
              </div>
            </div>

            <div className="absolute bottom-[15%] right-[0%] hidden border border-line bg-bg px-3 py-2 backdrop-blur-md sm:block rounded-full">
              <span className="text-caption text-muted">
                {tx("blog/BlogHero#format", "Format")}
              </span>

              <div className="mt-1 flex items-center gap-2">
                <Sparkles
                  className="h-2.5 w-2.5 text-ink"
                  strokeWidth={1.5}
                />

                <span className="text-caption text-muted">
                  {tx("blog/BlogHero#editorial", "Editorial")}
                </span>
              </div>
            </div>

            {/* Big background number */}
            <span className="absolute right-[4%] top-[7%] select-none text-[110px] font-semibold text-line sm:text-[150px]">
              01
            </span>

            {/* Coordinate */}
            <span className="absolute bottom-[7%] left-[5%] text-caption text-muted">
              {tx("blog/BlogHero#knowledge-01", "Knowledge / 01")}
            </span>
          </div>
        </div>

        {/* =====================================================
            BOTTOM
        ===================================================== */}

        <div className="flex items-center justify-between border-t border-line pt-5">
          <div className="flex items-center gap-3 text-caption text-muted">
            <ArrowDown
              size={14}
              strokeWidth={1.4}
              className="text-ink"
            />

            {tx("blog/BlogHero#explore-the-journal", "Explore the journal")}
          </div>

          <span className="hidden text-caption text-muted sm:block">
            {tx("blog/BlogHero#technology-design-culture", "Technology · Design · Culture")}
          </span>
        </div>
      </div>

      {/* =====================================================
          ANIMATIONS
      ===================================================== */}

      <style jsx>{`
        @keyframes blogFloat {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes blogPulse {
          0%,
          100% {
            opacity: 0.35;
          }

          50% {
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: no-preference) {
          .blog-float {
            animation: blogFloat 5s ease-in-out infinite;
          }

          .blog-pulse {
            animation: blogPulse 2.5s ease-in-out infinite;
          }
        }
      `}</style>
    </section>
  );
}