"use client";

import SmartImage from "@/components/images/SmartImage";
import type { ImageKey } from "@/lib/images";
import { useState } from "react";
import { testimonials } from "@/data/testimonials";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const current = testimonials[active];

  const previous = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  if (!testimonials.length) return null;

  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* =========================================================
          AMBIENT BACKGROUND
      ========================================================== */}

      

      

      {/* Technical grid */}
      

      {/* =========================================================
          CONTENT
      ========================================================== */}

      <div
        className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16"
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
                  {tx("home/TestimonialsSection#client-perspective", "Client perspective")}
                </p>
              </div>

              <p className="mt-3 max-w-[220px] text-caption leading-5 text-muted">
                {tx("home/TestimonialsSection#real-perspectives-from-the-people-and-te", "Real perspectives from the people and teams we have built with.")}
              </p>
            </div>
          </div>

          {/* Heading */}
          <div>
            <div className="flex items-end justify-between gap-6">
              <h2
                className="type-title max-w-5xl"
              >
                {tx("home/TestimonialsSection#built-together", "Built together.")}
                <span className="block text-muted">
                  {tx("home/TestimonialsSection#remembered-longer", "Remembered longer.")}
                </span>
              </h2>

              <span className="hidden shrink-0 pb-1 text-caption text-muted lg:block">
                {tx("home/TestimonialsSection#imx-trust-001", "IMX / TRUST / 001")}
              </span>
            </div>

            <div className="mt-6 flex items-center justify-between gap-5">
              <p className="max-w-xl text-sm leading-6 text-muted sm:text-sm">
                {tx("home/TestimonialsSection#every-project-is-a-collaboration-the-res", "Every project is a collaboration. The result is measured not only by what we build, but by how it feels to work together.")}
              </p>

              {/* Controls */}
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:border-muted hover:bg-brand hover:text-bg"
                >
                  <ArrowLeft size={15} />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:border-muted hover:bg-brand hover:text-bg"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =======================================================
            TESTIMONIAL EXPERIENCE
        ======================================================== */}

        <div className="mt-12 lg:mt-14">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
            {/* =================================================
                3D CLIENT CORE
            ================================================== */}

           <div className="relative hidden min-h-[330px] items-center justify-center lg:flex lg:min-h-[430px]">
              {/* Large faint number */}
              

              {/* Orbit */}
              <div
                aria-hidden="true"
                className="absolute h-[260px] w-[260px] rounded-full border border-line [transform:rotateX(68deg)rotateZ(-18deg)] sm:h-[310px] sm:w-[310px]"
              />

              <div
                aria-hidden="true"
                className="absolute h-[220px] w-[220px] rounded-full border border-line [transform:rotateY(64deg)rotateZ(22deg)] sm:h-[270px] sm:w-[270px]"
              />

              {/* Orbit points */}
              <span
                aria-hidden="true"
                className="absolute left-[calc(50%+125px)] top-[calc(50%-48px)] h-2 w-2 rounded-full bg-muted"
              />

              <span
                aria-hidden="true"
                className="absolute left-[calc(50%-142px)] top-[calc(50%+38px)] h-1.5 w-1.5 rounded-full bg-muted"
              />

              {/* 3D stage */}
              <div
                className="relative h-[210px] w-[210px] [perspective:900px] sm:h-[250px] sm:w-[250px]"
              >
                {/* Back depth */}
                <div
                  aria-hidden="true"
                  className="absolute inset-[18px] rounded-card border border-line bg-bg [transform:translateZ(-55px)rotateX(8deg)rotateY(-8deg)] blur-[1px]"
                />

                {/* Main 3D object */}
                <div
                  className="absolute inset-0 rounded-card border border-line bg-bg shadow-soft [transform-style:preserve-3d] [transform:rotateX(7deg)rotateY(-10deg)]"
                >
                  {/* Top plane */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 right-4 top-[-15px] h-4 rounded-t-field border border-line bg-bg [transform-origin:bottom] [transform:rotateX(90deg)]"
                  />

                  {/* Right plane */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 right-[-15px] top-4 w-4 rounded-r-field border border-line bg-bg [transform-origin:left] [transform:rotateY(90deg)]"
                  />

                  {/* Inner border */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-card border border-line"
                  />

                  {/* Center core */}
                  <div
                    className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg [transform:translateZ(35px)] sm:h-28 sm:w-28"
                  >
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface shadow-soft"
                    >
                      <Quote
                        size={18}
                        strokeWidth={1.5}
                        className="text-ink"
                      />
                    </div>
                  </div>

                  {/* Technical lines */}
                  <div className="absolute left-7 right-7 top-8 h-px bg-line" />
                  <div className="absolute bottom-8 left-7 right-7 h-px bg-line" />

                  <div className="absolute bottom-8 left-7 top-8 w-px bg-line" />
                  <div className="absolute bottom-8 right-7 top-8 w-px bg-line" />

                  {/* Core label */}
                  <span className="absolute left-8 top-12 text-caption text-muted">
                    {tx("home/TestimonialsSection#client-signal", "Client signal")}
                  </span>

                  <span className="absolute bottom-12 right-8 text-caption text-muted">
                    {String(active + 1).padStart(2, "0")} /{" "}
                    {String(testimonials.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Floating label */}
              <div
                className="absolute left-[8%] top-[15%] rounded-full border border-line bg-bg px-3 py-2 backdrop-blur-md sm:left-[10%]"
              >
                <span className="text-caption text-muted">
                  {tx("home/TestimonialsSection#perspective-real", "Perspective / Real")}
                </span>
              </div>

              <div
                className="absolute bottom-[13%] right-[4%] rounded-full border border-line bg-bg px-3 py-2 backdrop-blur-md"
              >
                <span className="text-caption text-muted">
                  {tx("home/TestimonialsSection#trust-signal", "Trust / Signal")}
                </span>
              </div>
            </div>

            {/* =================================================
                ACTIVE TESTIMONIAL
            ================================================== */}

            <div className="relative">
              {/* Quote card */}
              <article
                className="group relative overflow-hidden rounded-card border border-line bg-bg p-6 backdrop-blur-xl transition-all duration-500 sm:p-9 lg:p-12"
              >
                {/* Olive glow */}
                

                {/* Top line */}
                <div className="relative flex items-center justify-between">
                  <span className="text-caption text-muted">
                    {current.number}
                  </span>

                  <Quote
                    size={24}
                    strokeWidth={1}
                    className="text-ink"
                  />
                </div>

                {/* Quote */}
                <blockquote
                  className="relative mt-12 max-w-4xl text-2xl font-medium text-ink lg:text-4xl"
                >
                  “{current.quote}”
                </blockquote>

                {/* Client */}
                <div className="relative mt-12 flex items-end justify-between gap-6 border-t border-line pt-6">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0">
                      <SmartImage {...(current.image ? { src: current.image } : { slot: `testimonial${Number(current.number)}` as ImageKey })} fill alt="" reveal={false} sizes="48px" className="rounded-full" />
                    </div>
                    <div>
                    <p className="text-sm font-medium text-ink">
                      {current.name}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      {current.role} · {current.company}
                    </p>
                    </div>
                  </div>

                  <div className="hidden text-right sm:block">
                    <p className="text-caption text-muted">
                      {tx("home/TestimonialsSection#client-perspective-2", "Client perspective")}
                    </p>

                    <p className="mt-1 text-caption text-muted">
                      {tx("home/TestimonialsSection#imx-verified", "IMX / VERIFIED")}
                    </p>
                  </div>
                </div>

                {/* Bottom progress */}
                <div className="relative mt-7 flex gap-1.5">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`View testimonial ${index + 1}`}
                      className="group/dot h-1.5 flex-1 overflow-hidden rounded-full bg-line"
                    >
                      <span
                        className={` block h-full rounded-full transition-all duration-500 ${
                            index === active
                              ? "bg-brand"
                              : "bg-transparent group-hover/dot:bg-surface"
                          }
                        `}
                      />
                    </button>
                  ))}
                </div>
              </article>

              {/* Mini previous / next indicators */}
              <div className="mt-5 flex items-center justify-between px-1">
                <p className="text-caption text-muted">
                  {tx("home/TestimonialsSection#client-feedback", "Client feedback / ")}{String(active + 1).padStart(2, "0")}
                </p>

                <p className="text-caption text-muted">
                  {String(testimonials.length).padStart(2, "0")}{tx("home/TestimonialsSection#perspectives", " perspectives")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =======================================================
            BOTTOM
        ======================================================== */}

        <div className="mt-10 flex items-center justify-between border-t border-line pt-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <p className="text-caption text-muted">
              {tx("home/TestimonialsSection#digital-experiences-made-with-intent", "Digital experiences made with intent")}
            </p>
          </div>

          <span className="text-caption text-muted">
            {tx("home/TestimonialsSection#trust", "TRUST / ")}{String(testimonials.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
