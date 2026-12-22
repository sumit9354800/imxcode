import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function LandingPageFinalCta() {
  return (
    <section className="bg-surface px-6 py-16 text-ink sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="text-xs font-medium text-ink">
              {tx("services/landing-page-design/LandingPageFinalCta#ready-to-convert", "Ready to convert?")}
            </span>

            <h2 className="type-title mt-4">
              {tx("services/landing-page-design/LandingPageFinalCta#give-your-next-campaign", "Give your next campaign")}
              <span className="block text-ink">
                {tx("services/landing-page-design/LandingPageFinalCta#a-page-worth-clicking", "a page worth clicking.")}
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-6 text-ink sm:text-base">
              {tx("services/landing-page-design/LandingPageFinalCta#tell-us-what-you-are-launching-who-you-w", "Tell us what you are launching, who you want to reach and what action matters most. We will shape the experience around it.")}
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition hover:bg-ink hover:text-bg"
          >
            {tx("services/landing-page-design/LandingPageFinalCta#start-a-project", "Start a project")}
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}