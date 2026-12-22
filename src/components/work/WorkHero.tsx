import Link from "next/link";
import { tx } from "@/lib/content/store";

export default function WorkHero() {
  return (
    <section className="relative min-h-[calc(100svh-76px)] max-lg:min-h-0 overflow-hidden bg-surface text-ink">
      {/* =========================================================
          AMBIENT LIGHT
      ========================================================= */}

      

      

      {/* =========================================================
          GRID
      ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Grid glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 75% 45%, var(--border), transparent 32%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1600px] flex-col px-6 pb-8 pt-10 sm:px-8 lg:px-12 xl:px-16">
        {/* =======================================================
            TOP
        ======================================================= */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-line" />

            <p className="text-caption font-medium text-muted sm:text-xs">
              {tx("work/WorkHero#selected-work", "Selected Work")}
            </p>
          </div>

          <p className="hidden text-caption text-muted sm:block">
            {tx("work/WorkHero#imx-2026", "IMX / 2026")}
          </p>
        </div>

        {/* =======================================================
            MAIN
        ======================================================= */}

        <div className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:py-12">
          {/* LEFT */}
          <div className="relative z-10">
            <h1 className="type-large-title max-w-6xl">
              {tx("work/WorkHero#work-that", "Work that")}
              <span className="block text-muted">
                {tx("work/WorkHero#moves", "moves")}
              </span>
              <span className="block">
                {tx("work/WorkHero#businesses", "businesses.")}
              </span>
            </h1>

            <p className="mt-10 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {tx("work/WorkHero#we-build-digital-experiences-across-tech", "We build digital experiences across technology, design, branding and creative production — turning ideas into work that people remember.")}
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#featured-work"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-brand px-6 text-sm font-medium !text-on-brand transition-all duration-300 hover:bg-ink hover:!text-bg"
              >
                {tx("work/WorkHero#explore-our-work", "Explore our work")}

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-1"
                >
                  ↓
                </span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-full border border-line px-6 text-sm font-medium !text-ink transition-all duration-300 hover:border-muted hover:bg-brand"
              >
                {tx("work/WorkHero#start-a-project", "Start a project")}
              </Link>
            </div>
          </div>

          {/* =====================================================
              RIGHT — 3D OBJECT
          ===================================================== */}

          <div className="max-lg:hidden relative flex min-h-[420px] items-center justify-center lg:min-h-[560px]">
            {/* Outer ring */}
            <div
              aria-hidden="true"
              className="absolute h-[300px] w-[300px] rounded-full border border-line sm:h-[400px] sm:w-[400px]"
            />

            <div
              aria-hidden="true"
              className="absolute h-[360px] w-[360px] rounded-full border border-line sm:h-[480px] sm:w-[480px]"
            />

            {/* Orbit */}
            <div
              aria-hidden="true"
              className="absolute h-[330px] w-[330px] rounded-full border border-line [transform:rotateX(65deg)_rotateZ(-20deg)] sm:h-[440px] sm:w-[440px]"
            />

            {/* Orbit dot */}
            <div
              aria-hidden="true"
              className="absolute h-[330px] w-[330px] animate-[spin_12s_linear_infinite] sm:h-[440px] sm:w-[440px]"
            >
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-muted" />
            </div>

            {/* 3D sphere */}
            <div
              aria-hidden="true"
              className="relative h-[220px] w-[220px] rounded-full sm:h-[290px] sm:w-[290px]"
              style={{
                background:
                  "radial-gradient(circle at 32% 25%, var(--bg) 0%, var(--surface) 35%, var(--border) 75%, var(--muted) 130%)",
                boxShadow:
                  "var(--shadow)",
              }}
            >
              {/* Surface highlight */}
              <div
                className="absolute left-[18%] top-[14%] h-[25%] w-[35%] rounded-full bg-bg blur-xl"
                aria-hidden="true"
              />

              {/* Inner ring */}
              <div
                className="absolute inset-[16%] rounded-full border border-line"
                aria-hidden="true"
              />

              {/* Core */}
              <div
                className="absolute left-1/2 top-1/2 h-[35%] w-[35%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bg blur-[2px]"
                aria-hidden="true"
              />
            </div>

            {/* Floating labels */}
            <div className="absolute left-[4%] top-[20%] rounded-full border border-line bg-bg px-4 py-2 backdrop-blur-md">
              <span className="text-caption text-muted">
                {tx("work/WorkHero#digital", "Digital")}
              </span>
            </div>

            <div className="absolute bottom-[17%] right-[2%] rounded-full border border-line bg-bg px-4 py-2 backdrop-blur-md">
              <span className="text-caption text-muted">
                {tx("work/WorkHero#creative", "Creative")}
              </span>
            </div>
          </div>
        </div>

        {/* =======================================================
            BOTTOM METADATA
        ======================================================= */}

        <div className="grid gap-5 border-t border-line pt-5 sm:grid-cols-3">
          <div>
            <p className="text-caption font-medium text-muted">
              {tx("work/WorkHero#focus", "Focus")}
            </p>

            <p className="mt-2 text-sm text-ink">
              {tx("work/WorkHero#technology-design-creative", "Technology · Design · Creative")}
            </p>
          </div>

          <div>
            <p className="text-caption font-medium text-muted">
              {tx("work/WorkHero#capabilities", "Capabilities")}
            </p>

            <p className="mt-2 text-sm text-ink">
              {tx("work/WorkHero#digital-products-and-experiences", "Digital Products & Experiences")}
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-caption font-medium text-muted">
              {tx("work/WorkHero#studio", "Studio")}
            </p>

            <p className="mt-2 text-sm text-ink">
              {tx("work/WorkHero#imx-digital-studio", "IMX Digital Studio")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}