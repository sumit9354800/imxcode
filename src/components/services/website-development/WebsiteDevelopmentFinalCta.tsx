import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function WebsiteDevelopmentFinalCta() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* Decorative Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
      >
        <div className="absolute left-[20%] top-0 h-full w-px bg-line" />
        <div className="absolute right-[20%] top-0 h-full w-px bg-line" />
        <div className="absolute top-1/2 h-px w-full bg-line" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* Eyebrow */}
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-line" />

          <span className="text-caption font-semibold">
            {tx("services/website-development/WebsiteDevelopmentFinalCta#start-your-project", "Start Your Project")}
          </span>
        </div>

        {/* Main */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-20">
          <h2 className="type-title max-w-4xl">
            {tx("services/website-development/WebsiteDevelopmentFinalCta#your-next-website-should-do-more-than-lo", "Your next website should do more than look good.")}
          </h2>

          <div>
            <p className="max-w-md text-sm leading-6 text-ink sm:text-base sm:leading-7">
              {tx("services/website-development/WebsiteDevelopmentFinalCta#let-s-build-a-digital-experience-that-ma", "Let's build a digital experience that makes your business clearer, stronger and ready for what comes next.")}
            </p>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-3 bg-ink px-5 py-3.5 text-sm font-medium text-bg transition-transform duration-300 hover:-translate-y-1 rounded-full"
            >
              {tx("services/website-development/WebsiteDevelopmentFinalCta#start-a-conversation", "Start a conversation")}

              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-caption font-medium text-muted">
            {tx("services/website-development/WebsiteDevelopmentFinalCta#strategy-design-development", "Strategy · Design · Development")}
          </span>

          <span className="text-caption font-medium text-muted">
            {tx("services/website-development/WebsiteDevelopmentFinalCta#imx-website-development", "IMX / Website Development")}
          </span>
        </div>
      </div>
    </section>
  );
}