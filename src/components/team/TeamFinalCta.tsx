import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { teamCta } from "@/data/team-cta";
import { tx } from "@/lib/content/store";

export default function TeamFinalCta() {
  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      {/* Ambient glow */}
      

      

      {/* Technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        {/* Top line */}
        <div className="flex items-center justify-between border-b border-line pb-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <p className="text-caption font-semibold text-muted">
              {teamCta.eyebrow}
            </p>
          </div>

          <span className="hidden text-caption text-muted sm:block">
            {tx("team/TeamFinalCta#imx-digital-studio", "IMX Digital Studio")}
          </span>
        </div>

        {/* Main content */}
        <div className="grid gap-12 pt-14 lg:grid-cols-[1fr_0.45fr] lg:items-end lg:pt-20">
          <div>
            <h2 className="type-title max-w-6xl">
              {tx("team/TeamFinalCta#have-an-idea", "Have an idea")}
              <span className="block text-muted">{tx("team/TeamFinalCta#worth-building", "worth building?")}</span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {teamCta.description}
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href={teamCta.primaryAction.href}
                className="group inline-flex items-center justify-center gap-3 bg-brand px-6 py-4 text-caption font-semibold text-on-brand transition-colors duration-300 hover:bg-ink hover:text-bg rounded-full"
              >
                {teamCta.primaryAction.label}

                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href={teamCta.secondaryAction.href}
                className="group inline-flex items-center justify-center gap-3 border border-line px-6 py-4 text-caption font-semibold text-ink transition-all duration-300 hover:border-muted hover:text-ink rounded-full"
              >
                {teamCta.secondaryAction.label}

                <ArrowUpRight
                  size={14}
                  className="text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-20 border-t border-line pt-6 sm:mt-28">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-caption text-muted">
              {tx("team/TeamFinalCta#technology-design-creative-strategy", "Technology · Design · Creative · Strategy")}
            </p>

            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-muted" />

              <span className="text-caption font-semibold text-muted">
                {tx("team/TeamFinalCta#let-s-make-something-meaningful", "Let's make something meaningful")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}