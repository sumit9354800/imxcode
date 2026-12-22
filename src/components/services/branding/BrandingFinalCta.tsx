import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function BrandingFinalCta() {
  return (
    <section className="bg-surface px-6 py-16 text-ink sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="text-xs font-medium text-ink">
              {tx("services/branding/BrandingFinalCta#build-your-identity", "Build your identity")}
            </span>

            <h2 className="type-title mt-4">
              {tx("services/branding/BrandingFinalCta#give-your-business", "Give your business")}
              <span className="block text-ink">
                {tx("services/branding/BrandingFinalCta#a-brand-worth-remembering", "a brand worth remembering.")}
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-6 text-ink sm:text-base">
              {tx("services/branding/BrandingFinalCta#whether-you-are-starting-from-zero-or-re", "Whether you are starting from zero or ready to evolve an existing identity, we can build a brand system designed for where your business is going.")}
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition hover:bg-ink hover:text-bg"
          >
            {tx("services/branding/BrandingFinalCta#start-a-project", "Start a project")}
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