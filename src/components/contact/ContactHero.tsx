"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function ContactHero() {
  return (
    <section className="relative min-h-[760px] max-lg:min-h-0 overflow-hidden bg-surface text-ink">
      {/* =====================================================
          BACKGROUND SYSTEM
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Technical grid */}

        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Vertical construction lines */}

        <div className="absolute inset-y-0 left-[12%] w-px bg-line" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-line" />
        <div className="absolute inset-y-0 right-[12%] w-px bg-line" />

        {/* Horizontal construction lines */}

        <div className="absolute left-0 right-0 top-[28%] h-px bg-line" />
        <div className="absolute left-0 right-0 top-[72%] h-px bg-line" />

        {/* Ambient glows */}

        

        
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="relative mx-auto max-w-[1600px] px-6 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:px-12 lg:pb-16 xl:px-16">

        {/* =================================================
            TOP META
        ================================================== */}

        <div className="relative z-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <span className="text-caption font-semibold text-muted">
              {tx("contact/ContactHero#contact-imx", "Contact IMX")}
            </span>
          </div>

          <span className="hidden text-caption text-muted sm:block">
            {tx("contact/ContactHero#imx-let-s-talk", "IMX / Let's Talk")}
          </span>
        </div>

        {/* =================================================
            HERO GRID
        ================================================== */}

        <div className="grid min-h-[650px] gap-8 py-14 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-4 lg:py-16">

          {/* =================================================
              LEFT COPY
          ================================================== */}

          <div className="relative z-20 max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-6 items-center rounded-full border border-line bg-bg px-3 text-caption font-medium text-muted">
                {tx("contact/ContactHero#open-for-new-projects", "Open for new projects")}
              </span>

              <span className="text-caption text-muted">
                {tx("contact/ContactHero#01-contact", "01 / Contact")}
              </span>
            </div>

            <h1 className="type-large-title max-w-5xl">
              {tx("contact/ContactHero#let-s-build", "Let's build")}
              <br />
              {tx("contact/ContactHero#something", "something")}
              <br />
              <span className="text-muted">
                {tx("contact/ContactHero#worth-building", "worth building.")}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {tx("contact/ContactHero#have-a-website-application-brand-or-digi", "Have a website, application, brand or digital idea in mind? Tell us what you're working on. We'll help you figure out the right way forward.")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#project-form"
                className="group inline-flex items-center gap-3 bg-brand px-5 py-3.5 text-sm font-medium text-on-brand transition-all duration-300 hover:-translate-y-1 hover:bg-brand hover:shadow-soft rounded-full"
              >
                {tx("contact/ContactHero#start-a-conversation", "Start a conversation")}

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <a
                href="#contact-details"
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-muted transition-colors duration-300 hover:text-ink"
              >
                {tx("contact/ContactHero#other-ways-to-reach-us", "Other ways to reach us")}

                <ArrowDown
                  size={15}
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </div>

          {/* =================================================
              4D CONTACT MODEL
          ================================================== */}

          <div className="relative hidden h-[560px] lg:block">

            {/* Perspective stage */}

            <div
              className="absolute inset-0 flex items-center justify-center [perspective:1400px]"
            >

              {/* =================================================
                  OUTER 4D FIELD
              ================================================== */}

              <div
                className="contact-field relative h-[420px] w-[420px] [transform-style:preserve-3d]"
              >

                {/* Outer orbit */}

                <div
                  className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line [transform:rotateX(68deg)_rotateZ(-15deg)]"
                />

                <div
                  className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line [transform:rotateY(68deg)_rotateZ(25deg)]"
                />

                <div
                  className="absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line [transform:rotateX(55deg)_rotateY(25deg)]"
                />

                {/* =================================================
                    4D HYPER-CUBE WIREFRAME
                ================================================== */}

                <div
                  className="hypercube absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]"
                >
                  {/* Front square */}

                  <div
                    className="absolute inset-0 border border-line [transform:translateZ(105px)]"
                  />

                  {/* Back square */}

                  <div
                    className="absolute inset-0 border border-line [transform:translateZ(-105px)]"
                  />

                  {/* Left */}

                  <div
                    className="absolute inset-0 border border-line [transform:rotateY(90deg)_translateZ(105px)]"
                  />

                  {/* Right */}

                  <div
                    className="absolute inset-0 border border-line [transform:rotateY(-90deg)_translateZ(105px)]"
                  />

                  {/* Top */}

                  <div
                    className="absolute inset-0 border border-line [transform:rotateX(90deg)_translateZ(105px)]"
                  />

                  {/* Bottom */}

                  <div
                    className="absolute inset-0 border border-line [transform:rotateX(-90deg)_translateZ(105px)]"
                  />

                  {/* Inner hypercube */}

                  <div
                    className="absolute left-1/2 top-1/2 h-[105px] w-[105px] -translate-x-1/2 -translate-y-1/2 border border-line [transform:translateZ(30px)]"
                  />

                  {/* 4D diagonal connections */}

                  <span className="absolute left-0 top-0 h-px w-[105px] origin-left rotate-[27deg] bg-line" />

                  <span className="absolute right-0 top-0 h-px w-[105px] origin-right -rotate-[27deg] bg-line" />

                  <span className="absolute bottom-0 left-0 h-px w-[105px] origin-left -rotate-[27deg] bg-line" />

                  <span className="absolute bottom-0 right-0 h-px w-[105px] origin-right rotate-[27deg] bg-line" />
                </div>

                {/* =================================================
                    CENTRAL CONTACT CORE
                ================================================== */}

                <div
                  className="absolute left-1/2 top-1/2 z-20 flex h-[118px] w-[118px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg shadow-soft backdrop-blur-md"
                >
                  {/* Core rings */}

                  <div className="absolute inset-3 rounded-full border border-line" />

                  <div className="absolute inset-6 rounded-full border border-line" />

                  {/* Core */}

                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand shadow-soft">
                    <span className="h-2 w-2 rounded-full bg-on-brand" />
                  </div>
                </div>

                {/* =================================================
                    SIGNAL NODES
                ================================================== */}

                <div className="contact-node node-one absolute left-[7%] top-[28%]">
                  <span />
                </div>

                <div className="contact-node node-two absolute right-[8%] top-[19%]">
                  <span />
                </div>

                <div className="contact-node node-three absolute bottom-[18%] left-[17%]">
                  <span />
                </div>

                <div className="contact-node node-four absolute bottom-[12%] right-[17%]">
                  <span />
                </div>

                {/* =================================================
                    SIGNAL BEAMS
                ================================================== */}

                <div
                  className="absolute left-[9%] top-[30%] h-px w-[125px] origin-left rotate-[12deg] bg-gradient-to-r from-line to-transparent opacity-40"
                />

                <div
                  className="absolute right-[8%] top-[22%] h-px w-[130px] origin-right -rotate-[20deg] bg-gradient-to-l from-line to-transparent opacity-40"
                />

                <div
                  className="absolute bottom-[19%] left-[18%] h-px w-[125px] origin-left -rotate-[17deg] bg-gradient-to-r from-line to-transparent opacity-35"
                />

                <div
                  className="absolute bottom-[14%] right-[18%] h-px w-[125px] origin-right rotate-[17deg] bg-gradient-to-l from-line to-transparent opacity-35"
                />

                {/* =================================================
                    FLOATING LABELS
                ================================================== */}

                <div className="absolute left-[0%] top-[20%] rounded-full border border-line bg-bg px-3 py-2 backdrop-blur-md">
                  <span className="text-caption text-muted">
                    {tx("contact/ContactHero#your-idea", "Your idea")}
                  </span>
                </div>

                <div className="absolute right-[-2%] top-[10%] rounded-full border border-line bg-bg px-3 py-2 backdrop-blur-md">
                  <span className="text-caption text-muted">
                    {tx("contact/ContactHero#brief", "Brief")}
                  </span>
                </div>

                <div className="absolute bottom-[18%] left-[-4%] rounded-full border border-line bg-bg px-3 py-2 backdrop-blur-md">
                  <span className="text-caption text-muted">
                    {tx("contact/ContactHero#connect", "Connect")}
                  </span>
                </div>

                <div className="absolute bottom-[8%] right-[0%] rounded-full border border-line bg-bg px-3 py-2 backdrop-blur-md">
                  <span className="text-caption text-muted">
                    {tx("contact/ContactHero#build", "Build")}
                  </span>
                </div>

                {/* =================================================
                    TECHNICAL DATA
                ================================================== */}

                <div className="absolute left-[14%] top-[48%]">
                  <p className="text-caption text-muted">
                    {tx("contact/ContactHero#connection", "Connection")}
                  </p>

                  <p className="mt-1 text-caption font-medium text-muted">
                    {tx("contact/ContactHero#ready", "READY")}
                  </p>
                </div>

                <div className="absolute right-[12%] bottom-[37%] text-right">
                  <p className="text-caption text-muted">
                    {tx("contact/ContactHero#signal", "Signal")}
                  </p>

                  <p className="mt-1 text-caption font-medium text-muted">
                    {tx("contact/ContactHero#active", "ACTIVE")}
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                MODEL CAPTION
            ================================================== */}

            <div className="absolute bottom-2 left-1/2 w-full max-w-[420px] -translate-x-1/2">
              <div className="flex items-center justify-between border-t border-line pt-4">
                <div>
                  <p className="text-caption text-muted">
                    {tx("contact/ContactHero#contact-system", "Contact system")}
                  </p>

                  <p className="mt-1 text-caption text-muted">
                    {tx("contact/ContactHero#idea-connection-build", "Idea → Connection → Build")}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" />

                  <span className="text-caption text-muted">
                    {tx("contact/ContactHero#online", "Online")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              MOBILE 4D MODEL
          ================================================== */}

          <div className="relative flex h-[300px] items-center justify-center hidden">
            <div className="relative h-[250px] w-[250px] [perspective:900px]">

              {/* Orbit */}

              <div className="absolute inset-[15px] rounded-full border border-line [transform:rotateX(65deg)_rotateZ(-15deg)]" />

              <div className="absolute inset-[35px] rounded-full border border-line [transform:rotateY(65deg)_rotateZ(20deg)]" />

              {/* Cube */}

              <div className="absolute left-1/2 top-1/2 h-[125px] w-[125px] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d] animate-[contactSpin_14s_linear_infinite]">

                <div className="absolute inset-0 border border-line [transform:translateZ(62px)]" />

                <div className="absolute inset-0 border border-line [transform:translateZ(-62px)]" />

                <div className="absolute inset-0 border border-line [transform:rotateY(90deg)_translateZ(62px)]" />

                <div className="absolute inset-0 border border-line [transform:rotateY(-90deg)_translateZ(62px)]" />

                <div className="absolute inset-0 border border-line [transform:rotateX(90deg)_translateZ(62px)]" />

                <div className="absolute inset-0 border border-line [transform:rotateX(-90deg)_translateZ(62px)]" />
              </div>

              {/* Core */}

              <div className="absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg shadow-soft backdrop-blur-md">
                <div className="h-5 w-5 rounded-full bg-brand shadow-soft" />
              </div>

              {/* Mobile labels */}

              <div className="absolute left-[-10px] top-[35px] rounded-full border border-line bg-bg px-2.5 py-1.5">
                <span className="text-caption text-muted">
                  {tx("contact/ContactHero#brief-2", "Brief")}
                </span>
              </div>

              <div className="absolute right-[-5px] bottom-[35px] rounded-full border border-line bg-bg px-2.5 py-1.5">
                <span className="text-caption text-muted">
                  {tx("contact/ContactHero#build-2", "Build")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            BOTTOM META
        ================================================== */}

        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-caption text-muted">
            {tx("contact/ContactHero#technology-design-creative", "Technology · Design · Creative")}
          </span>

          <span className="text-caption text-muted">
            {tx("contact/ContactHero#new-projects-collaborations-enquiries", "New projects · Collaborations · Enquiries")}
          </span>
        </div>
      </div>

      {/* =====================================================
          ANIMATIONS
      ====================================================== */}

    </section>
  );
}