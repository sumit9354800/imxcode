"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Layers3,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";

import { pricingHero } from "@/data/pricing-hero";
import { tx } from "@/lib/content/store";

export default function PricingHero() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      setRotation({
        x: y * -7,
        y: x * 9,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100svh-80px)] max-lg:min-h-0 overflow-hidden bg-surface text-ink">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Large technical glow */}
      

      

      {/* Technical corner marks */}
      <div
        aria-hidden="true"
        className="absolute left-6 top-6 hidden h-12 w-12 border-l border-t border-line sm:block"
      />

      <div
        aria-hidden="true"
        className="absolute right-6 top-6 hidden h-12 w-12 border-r border-t border-line sm:block"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-6 left-6 hidden h-12 w-12 border-b border-l border-line sm:block"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-6 right-6 hidden h-12 w-12 border-b border-r border-line sm:block"
      />

      {/* =========================================================
          MAIN WRAPPER
      ========================================================= */}

      <div className="relative mx-auto flex min-h-[calc(100svh-80px)] max-w-7xl flex-col justify-between px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {/* TOP */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <span className="text-xs font-semibold text-muted">
              {pricingHero.eyebrow}
            </span>
          </div>

          <span className="hidden text-xs text-muted sm:block">
            {tx("pricing/PricingHero#imx-pricing-system", "IMX / Pricing System")}
          </span>
        </div>

        {/* =======================================================
            MAIN
        ======================================================= */}

        <div className="grid items-center gap-12 py-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-6">
          {/* =====================================================
              COPY
          ===================================================== */}

          <div className="relative z-10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center border border-line bg-bg rounded-field">
                <Layers3
                  className="h-3.5 w-3.5 text-ink"
                  strokeWidth={1.5}
                />
              </div>

              <span className="text-caption text-muted">
                {tx("pricing/PricingHero#flexible-architecture", "Flexible architecture")}
              </span>
            </div>

            <h1 className="type-large-title max-w-4xl">
              {pricingHero.title}
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-muted sm:text-base">
              {pricingHero.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Link
                href={pricingHero.primaryAction.href}
                className="group inline-flex items-center gap-3 bg-brand px-5 py-3.5 text-sm font-medium text-on-brand transition-all duration-300 hover:-translate-y-1 hover:bg-brand rounded-full"
              >
                {pricingHero.primaryAction.label}

                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>

              <Link
                href={pricingHero.secondaryAction.href}
                className="group inline-flex items-center gap-3 border border-line px-5 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:-translate-y-1 hover:border-muted hover:text-brand rounded-full"
              >
                {pricingHero.secondaryAction.label}

                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>

          {/* =====================================================
              3D PRICING SYSTEM
          ===================================================== */}

          <div className="max-lg:hidden relative mx-auto flex h-[430px] w-full max-w-[560px] items-center justify-center sm:h-[500px] lg:h-[540px]">
            {/* Orbit */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-[470px] sm:w-[470px]"
            />

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-[350px] sm:w-[350px]"
            />

            {/* Orbiting points */}
            <span className="absolute left-[8%] top-[30%] h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="absolute right-[10%] top-[23%] h-1 w-1 rounded-full bg-muted" />

            <span className="absolute bottom-[22%] right-[14%] h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="absolute bottom-[16%] left-[20%] h-1 w-1 rounded-full bg-muted" />

            {/* =================================================
                3D SCENE
            ================================================= */}

            <div
              className="relative h-[260px] w-[300px] sm:h-[310px] sm:w-[360px]"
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
                    rotateZ(-2deg)
                  `,
                }}
              >
                {/* =============================================
                    BACK DEPTH CARD
                ============================================= */}

                <div
                  className="absolute inset-[8%] border border-line bg-bg"
                  style={{
                    transform:
                      "translateZ(-80px) translateX(32px) translateY(25px) rotateZ(3deg)",
                  }}
                />

                {/* =============================================
                    MIDDLE DEPTH CARD
                ============================================= */}

                <div
                  className="absolute inset-[4%] border border-line bg-bg"
                  style={{
                    transform:
                      "translateZ(-40px) translateX(17px) translateY(13px)",
                  }}
                />

                {/* =============================================
                    MAIN CARD
                ============================================= */}

                <div
                  className="absolute inset-0 rounded-card border border-line bg-bg shadow-soft"
                  style={{
                    transform: "translateZ(30px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* top accent */}
                  <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />

                  {/* inner frame */}
                  <div className="absolute inset-4 border border-line" />

                  {/* Header */}
                  <div className="relative z-10 flex items-center justify-between border-b border-line px-7 py-5 sm:px-9">
                    <div>
                      <span className="text-caption text-muted">
                        {tx("pricing/PricingHero#imx-system", "IMX / SYSTEM")}
                      </span>

                      <p className="mt-1 text-xs font-medium text-ink">
                        {tx("pricing/PricingHero#project-scope", "Project Scope")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                      <span className="text-caption text-muted">
                        {tx("pricing/PricingHero#active", "Active")}
                      </span>
                    </div>
                  </div>

                  {/* Scope */}
                  <div className="relative z-10 px-7 py-6 sm:px-9">
                    <div className="mb-5 flex items-end justify-between">
                      <div>
                        <span className="text-caption text-muted">
                          {tx("pricing/PricingHero#architecture", "Architecture")}
                        </span>

                        <p className="type-headline mt-1">
                          {tx("pricing/PricingHero#scope-based", "Scope-based")}
                        </p>
                      </div>

                      <span className="text-4xl font-semibold text-muted">
                        ∞
                      </span>
                    </div>

                    {/* Progress */}
                    <div className="relative h-1 bg-line">
                      <div className="absolute left-0 top-0 h-full w-[72%] bg-ink" />

                      <div className="absolute left-[72%] top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-muted" />
                    </div>

                    <div className="mt-2 flex justify-between text-caption text-muted">
                      <span>{tx("pricing/PricingHero#requirements", "Requirements")}</span>
                      <span>{tx("pricing/PricingHero#solution", "Solution")}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="relative z-10 border-t border-line px-7 py-3 sm:px-9">
                    {pricingHero.highlights
                      .slice(0, 3)
                      .map((highlight, index) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-3 border-b border-line py-3 last:border-b-0"
                        >
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center border border-line bg-bg rounded-field">
                            <Check
                              className="h-3 w-3 text-ink"
                              strokeWidth={1.8}
                            />
                          </div>

                          <span className="flex-1 text-caption text-muted">
                            {highlight}
                          </span>

                          <span className="text-caption text-muted">
                            0{index + 1}
                          </span>
                        </div>
                      ))}
                  </div>

                  {/* Bottom */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-line px-7 py-4 sm:px-9">
                    <span className="text-caption text-muted">
                      {tx("pricing/PricingHero#transparent", "Transparent")}
                    </span>

                    <span className="text-caption text-muted">
                      {tx("pricing/PricingHero#flexible", "Flexible")}
                    </span>

                    <span className="text-caption text-muted">
                      {tx("pricing/PricingHero#purposeful", "Purposeful")}
                    </span>
                  </div>
                </div>

                {/* =============================================
                    RIGHT 3D SIDE
                ============================================= */}

                <div
                  className="absolute right-[-45px] top-[28px] h-[calc(100%-56px)] w-[45px] origin-left border border-line bg-bg rounded-card"
                  style={{
                    transform: "rotateY(90deg)",
                  }}
                >
                  <div className="flex h-full flex-col items-center justify-between py-5">
                    <span className="text-caption text-muted [writing-mode:vertical-rl]">
                      {tx("pricing/PricingHero#pricing", "PRICING")}
                    </span>

                    <span className="h-12 w-px bg-line" />

                    <span className="text-caption text-muted [writing-mode:vertical-rl]">
                      {tx("pricing/PricingHero#imx", "IMX")}
                    </span>
                  </div>
                </div>

                {/* =============================================
                    TOP 3D SIDE
                ============================================= */}

                <div
                  className="absolute left-[45px] right-[45px] top-[-27px] h-[27px] origin-bottom border border-line bg-bg rounded-card"
                  style={{
                    transform: "rotateX(90deg)",
                  }}
                >
                  <div className="flex h-full items-center justify-center gap-3">
                    <Sparkles className="h-3 w-3 text-ink" />

                    <span className="text-caption text-muted">
                      {tx("pricing/PricingHero#built-around-requirements", "Built around requirements")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                FLOATING TAGS
            ================================================= */}

            <div className="absolute left-[3%] top-[17%] hidden border border-line bg-bg px-3 py-2 backdrop-blur-md sm:block rounded-full">
              <span className="text-caption text-muted">
                {tx("pricing/PricingHero#requirement", "Requirement")}
              </span>

              <div className="mt-1 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption text-ink">
                  {tx("pricing/PricingHero#defined", "Defined")}
                </span>
              </div>
            </div>

            <div className="absolute bottom-[15%] right-[1%] hidden border border-line bg-bg px-3 py-2 backdrop-blur-md sm:block rounded-full">
              <span className="text-caption text-muted">
                {tx("pricing/PricingHero#solution-2", "Solution")}
              </span>

              <div className="mt-1 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption text-ink">
                  {tx("pricing/PricingHero#tailored", "Tailored")}
                </span>
              </div>
            </div>

            {/* Floating infinity */}
            <div className="absolute right-[7%] top-[8%] text-4xl font-light text-line">
              ∞
            </div>

            {/* Technical coordinates */}
            <div className="absolute bottom-[7%] left-[5%] text-caption text-muted">
              26.9124° N / 75.7873° E
            </div>
          </div>
        </div>

        {/* =======================================================
            BOTTOM
        ======================================================= */}

        <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-caption text-muted">
            {tx("pricing/PricingHero#technology-design-creative", "Technology · Design · Creative")}
          </span>

          <div className="flex items-center gap-4">
            <span className="h-px w-8 bg-line" />

            <span className="text-caption text-muted">
              {tx("pricing/PricingHero#transparent-flexible-purposeful", "Transparent · Flexible · Purposeful")}
            </span>
          </div>
        </div>
      </div>

      {/* =========================================================
          ANIMATION
      ========================================================= */}

    </section>
  );
}