import { Mark } from "@/components/app/Logo";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function TeamHero() {
  return (
    <section className="relative min-h-[calc(100svh-76px)] max-lg:min-h-0 overflow-hidden bg-surface text-ink">
      {/* Ambient lighting */}
      

      

      {/* Technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1600px] flex-col px-6 pb-8 pt-10 sm:px-8 lg:px-12 xl:px-16">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-line" />

            <p className="text-caption font-medium text-ink sm:text-xs">
              {tx("team/TeamHero#the-people-behind-imx", "The People Behind IMX")}
            </p>
          </div>

          <p className="hidden text-caption text-muted sm:block">
            {tx("team/TeamHero#01-team", "01 — Team")}
          </p>
        </div>

        {/* Main */}
        <div className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-[1fr_0.9fr] lg:gap-8 lg:py-16">
          {/* LEFT */}
          <div className="relative z-10">
            <p className="mb-7 max-w-md text-sm leading-6 text-muted sm:text-base sm:leading-7">
              {tx("team/TeamHero#a-multidisciplinary-team-combining-techn", "A multidisciplinary team combining technology, design and creativity to build digital experiences that move businesses forward.")}
            </p>

            <h1 className="type-large-title max-w-6xl">
              {tx("team/TeamHero#meet-the", "Meet the")}
              <span className="block text-muted">{tx("team/TeamHero#people", "people")}</span>
              <span className="block">{tx("team/TeamHero#behind-imx", "behind IMX.")}</span>
            </h1>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="#our-team"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg transition-all duration-300 hover:bg-brand hover:text-on-brand"
              >
                {tx("team/TeamHero#meet-the-team", "Meet the team")}

                <ArrowDown
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-muted hover:bg-bg"
              >
                {tx("team/TeamHero#work-with-us", "Work with us")}

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          {/* RIGHT — 3D ORBITAL VISUAL */}
          <div className="max-lg:hidden relative mx-auto aspect-square w-full max-w-[620px]">
            {/* Outer glow */}
            

            {/* Outer orbital ring */}
            <div className="absolute inset-[4%] rounded-full border border-line" />

            <div className="absolute inset-[11%] rounded-full border border-line" />

            {/* Tilted orbital system */}
            <div className="absolute left-1/2 top-1/2 h-[86%] w-[48%] -translate-x-1/2 -translate-y-1/2 rotate-[38deg] rounded-[50%] border border-line" />

            <div className="absolute left-1/2 top-1/2 h-[48%] w-[86%] -translate-x-1/2 -translate-y-1/2 rotate-[-22deg] rounded-[50%] border border-line" />

            {/* Inner 3D sphere */}
            <div className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-gradient-to-br from-line via-surface to-line shadow-soft backdrop-blur-xl">
              {/* Sphere highlight */}
              <div className="absolute inset-[8%] rounded-full border border-line" />

              <div className="absolute left-[18%] top-[14%] h-[25%] w-[25%] rounded-full bg-bg blur-xl" />

              {/* Logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Mark className="h-20 w-20 object-contain sm:h-24 sm:w-24" />
              </div>

              {/* Small orbiting light */}
              <span className="absolute -right-1 top-[28%] h-2 w-2 rounded-full bg-muted" />
            </div>

            {/* TEAM NODES */}

            {/* Technology */}
            <div className="absolute left-[5%] top-[25%] flex h-20 w-20 -rotate-6 items-center justify-center rounded-full border border-line bg-bg shadow-soft backdrop-blur-xl sm:h-24 sm:w-24">
              <div className="text-center">
                <span className="mx-auto mb-2 block h-1.5 w-1.5 rounded-full bg-muted" />
                <span className="text-caption text-muted">
                  {tx("team/TeamHero#technology", "Technology")}
                </span>
              </div>
            </div>

            {/* Design */}
            <div className="absolute right-[2%] top-[17%] flex h-24 w-24 rotate-6 items-center justify-center rounded-full border border-line bg-bg shadow-soft backdrop-blur-xl sm:h-28 sm:w-28">
              <div className="text-center">
                <Sparkles
                  size={14}
                  className="mx-auto mb-2 text-ink"
                />

                <span className="text-caption text-muted">
                  {tx("team/TeamHero#design", "Design")}
                </span>
              </div>
            </div>

            {/* Creative */}
            <div className="absolute bottom-[12%] left-[7%] flex h-24 w-24 rotate-3 items-center justify-center rounded-full border border-line bg-bg shadow-soft backdrop-blur-xl sm:h-28 sm:w-28">
              <div className="text-center">
                <span className="mx-auto mb-2 block h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption text-muted">
                  {tx("team/TeamHero#creative", "Creative")}
                </span>
              </div>
            </div>

            {/* Strategy */}
            <div className="absolute bottom-[7%] right-[8%] flex h-20 w-20 -rotate-6 items-center justify-center rounded-full border border-line bg-bg shadow-soft backdrop-blur-xl sm:h-24 sm:w-24">
              <div className="text-center">
                <span className="mx-auto mb-2 block h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption text-muted">
                  {tx("team/TeamHero#strategy", "Strategy")}
                </span>
              </div>
            </div>

            {/* Floating particles */}
            <span className="absolute left-[44%] top-[3%] h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="absolute right-[4%] top-[48%] h-1 w-1 rounded-full bg-muted" />

            <span className="absolute bottom-[3%] left-[48%] h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="absolute left-[17%] top-[57%] h-1 w-1 rounded-full bg-muted" />
          </div>
        </div>

        {/* Bottom stats */}
        <div className="flex items-end justify-between border-t border-line pt-5">
          <div className="flex gap-8 sm:gap-12">
            <div>
              <p className="text-xl font-semibold">05</p>
              <p className="mt-1 text-caption text-muted">
                {tx("team/TeamHero#core-members", "Core members")}
              </p>
            </div>

            <div>
              <p className="text-xl font-semibold">04</p>
              <p className="mt-1 text-caption text-muted">
                {tx("team/TeamHero#disciplines", "Disciplines")}
              </p>
            </div>

            <div className="hidden sm:block">
              <p className="text-xl font-semibold">01</p>
              <p className="mt-1 text-caption text-muted">
                {tx("team/TeamHero#direction", "Direction")}
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="text-caption text-muted">
              {tx("team/TeamHero#scroll-to-explore", "Scroll to explore")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}