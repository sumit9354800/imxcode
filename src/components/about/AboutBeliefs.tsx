import { ArrowUpRight, Quote } from "lucide-react";
import { aboutBeliefs } from "@/data/about-beliefs";
import { tx } from "@/lib/content/store";

export default function AboutBeliefs() {
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* =====================================================
          AMBIENT BACKGROUND
      ====================================================== */}

      

      

      {/* Technical grid */}

      

      {/* Large background number */}

      

      <div className="relative mx-auto max-w-[1600px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* =====================================================
            TOP BAR
        ====================================================== */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-on-brand shadow-soft"
            >
              <Quote size={12} strokeWidth={1.6} />
            </span>

            <span className="text-caption font-semibold text-muted">
              {aboutBeliefs.eyebrow}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-caption text-muted sm:block">
              {tx("about/AboutBeliefs#philosophy-system", "Philosophy / System")}
            </span>

            <span className="text-caption text-muted">
              {tx("about/AboutBeliefs#imx-04", "IMX / 04")}
            </span>
          </div>
        </div>

        {/* =====================================================
            HERO / INTRO
        ====================================================== */}

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[0.7fr_1.3fr] lg:items-end lg:gap-16">
          {/* System information */}

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-line" />

              <span className="text-caption text-muted">
                {tx("about/AboutBeliefs#how-we-think", "How we think")}
              </span>
            </div>

            <div className="mt-7 flex items-end gap-5">
              <div>
                <span className="text-4xl font-semibold text-ink sm:text-4xl">
                  05
                </span>

                <p className="mt-2 text-caption text-muted">
                  {tx("about/AboutBeliefs#core-beliefs", "Core beliefs")}
                </p>
              </div>

              <div className="mb-1 h-10 w-px bg-line" />

              <p className="max-w-[190px] text-caption leading-5 text-muted">
                {tx("about/AboutBeliefs#principles-that-shape-the-way-we-approac", "Principles that shape the way we approach every digital experience.")}
              </p>
            </div>
          </div>

          {/* Heading */}

          <div>
            <h2 className="type-title max-w-4xl">
              {tx("about/AboutBeliefs#how-we-think-2", "How we think")}
              <span className="block">
                {tx("about/AboutBeliefs#shapes-what", "shapes what")}{" "}
                <span className="relative text-muted">
                  {tx("about/AboutBeliefs#we-build", "we build.")}
                  <span className="absolute -bottom-1 left-0 h-px w-1/2 bg-line" />
                </span>
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-6 text-muted sm:text-sm sm:leading-7">
              {aboutBeliefs.description}
            </p>
          </div>
        </div>

        {/* =====================================================
            PHILOSOPHY STRIP
        ====================================================== */}

        <div className="mt-12 border-y border-line py-7 sm:mt-14 sm:py-8">
          <div className="grid gap-6 lg:grid-cols-[0.28fr_1fr] lg:items-center lg:gap-12">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="text-caption font-semibold text-muted">
                {tx("about/AboutBeliefs#our-philosophy", "Our philosophy")}
              </span>
            </div>

            <p className="max-w-5xl text-4xl font-medium text-ink">
              {tx("about/AboutBeliefs#we-believe-technology-should", "We believe technology should")}{" "}
              <span className="text-muted">{tx("about/AboutBeliefs#simplify", "simplify")}</span>{tx("about/AboutBeliefs#complexity-design-should", " complexity, design should")}{" "}
              <span className="text-muted">{tx("about/AboutBeliefs#create-clarity", "create clarity")}</span>{tx("about/AboutBeliefs#and-every-detail-should-have-a", ", and every detail should have a")}{" "}
              <span className="text-muted">{tx("about/AboutBeliefs#reason-to-exist", "reason to exist.")}</span>
            </p>
          </div>
        </div>

        {/* =====================================================
            BELIEFS GRID
        ====================================================== */}

        <div className="mt-12 sm:mt-14">
          {/* Header */}

          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-caption text-muted">
                {tx("about/AboutBeliefs#what-guides-us", "What guides us")}
              </span>

              <span className="h-px w-10 bg-line" />
            </div>

            <span className="text-caption text-muted">
              {tx("about/AboutBeliefs#05-principles", "05 Principles")}
            </span>
          </div>

          {/* Belief cards */}

          <div data-swipe className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {aboutBeliefs.items.map((item) => (
              <article
                key={item.number}
                className="group relative min-h-[230px] overflow-hidden rounded-card border border-line bg-surface p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-muted hover:shadow-soft sm:p-6"
              >
                {/* Top accent */}

                <div className="absolute left-0 right-0 top-0 h-[2px] bg-line opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Background number */}

                

                {/* Header */}

                <div className="relative flex items-center justify-between">
                  <span className="text-caption font-semibold text-muted">
                    {item.number}
                  </span>

                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-muted group-hover:bg-ink group-hover:text-bg">
                    <ArrowUpRight size={12} />
                  </span>
                </div>

                {/* Divider */}

                <div className="relative mt-8 h-px w-full bg-line">
                  <span className="absolute left-0 top-0 h-px w-8 bg-line" />
                </div>

                {/* Content */}

                <div className="relative mt-7">
                  <h3 className="type-headline text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-caption leading-5 text-muted">
                    {item.description}
                  </p>
                </div>

                {/* Bottom */}

                <div className="relative mt-auto pt-6 flex items-center justify-between ">
                  <span className="text-caption text-muted">
                    {tx("about/AboutBeliefs#principle", "Principle")}
                  </span>

                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* =====================================================
            BOTTOM META
        ====================================================== */}

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption font-semibold text-muted">
            {tx("about/AboutBeliefs#think-deeply-build-intentionally-keep-im", "Think deeply · Build intentionally · Keep improving")}
          </p>

          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />

            <span className="text-caption font-semibold text-muted">
              {tx("about/AboutBeliefs#imx-04-2", "IMX / 04")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}