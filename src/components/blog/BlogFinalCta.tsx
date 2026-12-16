import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { blogCta } from "@/data/blog-cta";

export default function BlogFinalCta() {
  return (
    <section className="bg-surface px-6 py-20 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold text-muted">
            {blogCta.eyebrow}
          </p>

          <h2 className="type-title mt-5 text-ink">
            {blogCta.title}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-ink md:text-lg">
            {blogCta.description}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href={blogCta.primaryAction.href}
            className="group flex items-center justify-between bg-ink px-6 py-4 text-sm font-semibold text-bg transition hover:bg-ink hover:text-bg sm:min-w-[190px] rounded-full"
          >
            {blogCta.primaryAction.label}

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <Link
            href={blogCta.secondaryAction.href}
            className="flex items-center justify-center border border-line px-6 py-4 text-sm font-semibold text-ink transition hover:bg-bg sm:min-w-[190px] rounded-full"
          >
            {blogCta.secondaryAction.label}
          </Link>
        </div>
      </div>
    </section>
  );
}