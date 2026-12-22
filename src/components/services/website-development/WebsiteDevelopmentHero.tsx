
"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Globe2,
  Layers3,
  Monitor,
  Smartphone,
  Zap,
} from "lucide-react";
import { tx } from "@/lib/content/store";

export default function WebsiteDevelopmentHero() {
  return (
    <section className="relative isolate overflow-hidden bg-surface text-ink">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-y-0 left-[8%] w-px bg-line" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-line" />
        <div className="absolute inset-y-0 right-[8%] w-px bg-line" />

        <div className="absolute left-0 right-0 top-[22%] h-px bg-line" />
        <div className="absolute left-0 right-0 top-[72%] h-px bg-line" />

        
        

        <div className="absolute right-[18%] top-[18%] h-2 w-2 rounded-full bg-muted" />
      </div>

      <div className="relative mx-auto flex min-h-[88vh] max-w-[1600px] flex-col px-5 py-6 sm:px-8 sm:py-8 lg:min-h-[850px] lg:px-12 xl:px-16">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />
            <span className="text-caption font-semibold text-muted">
              {tx("services/website-development/WebsiteDevelopmentHero#website-development", "Website Development")}
            </span>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" />
            <span className="text-caption text-muted">
              {tx("services/website-development/WebsiteDevelopmentHero#imx-digital-studio-01", "IMX Digital Studio / 01")}
            </span>
          </div>
        </div>

        {/* Main Hero */}
        <div className="grid flex-1 items-center gap-8 py-12 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 lg:py-10 xl:gap-12">
          {/* Left Content */}
          <div className="relative z-20 max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-3 border border-line bg-bg px-3 py-2 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-surface opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-muted" />
              </span>

              <span className="text-caption text-muted">
                {tx("services/website-development/WebsiteDevelopmentHero#digital-product-engineering", "Digital Product Engineering")}
              </span>
            </div>

            <h1 className="type-large-title max-w-3xl">
              {tx("services/website-development/WebsiteDevelopmentHero#we-build", "We build")}
              <br />
              {tx("services/website-development/WebsiteDevelopmentHero#websites-that", "websites that")}
              <br />
              <span className="relative inline-block text-muted">
                {tx("services/website-development/WebsiteDevelopmentHero#move-you", "move you")}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 left-1 h-[3px] w-[42%] bg-ink sm:-bottom-3"
                />
              </span>
              <span className="text-ink">{tx("services/website-development/WebsiteDevelopmentHero#forward", " forward.")}</span>
            </h1>

            <p className="mt-8 max-w-lg text-sm leading-7 text-muted sm:mt-9 sm:text-base sm:leading-8">
              {tx("services/website-development/WebsiteDevelopmentHero#from-a-powerful-first-impression-to-a-se", "From a powerful first impression to a seamless user journey, we design and develop high-performance websites built to strengthen your brand and support real business growth.")}
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center gap-4 bg-brand px-5 py-3 text-sm font-medium text-on-brand transition-all duration-300 hover:-translate-y-1 hover:bg-brand hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:px-6 rounded-full"
              >
                {tx("services/website-development/WebsiteDevelopmentHero#start-a-project", "Start a project")}
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#website-capabilities"
                className="group inline-flex min-h-12 items-center gap-2 px-3 text-sm text-muted transition-colors duration-300 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {tx("services/website-development/WebsiteDevelopmentHero#explore-the-service", "Explore the service")}
                <ArrowDown
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>
            </div>

            {/* Service Highlights */}
            <div className="mt-10 grid max-w-lg grid-cols-3 border-t border-line pt-5 sm:mt-12">
              <div className="pr-3">
                <div className="flex items-center gap-2 text-ink">
                  <Zap size={14} className="text-ink" />
                  <span className="text-xs font-medium sm:text-sm">{tx("services/website-development/WebsiteDevelopmentHero#fast", "Fast")}</span>
                </div>
                <p className="mt-2 text-caption leading-4 text-muted sm:text-xs">
                  {tx("services/website-development/WebsiteDevelopmentHero#performance-first", "Performance first")}
                </p>
              </div>

              <div className="border-l border-line px-3 sm:px-5">
                <div className="flex items-center gap-2 text-ink">
                  <Monitor size={14} className="text-ink" />
                  <span className="text-xs font-medium sm:text-sm">{tx("services/website-development/WebsiteDevelopmentHero#responsive", "Responsive")}</span>
                </div>
                <p className="mt-2 text-caption leading-4 text-muted sm:text-xs">
                  {tx("services/website-development/WebsiteDevelopmentHero#every-screen", "Every screen")}
                </p>
              </div>

              <div className="border-l border-line pl-3 sm:pl-5">
                <div className="flex items-center gap-2 text-ink">
                  <Code2 size={14} className="text-ink" />
                  <span className="text-xs font-medium sm:text-sm">{tx("services/website-development/WebsiteDevelopmentHero#scalable", "Scalable")}</span>
                </div>
                <p className="mt-2 text-caption leading-4 text-muted sm:text-xs">
                  {tx("services/website-development/WebsiteDevelopmentHero#built-for-growth", "Built for growth")}
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="max-lg:hidden relative mx-auto w-full max-w-[680px] lg:ml-auto">
            <div className="relative aspect-square w-full">
              {/* Ambient Light */}
              

              {/* Orbital Frames */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rotate-[15deg] border border-line"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 -rotate-[12deg] border border-line"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-line"
              />

              {/* Code Window */}
              <div className="absolute left-[1%] top-[15%] z-20 w-[39%] -rotate-[7deg] border border-line bg-bg p-3 shadow-soft backdrop-blur-xl transition-transform duration-700 hover:rotate-[-4deg] sm:p-4 rounded-card">
                <div className="mb-4 flex items-center gap-1.5 border-b border-line pb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                  <span className="ml-auto text-caption text-muted">
                    {tx("services/website-development/WebsiteDevelopmentHero#app-tsx", "app.tsx")}
                  </span>
                </div>

                <div className="space-y-2 text-caption">
                  <div className="flex gap-2">
                    <span className="text-muted">01</span>
                    <span>
                      <span className="text-muted">{tx("services/website-development/WebsiteDevelopmentHero#const", "const ")}</span>
                      <span className="text-ink">{tx("services/website-development/WebsiteDevelopmentHero#experience", "experience")}</span>
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <span className="text-muted">02</span>
                    <span className="pl-3 text-muted">
                      {tx("services/website-development/WebsiteDevelopmentHero#buildwebsite", "= buildWebsite()")}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <span className="text-muted">03</span>
                    <span className="text-muted">{tx("services/website-development/WebsiteDevelopmentHero#return", "return")}</span>
                    <span className="text-muted"> {"{"} </span>
                  </div>

                  <div className="flex gap-2">
                    <span className="text-muted">04</span>
                    <span className="pl-3 text-muted">
                      {tx("services/website-development/WebsiteDevelopmentHero#speed", "speed: ")}<span className="text-muted">{tx("services/website-development/WebsiteDevelopmentHero#fast-2", "\"fast\"")}</span>
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <span className="text-muted">05</span>
                    <span className="pl-3 text-muted">
                      {tx("services/website-development/WebsiteDevelopmentHero#design", "design: ")}<span className="text-muted">{tx("services/website-development/WebsiteDevelopmentHero#unique", "\"unique\"")}</span>
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <span className="text-muted">06</span>
                    <span className="text-muted">{"}"}</span>
                  </div>
                </div>
              </div>

              {/* Main Browser */}
              <div className="absolute left-[16%] top-[23%] z-10 w-[79%] border border-line bg-bg shadow-soft [transform:perspective(1100px)_rotateY(-9deg)_rotateX(4deg)] transition-transform duration-700 hover:[transform:perspective(1100px)_rotateY(-4deg)_rotateX(1deg)] rounded-card">
                {/* Browser Toolbar */}
                <div className="flex h-7 items-center gap-1.5 border-b border-line px-2.5 sm:h-9 sm:px-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                  <div className="ml-3 flex h-3 w-[58%] items-center border border-line bg-surface px-2 sm:h-4 rounded-full">
                    <Globe2 size={8} className="mr-1.5 text-muted" />
                    <span className="truncate text-caption text-muted">
                      {tx("services/website-development/WebsiteDevelopmentHero#yourbrand-com", "yourbrand.com")}
                    </span>
                  </div>

                  <span className="ml-auto text-caption text-muted">
                    {tx("services/website-development/WebsiteDevelopmentHero#https", "HTTPS")}
                  </span>
                </div>

                {/* Website Preview */}
                <div className="p-3 sm:p-6 md:p-7">
                  {/* Navigation */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="flex h-5 w-5 items-center justify-center bg-brand rounded-field">
                        <span className="text-caption font-bold text-on-brand">W</span>
                      </div>
                      <span className="text-caption font-semibold text-ink">
                        {tx("services/website-development/WebsiteDevelopmentHero#your-brand", "YOUR BRAND")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="h-1 w-5 bg-line sm:w-7" />
                      <span className="h-1 w-5 bg-line sm:w-7" />
                      <span className="h-1 w-5 bg-line sm:w-7" />
                      <div className="h-4 w-10 bg-surface sm:h-5 sm:w-14" />
                    </div>
                  </div>

                  {/* Main Headline */}
                  <div className="mt-6 sm:mt-10">
                    <div className="h-2.5 w-[72%] bg-surface sm:h-4" />
                    <div className="mt-2 h-2.5 w-[48%] bg-surface sm:h-4" />

                    <div className="mt-3 flex gap-2 sm:mt-5">
                      <div className="flex h-5 w-14 items-center justify-center bg-brand sm:h-7 sm:w-20 rounded-field">
                        <span className="text-caption font-semibold text-on-brand">
                          {tx("services/website-development/WebsiteDevelopmentHero#get-started", "GET STARTED")}
                        </span>
                      </div>
                      <div className="h-5 w-14 border border-line sm:h-7 sm:w-20 rounded-field" />
                    </div>
                  </div>

                  {/* Website Content */}
                  <div className="mt-5 grid grid-cols-5 gap-2 sm:mt-8 sm:gap-3">
                    <div className="col-span-3 h-16 border border-line bg-gradient-to-br from-line to-transparent sm:h-24 rounded-card">
                      <div className="m-2 h-1 w-8 bg-ink sm:m-3 sm:w-12" />
                      <div className="mx-2 h-1 w-[65%] bg-line sm:mx-3" />
                      <div className="mx-2 mt-1.5 h-1 w-[45%] bg-line sm:mx-3" />
                    </div>

                    <div className="col-span-2 space-y-2">
                      <div className="h-7 border border-line bg-surface sm:h-10 rounded-card" />
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-7 border border-line bg-surface sm:h-10 rounded-card" />
                        <div className="h-7 border border-line bg-surface sm:h-10 rounded-card" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Interface */}
                  <div className="mt-3 flex items-center justify-between border-t border-line pt-3 sm:mt-5 sm:pt-4">
                    <div className="h-1 w-[28%] bg-line" />
                    <div className="flex gap-1.5">
                      <span className="h-1 w-4 bg-line sm:w-6" />
                      <span className="h-1 w-4 bg-ink sm:w-6" />
                      <span className="h-1 w-4 bg-line sm:w-6" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Status Card */}
              <div className="absolute right-[0%] top-[8%] z-30 w-[30%] border border-line bg-bg p-2.5 shadow-soft backdrop-blur-xl sm:p-3.5 rounded-card">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="flex h-5 w-5 items-center justify-center border border-line bg-surface sm:h-6 sm:w-6 rounded-field">
                    <Globe2 size={11} className="text-ink" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-caption font-medium text-ink">
                      {tx("services/website-development/WebsiteDevelopmentHero#live-website", "Live website")}
                    </p>
                    <p className="text-caption text-muted">
                      {tx("services/website-development/WebsiteDevelopmentHero#system-operational", "System operational")}
                    </p>
                  </div>
                </div>

                <div className="mt-3 h-1 w-full bg-line">
                  <div className="h-full w-[92%] bg-ink" />
                </div>

                <div className="mt-2 flex items-end justify-between">
                  <span className="text-lg font-medium sm:text-2xl">
                    99.9<span className="text-caption text-muted sm:text-xs">%</span>
                  </span>
                  <span className="text-caption text-muted">
                    {tx("services/website-development/WebsiteDevelopmentHero#uptime", "Uptime")}
                  </span>
                </div>
              </div>

              {/* Architecture Card */}
              <div className="absolute bottom-[13%] left-[3%] z-30 w-[39%] rotate-[5deg]">
                <div className="absolute bottom-4 left-3 h-full w-full border border-line bg-bg rounded-card" />
                <div className="absolute bottom-2 left-1.5 h-full w-full border border-line bg-bg rounded-card" />

                <div className="relative border border-line bg-bg p-2.5 shadow-soft backdrop-blur-xl sm:p-3.5 rounded-card">
                  <div className="flex items-center gap-2">
                    <Layers3 size={12} className="shrink-0 text-ink" />
                    <span className="text-caption text-muted">
                      {tx("services/website-development/WebsiteDevelopmentHero#system-architecture", "System architecture")}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4">
                    <div className="border border-line bg-surface p-1.5 rounded-card">
                      <div className="h-1 w-full bg-ink" />
                    </div>
                    <div className="border border-line p-1.5">
                      <div className="h-1 w-full bg-line" />
                    </div>
                    <div className="border border-line p-1.5">
                      <div className="h-1 w-full bg-line" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Device */}
              <div className="absolute bottom-[8%] right-[9%] z-30 h-[29%] w-[16%] min-w-[47px] rotate-[8deg] rounded-card border border-line bg-bg p-1 shadow-soft sm:rounded-card sm:p-1.5">
                <div className="relative h-full overflow-hidden border border-line bg-surface p-1.5 sm:p-2 rounded-card">
                  <div className="mx-auto mb-2 h-1 w-5 rounded-full bg-line sm:mb-3 sm:w-7" />

                  <div className="h-1.5 w-[65%] bg-ink" />
                  <div className="mt-2 space-y-1">
                    <div className="h-1 w-full bg-line" />
                    <div className="h-1 w-[75%] bg-line" />
                  </div>

                  <div className="mt-3 h-7 border border-line bg-bg sm:h-10 rounded-card" />

                  <div className="mt-2 grid grid-cols-2 gap-1">
                    <div className="h-4 border border-line sm:h-6" />
                    <div className="h-4 border border-line sm:h-6" />
                  </div>

                  <div className="mt-2 h-1 w-[60%] bg-line" />
                </div>
              </div>

              {/* Code Badge */}
              <div className="absolute bottom-[7%] right-[30%] z-30 flex h-9 w-9 items-center justify-center border border-bg/20 bg-ink shadow-soft backdrop-blur-xl sm:h-12 sm:w-12 rounded-field">
                <Code2 size={17} className="text-bg/70 sm:h-5 sm:w-5" />
              </div>

              {/* Connection Lines */}
              <div
                aria-hidden="true"
                className="absolute left-[42%] top-[12%] h-[62%] w-px rotate-[31deg] bg-gradient-to-b from-transparent via-line to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute left-[38%] top-[39%] h-px w-[48%] rotate-[10deg] bg-gradient-to-r from-line to-transparent"
              />

              {/* Technical Nodes */}
              <span className="absolute left-[10%] top-[29%] h-1.5 w-1.5 rounded-full bg-muted" />
              <span className="absolute right-[7%] top-[36%] h-1 w-1 rounded-full bg-muted" />
              <span className="absolute left-[49%] bottom-[17%] h-1.5 w-1.5 rounded-full bg-muted" />

              {/* Faint Index Number */}
              <span
                aria-hidden="true"
                className="absolute bottom-[1%] right-[2%] select-none text-4xl font-semibold text-line"
              >
                01
              </span>

              {/* Corner Markers */}
              <span className="absolute left-[3%] top-[6%] h-5 w-5 border-l border-t border-line" />
              <span className="absolute right-[3%] top-[6%] h-5 w-5 border-r border-t border-line" />
              <span className="absolute bottom-[5%] left-[3%] h-5 w-5 border-b border-l border-line" />
              <span className="absolute bottom-[5%] right-[3%] h-5 w-5 border-b border-r border-line" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-caption text-muted">
            {tx("services/website-development/WebsiteDevelopmentHero#strategy", "Strategy ")}<span className="px-1.5 text-muted">·</span>{tx("services/website-development/WebsiteDevelopmentHero#ui-ux", " UI/UX")}
            <span className="px-1.5 text-muted">·</span>{tx("services/website-development/WebsiteDevelopmentHero#development", " Development")}
          </span>

          <span className="text-caption text-muted">
            {tx("services/website-development/WebsiteDevelopmentHero#built-for-speed-designed-for-growth", "Built for speed. Designed for growth.")}
          </span>
        </div>
      </div>

      {/* Motion + Accessibility */}
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          :global(*) {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
