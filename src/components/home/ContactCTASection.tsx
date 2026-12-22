
"use client";

import PhotoSection from "@/components/images/PhotoSection";
import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { contactCTA } from "@/data/contact";
import { tx } from "@/lib/content/store";

export default function ContactCTASection() {
  return (
    <PhotoSection slot="ctaHome" className="relative overflow-hidden bg-surface text-ink">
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
            TOP META
        ======================================================== */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <p className="text-caption font-medium text-muted">
              {contactCTA.eyebrow}
            </p>
          </div>

          <span className="hidden text-caption text-muted sm:block">
            {tx("home/ContactCTASection#imx-contact-001", "IMX / CONTACT / 001")}
          </span>
        </div>

        {/* =======================================================
            MAIN SYSTEM
        ======================================================== */}

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* =================================================
              COPY
          ================================================== */}

          <div>
            <h2
              className="type-title max-w-4xl text-ink"
            >
              {contactCTA.title}
            </h2>

            <p
              className="mt-8 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
            >
              {contactCTA.description}
            </p>

            {/* Actions */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {/* Primary */}
              <Link
                href={contactCTA.primaryHref}
                className="group inline-flex h-12 w-fit items-center gap-4 rounded-full bg-brand px-6 text-sm font-medium !text-on-brand shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:!text-bg"
              >
                <span className="!text-on-brand transition-colors duration-300">
                  {contactCTA.primaryLabel}
                </span>

                <ArrowUpRight
                  size={16}
                  className="!text-on-brand transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              {/* Secondary */}
              <Link
                href={contactCTA.secondaryHref}
                className="group inline-flex h-12 w-fit items-center gap-3 rounded-full border border-line px-6 text-sm font-medium !text-ink transition-all duration-300 hover:border-muted hover:bg-brand"
              >
                <span className="!text-ink">
                  {contactCTA.secondaryLabel}
                </span>

                <MoveUpRight
                  size={14}
                  className="text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                />
              </Link>
            </div>
          </div>

          {/* =================================================
              3D PROJECT LAUNCH CORE
          ================================================== */}

          <div className="photo-hide relative max-lg:hidden flex min-h-[350px] items-center justify-center sm:min-h-[420px]">
            {/* Faint giant number */}
            

            {/* Outer orbit */}
            <div
              aria-hidden="true"
              className="absolute h-[280px] w-[280px] rounded-full border border-line [transform:rotateX(68deg)rotateZ(-18deg)] sm:h-[340px] sm:w-[340px]"
            />

            {/* Olive orbit */}
            <div
              aria-hidden="true"
              className="absolute h-[235px] w-[235px] rounded-full border border-line [transform:rotateY(62deg)rotateZ(22deg)] sm:h-[285px] sm:w-[285px]"
            />

            {/* Dashed orbit */}
            <div
              aria-hidden="true"
              className="absolute h-[190px] w-[190px] rounded-full border border-dashed border-line [transform:rotateX(62deg)rotateY(15deg)] sm:h-[230px] sm:w-[230px]"
            />

            {/* Orbit points */}
            <span
              aria-hidden="true"
              className="absolute left-[calc(50%+135px)] top-[calc(50%-55px)] h-2 w-2 rounded-full bg-muted sm:left-[calc(50%+165px)]"
            />

            <span
              aria-hidden="true"
              className="absolute left-[calc(50%-140px)] top-[calc(50%+65px)] h-1.5 w-1.5 rounded-full bg-muted sm:left-[calc(50%-165px)]"
            />

            {/* =================================================
                3D OBJECT
            ================================================== */}

            <div
              className="relative h-[190px] w-[190px] [perspective:1000px] sm:h-[230px] sm:w-[230px]"
            >
              {/* Back depth */}
              <div
                aria-hidden="true"
                className="absolute inset-[20px] rounded-card border border-line bg-bg shadow-soft [transform:translateZ(-70px)rotateX(8deg)rotateY(-8deg)]"
              />

              {/* Middle depth */}
              <div
                aria-hidden="true"
                className="absolute inset-[10px] rounded-card border border-line bg-bg [transform:translateZ(-35px)rotateX(8deg)rotateY(-8deg)]"
              />

              {/* Main cube */}
              <div
                className="absolute inset-0 rounded-card border border-line bg-bg shadow-soft [transform-style:preserve-3d] [transform:rotateX(8deg)rotateY(-12deg)]"
              >
                {/* Top face */}
                <div
                  aria-hidden="true"
                  className="absolute left-5 right-5 top-[-17px] h-5 rounded-t-field border border-line bg-bg [transform-origin:bottom] [transform:rotateX(90deg)]"
                />

                {/* Right face */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-5 right-[-17px] top-5 w-5 rounded-r-field border border-line bg-bg [transform-origin:left] [transform:rotateY(90deg)]"
                />

                {/* Inner frame */}
                <div
                  aria-hidden="true"
                  className="absolute inset-5 rounded-card border border-line"
                />

                {/* Technical grid */}
                

                {/* Center launch core */}
                <div
                  className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg shadow-soft [transform:translateZ(40px)] sm:h-28 sm:w-28"
                >
                  <div
                    className="absolute h-16 w-16 rounded-full border border-line"
                  />

                  <div
                    className="absolute h-10 w-10 rounded-full border border-line"
                  />

                  <div
                    className="h-2.5 w-2.5 rounded-full bg-muted"
                  />
                </div>

                {/* Technical labels */}
                <span className="absolute left-8 top-9 text-caption text-muted">
                  {tx("home/ContactCTASection#project", "Project")}
                </span>

                <span className="absolute right-8 top-9 text-caption text-muted">
                  {tx("home/ContactCTASection#ready", "Ready")}
                </span>

                <span className="absolute bottom-9 left-8 text-caption text-muted">
                  {tx("home/ContactCTASection#imx-001", "IMX / 001")}
                </span>

                <span className="absolute bottom-9 right-8 text-caption text-muted">
                  {tx("home/ContactCTASection#launch", "Launch")}
                </span>

                {/* Crosshair */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-5 h-8 w-px -translate-x-1/2 bg-line"
                />

                <span
                  aria-hidden="true"
                  className="absolute bottom-5 left-1/2 h-8 w-px -translate-x-1/2 bg-line"
                />
              </div>
            </div>

            {/* =================================================
                FLOATING LABELS
            ================================================== */}

            <div
              className="absolute left-[2%] top-[9%] rounded-full border border-line bg-bg px-3 py-2 backdrop-blur-md"
            >
              <span className="text-caption text-muted">
                {tx("home/ContactCTASection#strategy-defined", "Strategy / Defined")}
              </span>
            </div>

            <div
              className="absolute bottom-[8%] right-[1%] rounded-full border border-line bg-bg px-3 py-2 backdrop-blur-md"
            >
              <span className="text-caption text-muted">
                {tx("home/ContactCTASection#build-ready", "Build / Ready")}
              </span>
            </div>
          </div>
        </div>

        {/* =======================================================
            BOTTOM META
        ======================================================== */}

        <div
          className="mt-12 flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <p className="text-caption text-muted">
              {tx("home/ContactCTASection#imx-digital-studio", "IMX Digital Studio")}
            </p>
          </div>

          <p className="text-caption text-muted">
            {tx("home/ContactCTASection#technology-design-creative-growth", "Technology · Design · Creative · Growth")}
          </p>
        </div>
      </div>
    </PhotoSection>
  );
}
