"use client";


import { tx } from "@/lib/content/store";
const trustItems = [
  "Education",
  "Business",
  "Technology",
  "Digital Commerce",
];

export default function TrustSection() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-surface text-ink">
      {/* =========================================================
          AMBIENT LIGHT
      ========================================================== */}

      

      

      {/* Technical grid */}
      

      {/* =========================================================
          CONTENT
      ========================================================== */}

      <div
        className="relative mx-auto max-w-[1500px] px-5 py-10 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16"
      >
        {/* =======================================================
            HEADER
        ======================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.45fr_1.55fr] lg:gap-14">
          {/* Meta */}
          <div className="flex items-start gap-3">
            <span className="mt-[6px] h-px w-8 bg-line" />

            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute h-2 w-2 animate-ping rounded-full bg-muted" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-muted" />
                </span>

                <p className="text-caption font-medium text-muted">
                  {tx("home/TrustSection#selected-work", "Selected Work")}
                </p>
              </div>

              <p className="mt-3 max-w-[210px] text-caption leading-5 text-muted">
                {tx("home/TrustSection#digital-experiences-built-for-teams-shap", "Digital experiences built for teams shaping what comes next.")}
              </p>
            </div>
          </div>

          {/* Heading */}
          <div>
            <div className="flex items-end justify-between gap-6">
              <h2
                className="type-title max-w-5xl"
              >
                {tx("home/TrustSection#trusted-by-teams", "Trusted by teams")}
                <span className="block text-muted">
                  {tx("home/TrustSection#building-what-comes-next", "building what comes next.")}
                </span>
              </h2>

              <span className="hidden shrink-0 pb-1 text-caption text-muted lg:block">
                {tx("home/TrustSection#imx-trust-001", "IMX / TRUST / 001")}
              </span>
            </div>

            <div className="mt-6 flex items-end justify-between gap-6">
              <p className="max-w-xl text-sm leading-6 text-muted sm:text-sm sm:leading-6">
                {tx("home/TrustSection#we-work-with-businesses-and-organization", "We work with businesses and organizations to create digital products, experiences and identities designed to last.")}
              </p>

              <span className="hidden text-caption text-muted sm:block">
                {tx("home/TrustSection#04-sectors", "04 SECTORS")}
              </span>
            </div>
          </div>
        </div>

        {/* =======================================================
            TRUST NETWORK
        ======================================================== */}

        <div className="relative mt-7 sm:mt-14 lg:mt-16">
          {/* Central connection line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[8%] right-[8%] top-1/2 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
          />

          {/* Moving signal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[8%] top-1/2 hidden h-px w-24 bg-gradient-to-r from-transparent via-line to-transparent lg:block motion-safe:animate-[trustSignal_4s_linear_infinite]"
          />

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {trustItems.map((item, index) => (
              <div
                key={item}
                className="group relative"
              >
                <div
                  className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-card border border-line bg-bg p-4 backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-muted hover:bg-bg hover:shadow-soft sm:min-h-[190px] sm:p-6"
                >
                  {/* Inner glow */}
                  

                  {/* Top technical line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent transition-all duration-500 group-hover:via-line"
                  />

                  {/* =================================================
                      TOP
                  ================================================== */}

                  <div className="relative flex items-center justify-between">
                    <span
                      className="text-caption text-muted"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-xs text-muted transition-all duration-500 group-hover:rotate-45 group-hover:border-muted group-hover:bg-ink group-hover:text-bg"
                    >
                      ↗
                    </span>
                  </div>

                  {/* =================================================
                      CENTER VISUAL
                  ================================================== */}

                  <div className="relative mt-4 sm:mt-8">
                    <div
                      className="relative hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-surface transition-all duration-500 group-hover:border-muted group-hover:shadow-soft sm:flex"
                    >
                      {/* Core */}
                      <span
                        className="h-2 w-2 rounded-full bg-muted transition-transform duration-500 group-hover:scale-150"
                      />

                      {/* Orbit */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-1 rounded-full border border-dashed border-line transition-transform duration-700 group-hover:rotate-180"
                      />
                    </div>

                    {/* Title */}
                    <h3
                      className="type-headline text-ink sm:mt-5 transition-colors duration-300"
                    >
                      {item}
                    </h3>
                  </div>

                  {/* =================================================
                      FOOTER
                  ================================================== */}

                  <div className="relative mt-auto pt-4 sm:pt-6">
                    <div className="flex items-center justify-between">
                      <span className="text-caption text-muted">
                        {tx("home/TrustSection#sector", "Sector / ")}{String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-caption text-muted">
                        {tx("home/TrustSection#imx", "IMX")}
                      </span>
                    </div>

                    <div className="mt-3 h-px w-full overflow-hidden bg-line">
                      <div
                        className="h-full w-[14%] bg-muted transition-all duration-700 group-hover:w-full group-hover:bg-ink"
                      />
                    </div>
                  </div>

                  {/* Corner detail */}
                  <div
                    aria-hidden="true"
                    className="absolute right-0 top-0 h-9 w-9 overflow-hidden"
                  >
                    <div
                      className="absolute -right-5 -top-5 h-10 w-10 rounded-full border border-line transition-all duration-500 group-hover:border-muted"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =======================================================
            BOTTOM META
        ======================================================== */}

        <div
          className="mt-7 flex items-center justify-between border-t border-line pt-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="text-caption text-muted">
              {tx("home/TrustSection#built-across-industries", "Built across industries")}
            </span>
          </div>

          <span className="text-caption text-muted">
            01 — 04
          </span>
        </div>
      </div>

      {/* =========================================================
          ANIMATION
      ========================================================== */}

    </section>
  );
}